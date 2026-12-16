# Jira Quest

An Atlassian Forge app for Jira that turns tickets into RPG quests. Every ticket gets an
experience-point (XP) value and a rank from its type, priority and story points. When a ticket
moves to Done, the assignee earns the XP; if it is reopened, the XP is taken back. A project
page shows the open quests and a party leaderboard with levels, hero classes and achievements,
and an issue panel shows the quest card for one ticket.

**See it in the browser:** https://lukascs.github.io/jira-quest/ (not published yet; the page is in `site/`).
It has two tabs:

- **Replay a recorded test run.** A scripted sprint of 18 Jira events run through the app's own
  trigger and resolver code against a **mocked** Jira API, recorded on 2026-12-16. The project,
  tickets and people are invented. It is not a run on a real Jira site.
- **Try the rules yourself.** Close and reopen invented tickets; the XP, levels and achievements
  are worked out in the tab by the same rules file the app uses. No Jira and no server.

## Why it proves the skill (Jira / Atlassian Forge)

- It is a complete Forge app: `manifest.yml` with a Jira project page, a Jira issue panel and a
  product-event trigger (`avi:jira:updated:issue`, `avi:jira:created:issue`), a resolver function,
  UI Kit screens (`@forge/react`, rendered natively), Forge key-value storage (`@forge/kvs`), and
  calls to the Jira Cloud REST API v3 through `api.asApp().requestJira` with the `route` template.
- It reads Jira the way a real app must: the issue endpoint with an explicit field list, the
  enhanced JQL search (`POST /rest/api/3/search/jql`) with `nextPageToken` paging, two common
  story-point custom fields, and errors reported with Jira's status code instead of swallowed.
- Trigger events can arrive twice. A ledger makes the trigger idempotent: the replay delivers one
  event twice and the second delivery changes nothing and writes nothing to storage.
- All Jira and storage access is passed in (`createService({ requestJira, kvs })`), so the tests
  run the real code against `testing/fake-jira.js` without a Jira site or a login.

## Run it (one command)

Needs Node 22 and Python 3. From the repo folder:

```
npm ci && python3 tools/see_it_run.py
```

It prints each check and exits with 0 when all pass:

```
PASS  unit and mocked-Jira tests  (22 pass, 0 fail)
PASS  manifest.yml schema check (offline, not forge lint)  (manifest.yml passes the @forge/manifest 13.11.0 schema check)
PASS  backend and both UI Kit screens bundle with esbuild  (3 of 3 bundles built)
PASS  saved replay equals a fresh run of the app code  (replay matches a fresh run of the code)
PASS  page scripts run and respond to button presses (Node stand-in, not a browser)  (14 page checks pass)
PASS  shots/ has 3 to 5 PNGs at 1280x800  (5 files)
PASS  site/ serves as plain static files (as on GitHub Pages)  (5 files, missing: none)

7 of 7 checks passed
```

To open the page locally: `python3 -m http.server -d site 8000`, then http://localhost:8000/.

## How XP works

XP = (base for the ticket type + 10 per story point, at most 13 points) × priority multiplier,
rounded. Bases: Story 50, Bug 30, Task 20, Sub-task 10, Epic 0 (an epic is a campaign, not a
quest). Multipliers: Highest 2, High 1.5, Medium 1, Low 0.75, Lowest 0.5. Rank: S from 150 XP,
A from 100, B from 60, C from 30, otherwise D. Reaching level n takes 50 × n × (n − 1) XP in
total (level 2 at 100, level 3 at 300, level 5 at 1,000). A hero's class comes from the kind of
ticket they close most (Bug Hunter, Storyteller, Artisan, Squire). Achievements: First Blood,
Questor, Ten Down, Dragon Slayer (an S-rank bug), Comeback (finish a reopened ticket), Veteran.

Examples (from `src/quest/rules.js`): a High story with 5 points is 150 XP; a Highest bug with
8 points is 220 XP; a High bug with 3 points is 90 XP; a Low sub-task with 0 points is 8 XP;
an epic is 0 XP.

## Measured numbers

All of these come from runs done on 2026-12-16, and `python3 tools/prove.py` measures every one
of them again and compares.

| What | Result | Command |
|---|---|---|
| Automated tests | 22 pass, 0 fail (rules, mocked-Jira service, site copy and replay) | `npm test` |
| Page checks (page scripts run in Node with a DOM stand-in) | 14 pass | `node tools/page-smoke.mjs` |
| Recorded test run | 20 steps, 18 Jira events, 56 mocked API calls, 15 storage writes | `node tools/record-run.mjs --check` |
| XP in the recorded test run | 1,256 XP paid, 90 XP taken back after a reopen, 5 level-ups, 8 achievements | `node tools/record-run.mjs --check` |
| Same event delivered twice | 0 extra storage writes, no XP paid twice | `python3 tools/prove.py` |
| Manifest | passes the schema in @forge/manifest 13.11.0 (this is not `forge lint`) | `node tools/check-manifest.js` |
| Bundles | `src/index.js`, `board.jsx` and `panel.jsx` all bundle with every import resolved | `node tools/bundle-check.js` |

The XP examples in "How XP works" are also re-measured by `tools/prove.py`.

## Tested with

Node 22.23.5, npm 10.9.9, Python 3.13.18, @forge/api 8.6.1, @forge/bridge 7.5.1,
@forge/react 12.6.2, @forge/resolver 2.0.2, @forge/kvs 2.1.5, @forge/manifest 13.11.0,
react 18.3.1, esbuild 0.28.2, @napi-rs/canvas 1.2.1 (screenshots only), Forge CLI 16.2.0
(installed, but every Forge CLI command that matters needs a login; see below).
Forge runtime in the manifest: nodejs22.x.

## Not run yet

- **`forge lint`, `forge register`, `forge deploy` and `forge install`.** They need a Forge login
  and a Jira site. `forge lint` was tried and stopped at "not logged in". The manifest has a
  placeholder app id that `forge register` replaces.
- **A run on a real Jira site.** Every Jira response in the tests and the replay comes from
  `testing/fake-jira.js`, a mock of the two endpoints the app calls. The real API may differ in
  details the mock does not cover.
- **The UI Kit screens inside Jira.** `board.jsx` and `panel.jsx` bundle, and their component
  names were checked against the installed `@forge/react`, but they have not been rendered in Jira.
- **The page in a real browser.** The page scripts were run in Node with a stand-in for the DOM and
  canvas, and the screenshots were drawn by the page's own `site/draw.js` with a Node canvas
  library, not taken from a browser. So the HTML buttons under the canvas are not in the pictures.
- **The GitHub Actions workflow and GitHub Pages.** `.github/workflows/ci.yml` has not run, and
  the Pages link above is not live until the repo is pushed.

## Layout

```
manifest.yml            Forge app: project page, issue panel, issue trigger, functions, scopes
src/quest/rules.js      game rules, plain functions (also copied to site/quest/rules.js)
src/jira.js             the two Jira REST calls and the field mapping
src/service.js          trigger and resolver logic with Jira and storage passed in
src/index.js            Forge entry points (resolver definitions and the trigger handler)
src/frontend/*.jsx      UI Kit project page and issue panel
testing/fake-jira.js    mocked Jira REST API and storage (invented data)
test/                   node:test tests
site/                   the static page (replay and try-it), draw.js shared with the screenshots
tools/                  see_it_run.py, prove.py, record-run.mjs, check-manifest.js, bundle-check.js,
                        page-smoke.mjs, build-site.js, shots/render_shots.mjs
shots/                  five 1280x800 PNGs
```

## Data

All tickets, projects and people are invented: the LAMP project in the replay, the TRY tickets
in the try-it tab, and the people in the tests. No real Jira data was used.

## Licence

MIT. See LICENSE.
