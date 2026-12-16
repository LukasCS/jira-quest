// Bundles the backend entry (src/index.js) and both UI Kit screens with esbuild,
// so every import has to resolve. Writes nothing to the repo (output in memory).
// Exit 0 = all three bundles built.
const path = require('node:path');
const esbuild = require('esbuild');

const root = path.join(__dirname, '..');
const entries = [
  { file: 'src/index.js', platform: 'node' },
  { file: 'src/frontend/board.jsx', platform: 'browser' },
  { file: 'src/frontend/panel.jsx', platform: 'browser' },
];

(async () => {
  let failed = 0;
  for (const e of entries) {
    try {
      const r = await esbuild.build({
        entryPoints: [path.join(root, e.file)],
        bundle: true,
        write: false,
        platform: e.platform,
        format: 'esm',
        jsx: 'automatic',
        logLevel: 'silent',
        loader: { '.js': 'jsx', '.jsx': 'jsx' },
      });
      const bytes = r.outputFiles.reduce((n, f) => n + f.contents.length, 0);
      console.log(`ok   ${e.file} -> ${(bytes / 1024).toFixed(0)} KB bundle`);
    } catch (err) {
      failed++;
      console.log(`FAIL ${e.file}`);
      for (const m of err.errors || []) console.log(`     ${m.text}`);
    }
  }
  console.log(`esbuild ${esbuild.version}`);
  process.exit(failed ? 1 : 0);
})();
