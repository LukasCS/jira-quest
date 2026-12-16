// Renders the PNGs in shots/ at 1280x800 by running the page's own drawing code
// (site/draw.js) in Node with @napi-rs/canvas, on the recorded test run (site/runs/run.js)
// and on the page's try-it sandbox rules (site/quest/rules.js). No browser is used, so the
// HTML buttons under the canvas are not in these pictures.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const { drawBoard, W, H } = require(path.join(ROOT, 'site', 'draw.js'));
const rules = await import(path.join(ROOT, 'site', 'quest', 'rules.js'));
for (const f of ['DejaVuSans.ttf', 'DejaVuSans-Bold.ttf']) {
  const p = path.join('/usr/share/fonts/truetype/dejavu', f);
  if (fs.existsSync(p)) GlobalFonts.registerFromPath(p, 'DejaVu Sans');
}
globalThis.window = {};
require(path.join(ROOT, 'site', 'runs', 'run.js'));
const run = globalThis.window.QUEST_RUN;
const date = run.recordedAt.slice(0, 10);
const banner = `Recorded test run, ${date} (UTC): the app's own code against a mocked Jira API. Invented tickets and people. Not a real Jira site.`;
const OUT = path.join(ROOT, 'shots');
fs.mkdirSync(OUT, { recursive: true });

function save(name, view) {
  const c = createCanvas(W, H);
  drawBoard(c.getContext('2d'), view);
  fs.writeFileSync(path.join(OUT, name), c.toBuffer('image/png'));
  console.log('wrote shots/' + name);
}
function replay(name, i) {
  const s = run.steps[i];
  save(name, { title: 'LAMP · Lamplight booking app (invented)', banner, caption: `${i + 1}. ${s.label}`, ...s });
}

replay('1-replay-start.png', 0);
replay('2-replay-dragon-slayer.png', run.steps.findIndex(s => s.effects.some(e => e.achievement === 'dragon-slayer')));
replay('3-replay-reopened.png', run.steps.findIndex(s => s.effects.some(e => e.type === 'xp-revoked')));
replay('4-replay-end.png', run.steps.length - 1);

// The try-it tab after closing three tickets, using the same calls app.js makes.
const mo = { accountId: 'mo', displayName: 'Mo (you)' }, kit = { accountId: 'kit', displayName: 'Kit' }, ivy = { accountId: 'ivy', displayName: 'Ivy' };
const tickets = [
  { key: 'TRY-1', type: 'Bug', priority: 'Highest', storyPoints: 8, summary: 'Checkout crashes on empty cart', assignee: mo },
  { key: 'TRY-2', type: 'Story', priority: 'High', storyPoints: 5, summary: 'Save a shopping list', assignee: kit },
  { key: 'TRY-3', type: 'Task', priority: 'Medium', storyPoints: 2, summary: 'Update the privacy page', assignee: ivy },
  { key: 'TRY-4', type: 'Bug', priority: 'Low', storyPoints: 1, summary: 'Logo blurry on dark mode', assignee: mo },
  { key: 'TRY-5', type: 'Story', priority: 'Medium', storyPoints: 3, summary: 'Share a list by link', assignee: mo },
  { key: 'TRY-6', type: 'Sub-task', priority: 'Medium', storyPoints: 1, summary: 'Icon for the share button', assignee: ivy },
  { key: 'TRY-7', type: 'Bug', priority: 'High', storyPoints: 3, summary: 'Totals off by one cent', assignee: kit },
  { key: 'TRY-8', type: 'Task', priority: 'Lowest', storyPoints: 0, summary: 'Tidy the old feature flags', assignee: mo },
].map(t => ({ ...t, statusCategory: 'new' }));
let state = rules.emptyState(), effects = [];
for (const key of ['TRY-2', 'TRY-3', 'TRY-1']) {
  const t = tickets.find(x => x.key === key);
  t.statusCategory = 'done';
  ({ state, effects } = rules.applyIssue(state, t));
}
const open = tickets.filter(x => x.statusCategory !== 'done').map(rules.questFromIssue);
save('5-try-it.png', {
  title: 'TRY · your sandbox, running in this tab',
  banner: 'Live in your browser: game rules from quest/rules.js. Invented tickets and people. Nothing is sent anywhere.',
  caption: 'You closed TRY-1',
  quests: open.map(q => ({ ...q, who: q.assignee && q.assignee.displayName })),
  heroes: rules.leaderboard(state),
  effects,
  panel: { key: 'TRY-1' },
});
