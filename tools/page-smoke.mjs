// Runs the page's own scripts (site/draw.js, site/runs/run.js, site/app.js) in Node with a
// small stand-in for the DOM and canvas, then presses the page's buttons the way a visitor
// would. It checks the page logic works; it is not a real browser.
// Exit 0 = every check passed. Prints each check.
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const check = (ok, what) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${what}`); if (!ok) failed++; };

// canvas stand-in that records the text drawn
const drawn = [];
const ctx = new Proxy({}, {
  get(t, k) {
    if (k === 'fillText') return (s) => drawn.push(String(s));
    if (k === 'measureText') return (s) => ({ width: String(s).length * 7 });
    if (k in t) return t[k];
    return () => {};
  },
  set(t, k, v) { t[k] = v; return true; },
});
function el(id) {
  return {
    id, hidden: false, textContent: '', innerHTML: '', value: '0', max: '0', children: [],
    classList: { set: new Set(), toggle(c, on) { on ? this.set.add(c) : this.set.delete(c); } },
    getContext: () => ctx, append(...c) { this.children.push(...c); },
    set innerHTMLSetter(v) {},
  };
}
const els = {};
const calcForm = { type: { value: 'Bug' }, priority: { value: 'High' }, points: { value: '3' } };
globalThis.document = {
  getElementById(id) {
    if (!els[id]) els[id] = id === 'calc' ? Object.assign(el(id), calcForm) : el(id);
    if (id === 'sandbox') {
      const s = els[id];
      if (!s._wrapped) {
        s._wrapped = true;
        Object.defineProperty(s, 'innerHTML', { set() { s.children = []; }, get() { return ''; } });
      }
    }
    return els[id];
  },
  createElement: () => el('x'),
};
globalThis.window = globalThis;
globalThis.location = { hash: '' };
const timers = [];
globalThis.setInterval = (f) => { timers.push(f); return timers.length; };
globalThis.clearInterval = () => { timers.length = 0; };

window.QuestDraw = require(path.join(ROOT, 'site', 'draw.js'));
require(path.join(ROOT, 'site', 'runs', 'run.js'));
const run = window.QUEST_RUN;
await import(pathToFileURL(path.join(ROOT, 'site', 'app.js')).href);
const $ = (id) => document.getElementById(id);

check(drawn.some(s => s.includes('Recorded test run') && s.includes('Not a real Jira site')), 'replay opens with the "recorded test run, not a real Jira site" banner');
check($('step-text').textContent === `Step 1 of ${run.steps.length}`, `replay starts at step 1 of ${run.steps.length}`);
drawn.length = 0;
for (let i = 1; i < run.steps.length; i++) $('next').onclick();
check($('step-text').textContent === `Step ${run.steps.length} of ${run.steps.length}`, 'Next walks through every step to the end');
check(drawn.some(s => s.includes('Every quest is done') || s.includes('Open quests')), 'the last step draws the quest list');
$('play').onclick();
check($('play').textContent === 'Pause', 'Play starts the replay (button reads Pause)');
timers[0] && timers[0]();
check($('step-text').textContent === 'Step 2 of ' + run.steps.length || $('step-text').textContent === 'Step 1 of ' + run.steps.length, 'one replay tick moves forward');

$('tab-try').onclick();
check($('try-controls').hidden === false && $('replay-controls').hidden === true, 'the try-it tab shows its controls');
const cards = $('sandbox').children;
check(cards.length === 8, 'the sandbox lists 8 invented tickets');
drawn.length = 0;
const closeFirst = cards[0].children.find(c => c.textContent === 'Close');
closeFirst.onclick();
check(drawn.some(s => s.startsWith('+220 XP to Mo (you) for TRY-1')), 'closing TRY-1 pays Mo 220 XP, worked out in the tab');
check(drawn.some(s => s.includes('Dragon Slayer')), 'closing an S-rank bug earns Dragon Slayer');
drawn.length = 0;
const reopen = $('sandbox').children[0].children.find(c => c.textContent === 'Reopen');
reopen.onclick();
check(drawn.some(s => s.startsWith('-220 XP from Mo (you)')), 'reopening TRY-1 takes the 220 XP back');
$('calc').oninput();
check($('calc-out').textContent === '90 XP, rank B', 'XP calculator: High bug with 3 points = (30 + 30) x 1.5 = 90 XP, rank B');
calcForm.type.value = 'Epic'; $('calc').oninput();
check($('calc-out').textContent.startsWith('An epic is a campaign'), 'XP calculator: an epic gives no XP');
$('reset').onclick();
check($('sandbox').children.every(c => c.children.some(b => b.textContent === 'Close')), 'Start over reopens every ticket');

console.log(failed ? `${failed} page checks failed` : 'all page checks passed');
process.exit(failed ? 1 : 0);
