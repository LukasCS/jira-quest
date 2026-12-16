// What the app does, with Jira and storage passed in:
//   onIssueUpdated(event)  - trigger: pay or take back XP for one ticket
//   board(projectKey)      - project page: open quests and the leaderboard
//   issueQuest(issueKey)   - issue panel: the quest card for one ticket
import { getIssue, openIssues } from './jira.js';
import { applyIssue, emptyState, leaderboard, progressFor, questFromIssue, ACHIEVEMENTS } from './quest/rules.js';

export function projectOf(issueKey) {
  return String(issueKey).split('-')[0];
}

export function stateKey(projectKey) {
  return `quest-state-${projectKey}`;
}

export function createService({ requestJira, kvs }) {
  async function load(projectKey) {
    return (await kvs.get(stateKey(projectKey))) || emptyState();
  }

  return {
    async onIssueUpdated(event) {
      const key = event?.issue?.key;
      if (!key) return { skipped: 'no issue in event' };
      const issue = await getIssue(requestJira, key);
      const projectKey = projectOf(key);
      const { state, effects } = applyIssue(await load(projectKey), issue, event.timestamp || null);
      if (effects.length) await kvs.set(stateKey(projectKey), state);
      return { key, effects };
    },

    async board(projectKey) {
      const [issues, state] = await Promise.all([openIssues(requestJira, projectKey), load(projectKey)]);
      return {
        projectKey,
        quests: issues.map(questFromIssue),
        heroes: leaderboard(state),
        recent: state.log.slice(-10).reverse(),
        achievements: ACHIEVEMENTS,
      };
    },

    async issueQuest(issueKey) {
      const issue = await getIssue(requestJira, issueKey);
      const state = await load(projectOf(issueKey));
      const quest = questFromIssue(issue);
      const paid = state.ledger[issueKey] || null;
      const h = issue.assignee ? state.heroes[issue.assignee.accountId] : null;
      return {
        quest,
        paid,
        hero: h ? { name: h.name, xp: h.xp, ...progressFor(h.xp) } : null,
      };
    },
  };
}
