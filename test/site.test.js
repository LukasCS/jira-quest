// The browser page must run the same rules as the app, and its replay must match the code.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('site/quest/rules.js is a byte-for-byte copy of src/quest/rules.js', () => {
  assert.equal(read('site/quest/rules.js'), read('src/quest/rules.js'));
});

test('the replay says it is a recorded test run against a mocked Jira, not a real Jira site', () => {
  const run = read('site/runs/run.js');
  assert.match(run, /Recorded test run/);
  assert.match(run, /mocked Jira API/);
  assert.match(run, /Not a run on a real Jira site/);
});

test('a fresh run of the app code gives exactly the saved replay', () => {
  const out = execFileSync(process.execPath, ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', 'tools/record-run.mjs', '--check'], {
    cwd: new URL('..', import.meta.url),
  }).toString();
  assert.match(out, /replay matches a fresh run of the code/);
});

test('the page loads only files that are in site/ (no server, no outside scripts)', () => {
  const html = read('site/index.html');
  const srcs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]).filter(s => !s.startsWith('https://github.com/'));
  for (const s of srcs) assert.ok(!/^https?:/.test(s), `outside file ${s}`);
  for (const s of srcs) read(`site/${s}`);
});
