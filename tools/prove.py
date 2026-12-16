#!/usr/bin/env python3
"""Re-measures every number stated in README.md and RESUME.md: python3 tools/prove.py

Exit code 0 means every stated number came out the same again.
"""
import json
import re
import subprocess
import sys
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
NODE = ["node", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON"]

# The numbers the README states, each re-measured below.
STATED = {
    "tests": 22,
    "page_checks": 14,
    "replay": {"steps": 20, "events": 18, "apiCalls": 56, "storageWrites": 15, "xpAwarded": 1256,
               "xpRevoked": 90, "achievements": 8, "levelUps": 5},
    "duplicate_event_writes": 0,
    "xp_examples": {"Story,High,5": 150, "Bug,Highest,8": 220, "Bug,High,3": 90, "Sub-task,Low,0": 8, "Epic,Medium,8": 0},
}

ok = True


def same(name, got, want):
    global ok
    good = got == want
    ok &= good
    print(f"{'same ' if good else 'DIFF '} {name}: measured {got}, README says {want}")


def run(cmd):
    return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)


out = run(["npm", "test", "--silent"]).stdout
same("tests passing (npm test)", int(re.search(r"(?:#|\u2139) pass (\d+)", out).group(1)), STATED["tests"])
fails = int(re.search(r"(?:#|\u2139) fail (\d+)", out).group(1))
same("tests failing (npm test)", fails, 0)

out = run(NODE + ["tools/page-smoke.mjs"]).stdout
same("page checks passing (node tools/page-smoke.mjs)", out.count("PASS "), STATED["page_checks"])

p = run(NODE + ["tools/record-run.mjs", "--check"])
same("saved replay matches a fresh run (node tools/record-run.mjs --check)", p.returncode, 0)
totals = json.loads(p.stdout.strip().splitlines()[-1])
for k, v in STATED["replay"].items():
    same(f"replay {k}", totals[k], v)

js = """
global.window = {}; require('./site/runs/run.js');
const s = window.QUEST_RUN.steps.find(x => x.label.startsWith('Same event delivered twice'));
console.log(s.writes);
"""
same("storage writes for a duplicated event", int(run(["node", "-e", js]).stdout.strip()), STATED["duplicate_event_writes"])

js = """
import('./src/quest/rules.js').then(r => {
  const out = {};
  for (const k of %s) { const [type, priority, p] = k.split(','); out[k] = r.xpFor({ type, priority, storyPoints: Number(p) }); }
  console.log(JSON.stringify(out));
});
""" % json.dumps(list(STATED["xp_examples"]))
got = json.loads(run(NODE + ["-e", js]).stdout.strip())
for k, v in STATED["xp_examples"].items():
    same(f"XP for {k.replace(',', ' / ')} points", got[k], v)

print("\nall stated numbers re-measured the same" if ok else "\nsome numbers differ from the README")
sys.exit(0 if ok else 1)
