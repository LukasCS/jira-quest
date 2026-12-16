// Jira REST calls used by the app. `requestJira(route, options)` is passed in, so the
// tests can give a fake instead of api.asApp().requestJira. `route` is Forge's own
// helper, which escapes every value put into the path.
import { route } from '@forge/api';

// Story point fields: company-managed projects usually use customfield_10026,
// team-managed projects customfield_10016 ("Story point estimate").
export const STORY_POINT_FIELDS = ['customfield_10016', 'customfield_10026'];
export const FIELDS = ['summary', 'issuetype', 'priority', 'status', 'assignee', ...STORY_POINT_FIELDS];

export function toIssue(raw) {
  const f = raw.fields || {};
  const points = STORY_POINT_FIELDS.map(k => f[k]).find(v => typeof v === 'number');
  return {
    key: raw.key,
    summary: f.summary || '',
    type: f.issuetype?.name || 'Task',
    priority: f.priority?.name || 'Medium',
    storyPoints: points ?? 0,
    statusCategory: f.status?.statusCategory?.key || 'new',
    status: f.status?.name || '',
    assignee: f.assignee ? { accountId: f.assignee.accountId, displayName: f.assignee.displayName } : null,
  };
}

async function json(res, what) {
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`${what}: Jira answered ${res.status} ${body.slice(0, 200)}`);
  }
  return res.json();
}

export async function getIssue(requestJira, key) {
  const res = await requestJira(route`/rest/api/3/issue/${key}?fields=${FIELDS.join(',')}`, {
    headers: { Accept: 'application/json' },
  });
  return toIssue(await json(res, `issue ${key}`));
}

/** Open (not done) issues in a project, following nextPageToken, at most `limit`. */
export async function openIssues(requestJira, projectKey, limit = 100) {
  const issues = [];
  let nextPageToken;
  do {
    const res = await requestJira(route`/rest/api/3/search/jql`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jql: `project = "${projectKey.replace(/"/g, '')}" AND statusCategory != Done ORDER BY priority DESC, created ASC`,
        fields: FIELDS,
        maxResults: Math.min(50, limit - issues.length),
        ...(nextPageToken ? { nextPageToken } : {}),
      }),
    });
    const page = await json(res, 'search');
    issues.push(...(page.issues || []).map(toIssue));
    nextPageToken = page.nextPageToken;
  } while (nextPageToken && issues.length < limit);
  return issues;
}
