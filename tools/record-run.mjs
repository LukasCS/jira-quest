// Records a test run of the app's own code for the replay page.
// It drives src/service.js (the code behind the Forge trigger and resolvers) through a
// scripted sprint, against testing/fake-jira.js: a mocked Jira REST API and mocked storage.
// The project, tickets and people are invented. This is NOT a run on a real Jira site.
//
//   node tools/record-run.mjs           write site/runs/run.js
//   node tools/record-run.mjs --check   run again, compare with site/runs/run.js, write nothing
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createService } from '../src/service.js';
import { FakeJira, FakeKvs } from '../testing/fake-jira.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'site', 'runs', 'run.js');

// Invented team and tickets (project key LAMP, "Lamplight booking app").
const P = {
  ana: { accountId: 'p-ana', displayName: 'Ana Q.' },
  bram: { accountId: 'p-bram', displayName: 'Bram V.' },
  chidi: { accountId: 'p-chidi', displayName: 'Chidi N.' },
  dana: { accountId: 'p-dana', displayName: 'Dana R.' },
};
const TICKETS = [
  { key: 'LAMP-1', type: 'Epic', priority: 'Medium', summary: 'Online booking for the reading room' },
  { key: 'LAMP-2', type: 'Story', priority: 'High', storyPoints: 5, summary: 'Pick a seat on a floor map', assignee: P.ana },
  { key: 'LAMP-3', type: 'Bug', priority: 'Highest', storyPoints: 8, summary: 'Bookings vanish after midnight', assignee: P.bram },
  { key: 'LAMP-4', type: 'Task', priority: 'Medium', storyPoints: 2, summary: 'Add seat photos to the catalogue', assignee: P.chidi },
  { key: 'LAMP-5', type: 'Bug', priority: 'Low', storyPoints: 1, summary: 'Typo on the cancel button', assignee: P.dana },
  { key: 'LAMP-6', type: 'Story', priority: 'Medium', storyPoints: 3, summary: 'Email a reminder the day before', assignee: P.chidi },
  { key: 'LAMP-7', type: 'Sub-task', priority: 'Medium', storyPoints: 1, summary: 'Write the reminder text', assignee: P.dana },
  { key: 'LAMP-8', type: 'Bug', priority: 'High', storyPoints: 3, summary: 'Map does not load on small screens', assignee: P.ana },
  { key: 'LAMP-9', type: 'Task', priority: 'Low', storyPoints: 1, summary: 'Rename the staging database', assignee: P.bram },
  { key: 'LAMP-10', type: 'Story', priority: 'Highest', storyPoints: 8, summary: 'Wait list when the room is full', assignee: P.bram },
  { key: 'LAMP-11', type: 'Bug', priority: 'Medium', storyPoints: 2, summary: 'Time zone shown wrong in receipts', assignee: P.dana },
  { key: 'LAMP-12', type: 'Task', priority: 'High', storyPoints: 3, summary: 'Load test the booking endpoint', assignee: P.chidi },
  { key: 'LAMP-13', type: 'Sub-task', priority: 'Low', storyPoints: 0, summary: 'Screenshot for the help page', assignee: P.ana },
  { key: 'LAMP-14', type: 'Bug', priority: 'High', storyPoints: 5, summary: 'Double charge on retry', assignee: null },
].map(t => ({ statusCategory: 'new', ...t }));

const IN_PROGRESS = { statusCategory: 'indeterminate', status: 'In Progress' };
const DONE = { statusCategory: 'done', status: 'Done' };
const TODO = { statusCategory: 'new', status: 'To Do' };

// The scripted sprint: [what happens in Jira, ticket, change]
const SCRIPT = [
  ['Board opened at the start of the sprint', null, null],
  ['Ana starts LAMP-2', 'LAMP-2', IN_PROGRESS],
  ['Dana closes LAMP-5', 'LAMP-5', DONE],
  ['Bram closes LAMP-3', 'LAMP-3', DONE],
  ['Chidi closes LAMP-4', 'LAMP-4', DONE],
  ['Ana closes LAMP-2', 'LAMP-2', DONE],
  ['Dana closes LAMP-7', 'LAMP-7', DONE],
  ['Same event delivered twice: LAMP-7 again', 'LAMP-7', {}],
  ['Ana closes LAMP-8', 'LAMP-8', DONE],
  ['LAMP-8 is reopened (the map still fails on one phone)', 'LAMP-8', TODO],
  ['Bram closes LAMP-9', 'LAMP-9', DONE],
  ['Chidi closes LAMP-6', 'LAMP-6', DONE],
  ['Ana closes LAMP-8 again', 'LAMP-8', DONE],
  ['Dana picks up the unassigned LAMP-14', 'LAMP-14', { assignee: P.dana, ...IN_PROGRESS }],
  ['Bram closes LAMP-10', 'LAMP-10', DONE],
  ['Dana closes LAMP-11', 'LAMP-11', DONE],
  ['Chidi closes LAMP-12', 'LAMP-12', DONE],
  ['Ana closes LAMP-13 (no story points, low priority)', 'LAMP-13', DONE],
  ['Dana closes LAMP-14', 'LAMP-14', DONE],
  ['Board opened at the end of the sprint', null, null],
];

async function record() {
  const jira = new FakeJira(TICKETS.map(t => ({ ...t })));
  const kvs = new FakeKvs();
  const service = createService({ requestJira: jira.requestJira, kvs });
  const steps = [];
  let ms = 0;
  for (const [label, key, change] of SCRIPT) {
    const callsBefore = jira.calls.length;
    const writesBefore = kvs.writes;
    const t0 = performance.now();
    let effects = [];
    if (key) {
      const ev = jira.update(key, change);
      effects = (await service.onIssueUpdated(ev)).effects;
    }
    const board = await service.board('LAMP');
    const panel = key ? await service.issueQuest(key) : null;
    ms += performance.now() - t0;
    steps.push({
      label,
      key,
      effects,
      calls: jira.calls.slice(callsBefore).map(c => `${c.method} ${c.path.split('?')[0]}`),
      writes: kvs.writes - writesBefore,
      quests: board.quests.map(q => ({ key: q.key, quest: q.quest, kind: q.kind, xp: q.xp, rank: q.rank, who: q.assignee ? q.assignee.displayName : null })),
      heroes: board.heroes.map(h => ({ name: h.name, xp: h.xp, level: h.level, into: h.into, needed: h.needed, heroClass: h.heroClass, quests: h.quests, achievements: h.achievements })),
      panel: panel ? { key, quest: panel.quest.quest, xp: panel.quest.xp, rank: panel.quest.rank, paid: !!panel.paid } : null,
    });
  }
  const totals = {
    steps: steps.length,
    events: SCRIPT.filter(s => s[1]).length,
    apiCalls: jira.calls.length,
    storageWrites: kvs.writes,
    xpAwarded: steps.flatMap(s => s.effects).filter(e => e.type === 'xp').reduce((n, e) => n + e.xp, 0),
    xpRevoked: steps.flatMap(s => s.effects).filter(e => e.type === 'xp-revoked').reduce((n, e) => n + e.xp, 0),
    achievements: steps.flatMap(s => s.effects).filter(e => e.type === 'achievement').length,
    levelUps: steps.flatMap(s => s.effects).filter(e => e.type === 'level-up').length,
  };
  return { steps, totals, ms };
}

const { steps, totals, ms } = await record();
const label = 'Recorded test run: the app\'s own trigger and resolver code (src/service.js) against a mocked Jira API, with an invented project, tickets and people. Not a run on a real Jira site (not done yet).';

if (process.argv.includes('--check')) {
  const text = readFileSync(out, 'utf8');
  const saved = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
  const same = JSON.stringify(saved.steps) === JSON.stringify(steps) && JSON.stringify(saved.totals) === JSON.stringify(totals);
  console.log(same ? 'replay matches a fresh run of the code' : 'replay DIFFERS from a fresh run of the code');
  console.log(JSON.stringify(totals));
  process.exit(same ? 0 : 1);
}

const run = {
  label,
  recordedAt: new Date().toISOString(),
  node: process.version,
  wallMs: Math.round(ms * 10) / 10,
  totals,
  steps,
};
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `// Written by tools/record-run.mjs. ${label}\nwindow.QUEST_RUN = ${JSON.stringify(run, null, 1)};\n`);
console.log(`wrote site/runs/run.js: ${steps.length} steps`);
console.log(JSON.stringify(totals));
