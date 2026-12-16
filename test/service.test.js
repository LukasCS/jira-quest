// The app's trigger and resolver code against a fake Jira API and fake storage.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createService, stateKey } from '../src/service.js';
import { toIssue, STORY_POINT_FIELDS } from '../src/jira.js';
import { FakeJira, FakeKvs, jiraIssue } from '../testing/fake-jira.js';

const ana = { accountId: 'a1', displayName: 'Ana' };
function setup(issues) {
  const jira = new FakeJira(issues);
  const kvs = new FakeKvs();
  return { jira, kvs, service: createService({ requestJira: jira.requestJira, kvs }) };
}
const base = { summary: 'Fix the export', type: 'Bug', priority: 'High', assignee: ana };

test('trigger reads the ticket from Jira, pays XP and saves the state', async () => {
  const { jira, kvs, service } = setup([{ key: 'QST-7', ...base }]);
  jira.update('QST-7', { statusCategory: 'done' });
  const r = await service.onIssueUpdated({ issue: { key: 'QST-7' } });
  assert.equal(r.effects[0].xp, 45);
  assert.equal(jira.calls[0].method, 'GET');
  assert.match(jira.calls[0].path, /^\/rest\/api\/3\/issue\/QST-7\?fields=summary%2Cissuetype/);
  assert.equal((await kvs.get(stateKey('QST'))).heroes.a1.xp, 45);
});

test('trigger with no change does not write storage', async () => {
  const { kvs, service } = setup([{ key: 'QST-7', ...base }]);
  await service.onIssueUpdated({ issue: { key: 'QST-7' } });
  assert.equal(kvs.writes, 0);
});

test('event without an issue is ignored', async () => {
  const { jira, service } = setup([]);
  assert.deepEqual(await service.onIssueUpdated({}), { skipped: 'no issue in event' });
  assert.equal(jira.calls.length, 0);
});

test('Jira errors are reported, not swallowed', async () => {
  const { jira, service } = setup([{ key: 'QST-7', ...base }]);
  jira.failNext = 403;
  await assert.rejects(service.onIssueUpdated({ issue: { key: 'QST-7' } }), /issue QST-7: Jira answered 403/);
  await assert.rejects(service.onIssueUpdated({ issue: { key: 'QST-404' } }), /404/);
});

test('board lists open quests across pages, and the leaderboard', async () => {
  const issues = Array.from({ length: 120 }, (_, n) => ({ key: `QST-${n + 1}`, summary: `Ticket ${n + 1}`, type: 'Task', priority: 'Medium' }));
  issues.push({ key: 'OTHER-1', summary: 'Not this project', type: 'Task', priority: 'Medium' });
  const { jira, service } = setup(issues);
  jira.update('QST-1', { statusCategory: 'done', assignee: ana });
  await service.onIssueUpdated({ issue: { key: 'QST-1' } });
  const board = await service.board('QST');
  assert.equal(board.quests.length, 100, 'stops at the limit of 100');
  assert.ok(board.quests.every(q => q.key.startsWith('QST-') && q.key !== 'QST-1'));
  const searches = jira.calls.filter(c => c.path === '/rest/api/3/search/jql');
  assert.equal(searches.length, 2);
  assert.equal(searches[1].body.nextPageToken, '50');
  assert.match(searches[0].body.jql, /^project = "QST" AND statusCategory != Done/);
  assert.equal(board.heroes[0].name, 'Ana');
  assert.equal(board.recent[0].type, 'xp');
});

test('project key with a quote cannot change the JQL', async () => {
  const { jira, service } = setup([]);
  await service.board('QST" OR project = "X');
  assert.match(jira.calls[0].body.jql, /^project = "QST OR project = X"/);
});

test('issue panel shows the quest, whether it paid, and the hero', async () => {
  const { jira, service } = setup([{ key: 'QST-7', ...base }]);
  let p = await service.issueQuest('QST-7');
  assert.equal(p.quest.quest, 'Slay: Fix the export');
  assert.equal(p.paid, null);
  jira.update('QST-7', { statusCategory: 'done' });
  await service.onIssueUpdated({ issue: { key: 'QST-7' } });
  p = await service.issueQuest('QST-7');
  assert.deepEqual(p.paid, { accountId: 'a1', xp: 45, kind: 'monster' });
  assert.equal(p.hero.xp, 45);
});

test('story points are read from either common field', () => {
  for (const field of STORY_POINT_FIELDS) {
    const raw = jiraIssue({ key: 'X-1', summary: 's', type: 'Story', priority: 'Medium', statusCategory: 'new' });
    raw.fields.customfield_10016 = null;
    raw.fields[field] = 5;
    assert.equal(toIssue(raw).storyPoints, 5);
  }
  assert.equal(toIssue({ key: 'X-2', fields: {} }).type, 'Task');
});
