// An in-memory stand-in for the two Jira REST endpoints the app calls, and for Forge storage.
// Used by the tests and by tools/record-run.js. Every ticket and person in it is invented.

export function jiraIssue(i) {
  const category = { new: 'To Do', indeterminate: 'In Progress', done: 'Done' };
  return {
    id: String(i.id ?? 10000),
    key: i.key,
    fields: {
      summary: i.summary,
      issuetype: { name: i.type },
      priority: { name: i.priority },
      status: { name: i.status || category[i.statusCategory], statusCategory: { key: i.statusCategory } },
      assignee: i.assignee ? { accountId: i.assignee.accountId, displayName: i.assignee.displayName } : null,
      customfield_10016: i.storyPoints ?? null,
    },
  };
}

export class FakeJira {
  constructor(issues = []) {
    this.issues = new Map(issues.map(i => [i.key, { statusCategory: 'new', ...i }]));
    this.calls = [];
    this.failNext = null;
  }

  update(key, changes) {
    Object.assign(this.issues.get(key), changes);
    return { issue: { key }, timestamp: changes.at || null };
  }

  response(status, body) {
    return { ok: status < 400, status, json: async () => body, text: async () => JSON.stringify(body) };
  }

  // same signature as api.asApp().requestJira(route, options)
  requestJira = async (route, options = {}) => {
    const path = route.value ?? route;
    const method = options.method || 'GET';
    this.calls.push({ method, path, body: options.body ? JSON.parse(options.body) : undefined });
    if (this.failNext) {
      const status = this.failNext;
      this.failNext = null;
      return this.response(status, { errorMessages: ['fake failure'] });
    }
    let m = path.match(/^\/rest\/api\/3\/issue\/([^?]+)\?fields=/);
    if (m && method === 'GET') {
      const issue = this.issues.get(decodeURIComponent(m[1]));
      return issue ? this.response(200, jiraIssue(issue)) : this.response(404, { errorMessages: ['Issue does not exist'] });
    }
    if (path === '/rest/api/3/search/jql' && method === 'POST') {
      const body = JSON.parse(options.body);
      const project = body.jql.match(/project = "([^"]+)"/)[1];
      const open = [...this.issues.values()].filter(i => i.key.startsWith(project + '-') && i.statusCategory !== 'done');
      const start = body.nextPageToken ? Number(body.nextPageToken) : 0;
      const page = open.slice(start, start + body.maxResults);
      const next = start + body.maxResults < open.length ? String(start + body.maxResults) : undefined;
      return this.response(200, { issues: page.map(jiraIssue), ...(next ? { nextPageToken: next } : {}) });
    }
    return this.response(404, { errorMessages: [`fake Jira has no ${method} ${path}`] });
  };
}

export class FakeKvs {
  constructor() {
    this.data = new Map();
    this.writes = 0;
  }
  async get(key) {
    return this.data.has(key) ? JSON.parse(this.data.get(key)) : undefined;
  }
  async set(key, value) {
    this.writes++;
    this.data.set(key, JSON.stringify(value));
  }
}
