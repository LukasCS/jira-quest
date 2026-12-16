// Jira Quest game rules: plain functions, no Forge or Jira imports.
// The Forge resolver and trigger use them, the tests use them, and site/quest/rules.js
// is a byte-for-byte copy used by the browser page (checked by test/site.test.js).

export const KINDS = {
  Bug: { kind: 'monster', verb: 'Slay', base: 30 },
  Story: { kind: 'quest', verb: 'Complete', base: 50 },
  Task: { kind: 'errand', verb: 'Finish', base: 20 },
  'Sub-task': { kind: 'side', verb: 'Help with', base: 10 },
  Subtask: { kind: 'side', verb: 'Help with', base: 10 },
  Epic: { kind: 'campaign', verb: 'Lead', base: 0 },
};
const OTHER = { kind: 'errand', verb: 'Finish', base: 20 };

export const PRIORITY_MULTIPLIER = { Highest: 2, High: 1.5, Medium: 1, Low: 0.75, Lowest: 0.5 };
export const POINTS_XP = 10;
export const POINTS_CAP = 13;

export const CLASS_FOR_KIND = { monster: 'Bug Hunter', quest: 'Storyteller', errand: 'Artisan', side: 'Squire' };

export const ACHIEVEMENTS = {
  'first-blood': { name: 'First Blood', text: 'Slay your first bug.' },
  questor: { name: 'Questor', text: 'Complete your first story.' },
  'ten-down': { name: 'Ten Down', text: 'Finish 10 quests of any kind.' },
  'dragon-slayer': { name: 'Dragon Slayer', text: 'Slay an S-rank bug.' },
  comeback: { name: 'Comeback', text: 'Finish a quest that had been reopened.' },
  'level-5': { name: 'Veteran', text: 'Reach level 5.' },
};

/** Experience points for a ticket. issue: { type, priority, storyPoints } */
export function xpFor(issue) {
  const k = KINDS[issue.type] || OTHER;
  if (k.base === 0) return 0;
  const points = Math.max(0, Math.min(POINTS_CAP, Number(issue.storyPoints) || 0));
  const mult = PRIORITY_MULTIPLIER[issue.priority] ?? 1;
  return Math.round((k.base + POINTS_XP * points) * mult);
}

export function rankFor(xp) {
  if (xp >= 150) return 'S';
  if (xp >= 100) return 'A';
  if (xp >= 60) return 'B';
  if (xp >= 30) return 'C';
  return 'D';
}

/** Turn a ticket into a quest card. */
export function questFromIssue(issue) {
  const k = KINDS[issue.type] || OTHER;
  const xp = xpFor(issue);
  return {
    key: issue.key,
    title: issue.summary,
    quest: k.kind === 'campaign' ? `Campaign: ${issue.summary}` : `${k.verb}: ${issue.summary}`,
    kind: k.kind,
    xp,
    rank: k.kind === 'campaign' ? '-' : rankFor(xp),
    priority: issue.priority || 'Medium',
    assignee: issue.assignee || null,
    done: issue.statusCategory === 'done',
  };
}

/** Total XP needed to reach a level: level 1 = 0, 2 = 100, 3 = 300, 4 = 600, 5 = 1000 ... */
export function xpForLevel(level) {
  return 50 * level * (level - 1);
}

export function levelFor(xp) {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level++;
  return level;
}

export function progressFor(xp) {
  const level = levelFor(xp);
  const from = xpForLevel(level);
  const to = xpForLevel(level + 1);
  return { level, into: xp - from, needed: to - from, fraction: (xp - from) / (to - from) };
}

export function classFor(hero) {
  let best = null;
  for (const [kind, n] of Object.entries(hero.completed || {})) {
    if (n > 0 && (best === null || n > hero.completed[best] || (n === hero.completed[best] && kind < best))) best = kind;
  }
  return best ? CLASS_FOR_KIND[best] || 'Adventurer' : 'Novice';
}

export function emptyState() {
  return { heroes: {}, ledger: {}, log: [] };
}

function hero(state, person) {
  if (!state.heroes[person.accountId]) {
    state.heroes[person.accountId] = { accountId: person.accountId, name: person.displayName, xp: 0, completed: {}, achievements: [], quests: 0 };
  }
  const h = state.heroes[person.accountId];
  h.name = person.displayName || h.name;
  return h;
}

function clone(state) {
  return JSON.parse(JSON.stringify(state));
}

/**
 * Bring the game state in line with one ticket's current state. Returns { state, effects }.
 * The ledger makes it safe to call any number of times: a ticket pays out once while it is
 * done, and the XP is taken back if it is reopened.
 * issue: { key, summary, type, priority, storyPoints, statusCategory, assignee: {accountId, displayName}, reopened? }
 */
export function applyIssue(prev, issue, at = null) {
  const state = clone(prev);
  const effects = [];
  const paid = state.ledger[issue.key];
  const isDone = issue.statusCategory === 'done';
  const q = questFromIssue(issue);

  if (paid && !isDone) {
    const h = state.heroes[paid.accountId];
    if (h) {
      const before = levelFor(h.xp);
      h.xp = Math.max(0, h.xp - paid.xp);
      h.completed[paid.kind] = Math.max(0, (h.completed[paid.kind] || 0) - 1);
      h.quests = Math.max(0, h.quests - 1);
      effects.push({ type: 'xp-revoked', key: issue.key, accountId: h.accountId, name: h.name, xp: paid.xp });
      if (levelFor(h.xp) < before) effects.push({ type: 'level-down', accountId: h.accountId, name: h.name, level: levelFor(h.xp) });
    }
    delete state.ledger[issue.key];
    state.reopened = state.reopened || {};
    state.reopened[issue.key] = true;
  } else if (!paid && isDone && issue.assignee && q.xp > 0) {
    const h = hero(state, issue.assignee);
    const before = levelFor(h.xp);
    h.xp += q.xp;
    h.completed[q.kind] = (h.completed[q.kind] || 0) + 1;
    h.quests += 1;
    state.ledger[issue.key] = { accountId: h.accountId, xp: q.xp, kind: q.kind };
    effects.push({ type: 'xp', key: issue.key, accountId: h.accountId, name: h.name, xp: q.xp, quest: q.quest, rank: q.rank });
    const after = levelFor(h.xp);
    if (after > before) effects.push({ type: 'level-up', accountId: h.accountId, name: h.name, level: after });
    const earned = [];
    if (q.kind === 'monster' && h.completed.monster === 1) earned.push('first-blood');
    if (q.kind === 'quest' && h.completed.quest === 1) earned.push('questor');
    if (h.quests >= 10) earned.push('ten-down');
    if (q.kind === 'monster' && q.rank === 'S') earned.push('dragon-slayer');
    if (state.reopened && state.reopened[issue.key]) earned.push('comeback');
    if (after >= 5) earned.push('level-5');
    for (const a of earned) {
      if (!h.achievements.includes(a)) {
        h.achievements.push(a);
        effects.push({ type: 'achievement', accountId: h.accountId, name: h.name, achievement: a, title: ACHIEVEMENTS[a].name });
      }
    }
  }
  if (effects.length) {
    state.log.push(...effects.map(e => ({ ...e, at })));
    if (state.log.length > 200) state.log = state.log.slice(-200);
  }
  return { state, effects };
}

/** Heroes sorted by XP (then name), with level, progress and class. */
export function leaderboard(state) {
  return Object.values(state.heroes)
    .map(h => ({ ...h, ...progressFor(h.xp), heroClass: classFor(h) }))
    .sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name));
}
