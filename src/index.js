// Forge entry points. Only this file touches the real Forge APIs.
import api from '@forge/api';
import Resolver from '@forge/resolver';
import { kvs } from '@forge/kvs';
import { createService } from './service.js';

const service = createService({
  requestJira: (path, options) => api.asApp().requestJira(path, options),
  kvs,
});

const resolver = new Resolver();

resolver.define('getBoard', ({ context }) => service.board(context.extension.project.key));
resolver.define('getIssueQuest', ({ context }) => service.issueQuest(context.extension.issue.key));

export const handler = resolver.getDefinitions();

// trigger: avi:jira:updated:issue (and created, for tickets created already done)
export const onIssueEvent = event => service.onIssueUpdated(event);
