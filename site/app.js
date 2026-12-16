// Page logic: replay a recorded test run, or play with the rules in the tab.
import { applyIssue, emptyState, leaderboard, questFromIssue, xpFor, rankFor } from './quest/rules.js';

const { drawBoard } = window.QuestDraw;
const ctx = document.getElementById('board').getContext('2d');
const $ = id => document.getElementById(id);

// ---------- replay ----------
const run = window.QUEST_RUN;
const date = run.recordedAt.slice(0, 10);
const banner = `Recorded test run, ${date} (UTC): the app's own code against a mocked Jira API. Invented tickets and people. Not a real Jira site.`;
$('run-label').textContent = `${run.label} Recorded on ${date} (UTC) with Node ${run.node}.`;
const t = run.totals;
$('run-totals').textContent = `${t.events} Jira events, ${t.apiCalls} mocked API calls, ${t.storageWrites} storage writes, ${t.xpAwarded} XP paid, ${t.xpRevoked} XP taken back, ${t.levelUps} level-ups, ${t.achievements} achievements.`;
const slider = $('step');
slider.max = run.steps.length - 1;
let step = 0, timer = null;

function showStep(i) {
  step = Math.max(0, Math.min(run.steps.length - 1, i));
  slider.value = step;
  const s = run.steps[step];
  $('step-text').textContent = `Step ${step + 1} of ${run.steps.length}`;
  drawBoard(ctx, { title: 'LAMP · Lamplight booking app (invented)', banner, caption: `${step + 1}. ${s.label}`, ...s });
}
function stop() { clearInterval(timer); timer = null; $('play').textContent = 'Play'; }
$('prev').onclick = () => { stop(); showStep(step - 1); };
$('next').onclick = () => { stop(); showStep(step + 1); };
slider.oninput = () => { stop(); showStep(Number(slider.value)); };
$('play').onclick = () => {
  if (timer) return stop();
  if (step === run.steps.length - 1) showStep(0);
  $('play').textContent = 'Pause';
  timer = setInterval(() => (step === run.steps.length - 1 ? stop() : showStep(step + 1)), 1400);
};

// ---------- try it ----------
const people = { mo: { accountId: 'mo', displayName: 'Mo (you)' }, kit: { accountId: 'kit', displayName: 'Kit' }, ivy: { accountId: 'ivy', displayName: 'Ivy' } };
const START = [
  { key: 'TRY-1', type: 'Bug', priority: 'Highest', storyPoints: 8, summary: 'Checkout crashes on empty cart', assignee: people.mo },
  { key: 'TRY-2', type: 'Story', priority: 'High', storyPoints: 5, summary: 'Save a shopping list', assignee: people.kit },
  { key: 'TRY-3', type: 'Task', priority: 'Medium', storyPoints: 2, summary: 'Update the privacy page', assignee: people.ivy },
  { key: 'TRY-4', type: 'Bug', priority: 'Low', storyPoints: 1, summary: 'Logo blurry on dark mode', assignee: people.mo },
  { key: 'TRY-5', type: 'Story', priority: 'Medium', storyPoints: 3, summary: 'Share a list by link', assignee: people.mo },
  { key: 'TRY-6', type: 'Sub-task', priority: 'Medium', storyPoints: 1, summary: 'Icon for the share button', assignee: people.ivy },
  { key: 'TRY-7', type: 'Bug', priority: 'High', storyPoints: 3, summary: 'Totals off by one cent', assignee: people.kit },
  { key: 'TRY-8', type: 'Task', priority: 'Lowest', storyPoints: 0, summary: 'Tidy the old feature flags', assignee: people.mo },
];
let tickets, state, last;
function reset() {
  tickets = START.map(x => ({ ...x, statusCategory: 'new' }));
  state = emptyState();
  last = { effects: [], caption: 'Close a ticket below to pay its assignee.', key: null };
  render();
}
function toggle(key) {
  const tk = tickets.find(x => x.key === key);
  tk.statusCategory = tk.statusCategory === 'done' ? 'new' : 'done';
  const r = applyIssue(state, tk, new Date().toISOString());
  state = r.state;
  last = { effects: r.effects, caption: `${tk.statusCategory === 'done' ? 'You closed' : 'You reopened'} ${key}`, key };
  render();
}
function render() {
  $('sandbox').innerHTML = '';
  for (const tk of tickets) {
    const q = questFromIssue(tk);
    const div = document.createElement('div');
    div.className = 't' + (q.done ? ' done' : '');
    div.innerHTML = `<span><b>${tk.key}</b> ${q.quest.replace(/</g, '&lt;')} <small>${q.rank} · ${q.xp} XP · ${tk.assignee.displayName}</small></span>`;
    const b = document.createElement('button');
    b.textContent = q.done ? 'Reopen' : 'Close';
    b.onclick = () => toggle(tk.key);
    div.append(b);
    $('sandbox').append(div);
  }
  if ($('try-controls').hidden) return;
  const open = tickets.filter(x => x.statusCategory !== 'done').map(questFromIssue);
  drawBoard(ctx, {
    title: 'TRY · your sandbox, running in this tab',
    banner: 'Live in your browser: game rules from quest/rules.js. Invented tickets and people. Nothing is sent anywhere.',
    caption: last.caption,
    quests: open.map(q => ({ ...q, who: q.assignee && q.assignee.displayName })),
    heroes: leaderboard(state),
    effects: last.effects,
    idle: 'No XP change yet.',
    panel: last.key ? { key: last.key } : null,
  });
}
$('reset').onclick = reset;

function calc() {
  const f = $('calc');
  const issue = { type: f.type.value, priority: f.priority.value, storyPoints: Number(f.points.value) };
  const xp = xpFor(issue);
  $('calc-out').textContent = issue.type === 'Epic' ? 'An epic is a campaign: 0 XP, no rank.' : `${xp} XP, rank ${rankFor(xp)}`;
}
$('calc').oninput = calc;
calc();

// ---------- tabs ----------
function mode(m) {
  stop();
  $('tab-replay').classList.toggle('on', m === 'replay');
  $('tab-try').classList.toggle('on', m === 'try');
  $('replay-controls').hidden = m !== 'replay';
  $('try-controls').hidden = m !== 'try';
  if (m === 'replay') showStep(step); else render();
}
$('tab-replay').onclick = () => mode('replay');
$('tab-try').onclick = () => mode('try');
reset();
mode(location.hash === '#try' ? 'try' : 'replay');
