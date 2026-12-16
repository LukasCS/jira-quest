Jira Quest - Atlassian Forge app that turns Jira tickets into RPG quests with experience points and a team leaderboard | Atlassian Forge, Jira Cloud REST API, UI Kit (React), JavaScript, Node.js

- Built a Forge app for Jira with a project page, an issue panel and an issue-event trigger that pays experience points when a ticket is done and takes them back when it is reopened, stored in Forge key-value storage and covered by 22 automated tests run against a mocked Jira REST API.
- Made the trigger idempotent with a ledger, so an event delivered twice paid nothing extra and wrote nothing to storage in a recorded 18-event test sprint (56 mocked API calls, 15 storage writes).
- Built a static replay page of that recorded test run and an in-browser sandbox that runs the same rules file as the app, kept identical by a test.

Skills proved: Atlassian Forge (manifest modules, resolvers, product-event triggers, UI Kit, storage, scopes), Jira Cloud REST API v3 (issue fields, enhanced JQL search with paging), testing against a mocked API, idempotent event handling, static web deployment.
