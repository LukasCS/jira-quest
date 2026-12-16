#!/usr/bin/env python3
"""One command to see Jira Quest work: python3 tools/see_it_run.py

Runs every check that can run without a Jira site or a Forge login and prints each one.
Exit code 0 means every check passed. Needs Node 22+ and `npm ci` done once.
"""
import functools
import http.server
import re
import struct
import subprocess
import sys
import threading
import urllib.request
from pathlib import Path

# Windows: npm and npx are .cmd files that subprocess finds only by full path, and program
# output is UTF-8 while Python reads it as the Windows code page by default.
if sys.platform == "win32":
    import shutil as _shutil
    _subprocess_run = subprocess.run
    _subprocess_popen = subprocess.Popen

    def _win_args(cmd, kw):
        if isinstance(cmd, (list, tuple)) and cmd and not kw.get("shell"):
            found = _shutil.which(str(cmd[0]))
            if found:
                cmd = [found, *cmd[1:]]
        if kw.get("text") or kw.get("universal_newlines"):
            kw.setdefault("encoding", "utf-8")
            kw.setdefault("errors", "replace")
        return cmd, kw

    def _run(cmd, *args, **kw):
        cmd, kw = _win_args(cmd, kw)
        return _subprocess_run(cmd, *args, **kw)

    class _Popen(_subprocess_popen):
        def __init__(self, cmd, *args, **kw):
            cmd, kw = _win_args(cmd, kw)
            super().__init__(cmd, *args, **kw)

    subprocess.run = _run
    subprocess.Popen = _Popen


ROOT = Path(__file__).resolve().parent.parent
results = []


def check(ok, what, detail=""):
    results.append(ok)
    print(f"{'PASS' if ok else 'FAIL'}  {what}" + (f"  ({detail})" if detail else ""))


def run(*cmd):
    p = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    return p.returncode, (p.stdout + p.stderr)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def main():
    code, out = run("npm", "test", "--silent")
    m = re.search(r"(?:#|\u2139) pass (\d+)", out)
    fails = re.search(r"(?:#|\u2139) fail (\d+)", out)
    check(code == 0, "unit and mocked-Jira tests", f"{m.group(1) if m else '?'} pass, {fails.group(1) if fails else '?'} fail")

    code, out = run("node", "tools/check-manifest.js")
    check(code == 0, "manifest.yml schema check (offline, not forge lint)", out.strip().splitlines()[-1] if out.strip() else "")

    code, out = run("node", "tools/bundle-check.js")
    oks = out.count("ok   ")
    check(code == 0 and oks == 3, "backend and both UI Kit screens bundle with esbuild", f"{oks} of 3 bundles built")

    code, out = run("node", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "tools/record-run.mjs", "--check")
    check(code == 0, "saved replay equals a fresh run of the app code", out.strip().splitlines()[0] if out.strip() else "")

    code, out = run("node", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "tools/page-smoke.mjs")
    passed = out.count("PASS ")
    check(code == 0, "page scripts run and respond to button presses (Node stand-in, not a browser)", f"{passed} page checks pass")

    shots = sorted((ROOT / "shots").glob("*.png"))
    sizes = []
    for s in shots:
        head = s.read_bytes()[:24]
        sizes.append(struct.unpack(">II", head[16:24]))
    check(3 <= len(shots) <= 5 and all(x == (1280, 800) for x in sizes), "shots/ has 3 to 5 PNGs at 1280x800", f"{len(shots)} files")

    handler = functools.partial(Quiet, directory=str(ROOT / "site"))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}/"
    html = urllib.request.urlopen(base + "index.html").read().decode()
    files = [f for f in re.findall(r'(?:src|href)="([^"]+)"', html) if not f.startswith("http")]
    files += ["quest/rules.js"]
    bad = []
    for f in files:
        try:
            if urllib.request.urlopen(base + f).status != 200:
                bad.append(f)
        except Exception:
            bad.append(f)
    srv.shutdown()
    check(not bad, "site/ serves as plain static files (as on GitHub Pages)", f"{len(files)} files, missing: {bad or 'none'}")

    print(f"\n{sum(results)} of {len(results)} checks passed")
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(main())
