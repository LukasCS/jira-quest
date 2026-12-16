import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  applyIssue, classFor, emptyState, leaderboard, levelFor, progressFor, questFromIssue, rankFor, xpFor, xpForLevel,
} from '../src/quest/rules.js';

const ana = { accountId: 'a1', displayName: 'Ana' };
const ben = { accountId: 'b2', displayName: 'Ben' };
const issue = (over = {}) => ({ key: 'QST-1', summary: 'Login fails on Safari', type: 'Bug', priority: 'Medium', storyPoints: 0, statusCategory: 'new', assignee: ana, ...over });

test('xp by type, points and priority', () => {
  assert.equal(xpFor({ type: 'Bug', priority: 'Medium' }), 30);
  assert.equal(xpFor({ type: 'Story', priority: 'Medium', storyPoints: 3 }), 80);
  assert.equal(xpFor({ type: 'Story', priority: 'Highest', storyPoints: 5 }), 200);
  assert.equal(xpFor({ type: 'Task', priority: 'Lowest' }), 10);
  assert.equal(xpFor({ type: 'Story', priority: 'Medium', storyPoints: 40 }), 180, 'points are capped at 13');
  assert.equal(xpFor({ type: 'Epic', priority: 'High' }), 0);
  assert.equal(xpFor({ type: 'Spike', priority: 'Medium' }), 20, 'unknown types count as tasks');
});

test('ranks', () => {
  assert.deepEqual([0, 29, 30, 60, 100, 150].map(rankFor), ['D', 'D', 'C', 'B', 'A', 'S']);
});

test('quest card text', () => {
  const q = questFromIssue(issue());
  assert.equal(q.quest, 'Slay: Login fails on Safari');
  assert.equal(q.kind, 'monster');
  assert.equal(q.rank, 'C');
  assert.equal(questFromIssue(issue({ type: 'Epic' })).quest, 'Campaign: Login fails on Safari');
});

test('levels', () => {
  assert.deepEqual([1, 2, 3, 4, 5].map(xpForLevel), [0, 100, 300, 600, 1000]);
  assert.deepEqual([0, 99, 100, 299, 300, 1000].map(levelFor), [1, 1, 2, 2, 3, 5]);
  assert.deepEqual(progressFor(150), { level: 2, into: 50, needed: 200, fraction: 0.25 });
});

test('finishing a ticket pays the assignee once', () => {
  let { state, effects } = applyIssue(emptyState(), issue({ statusCategory: 'done' }));
  assert.equal(state.heroes.a1.xp, 30);
  assert.deepEqual(effects.map(e => e.type), ['xp', 'achievement']);
  ({ state, effects } = applyIssue(state, issue({ statusCategory: 'done' })));
  assert.equal(state.heroes.a1.xp, 30, 'a second event for the same done ticket pays nothing');
  assert.equal(effects.length, 0);
});

test('reopening takes the XP back, finishing again pays again with Comeback', () => {
  let { state } = applyIssue(emptyState(), issue({ statusCategory: 'done' }));
  let r = applyIssue(state, issue({ statusCategory: 'indeterminate' }));
  assert.equal(r.state.heroes.a1.xp, 0);
  assert.equal(r.effects[0].type, 'xp-revoked');
  assert.equal(r.state.ledger['QST-1'], undefined);
  r = applyIssue(r.state, issue({ statusCategory: 'done', assignee: ben }));
  assert.equal(r.state.heroes.b2.xp, 30, 'pays whoever is assigned when it is done again');
  assert.ok(r.effects.some(e => e.achievement === 'comeback'));
});

test('no assignee, open tickets and epics pay nothing', () => {
  for (const i of [issue({ statusCategory: 'done', assignee: null }), issue(), issue({ type: 'Epic', statusCategory: 'done' })]) {
    const r = applyIssue(emptyState(), i);
    assert.equal(r.effects.length, 0);
    assert.deepEqual(r.state.heroes, {});
  }
});

test('level up, Dragon Slayer and Ten Down', () => {
  let state = emptyState();
  const all = [];
  for (let n = 1; n <= 10; n++) {
    const r = applyIssue(state, issue({ key: `QST-${n}`, priority: n === 1 ? 'Highest' : 'Medium', storyPoints: n === 1 ? 5 : 0, statusCategory: 'done' }));
    state = r.state;
    all.push(...r.effects);
  }
  assert.ok(all.some(e => e.achievement === 'dragon-slayer'), 'Highest bug with 5 points = 160 XP = S rank');
  assert.ok(all.some(e => e.achievement === 'ten-down'));
  assert.ok(all.some(e => e.type === 'level-up' && e.level === 2));
  assert.equal(state.heroes.a1.xp, 160 + 9 * 30);
});

test('state passed in is not changed', () => {
  const s = emptyState();
  applyIssue(s, issue({ statusCategory: 'done' }));
  assert.deepEqual(s, emptyState());
});

test('class and leaderboard order', () => {
  assert.equal(classFor({ completed: {} }), 'Novice');
  assert.equal(classFor({ completed: { monster: 3, quest: 1 } }), 'Bug Hunter');
  let state = emptyState();
  state = applyIssue(state, issue({ key: 'QST-1', statusCategory: 'done' })).state;
  state = applyIssue(state, issue({ key: 'QST-2', type: 'Story', storyPoints: 3, assignee: ben, statusCategory: 'done' })).state;
  const lb = leaderboard(state);
  assert.deepEqual(lb.map(h => [h.name, h.xp, h.heroClass]), [['Ben', 80, 'Storyteller'], ['Ana', 30, 'Bug Hunter']]);
});
