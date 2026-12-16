// Copies the game rules into the site so the page runs the same file as the app.
// test/site.test.js checks the copy is byte-for-byte the same.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
fs.mkdirSync(path.join(root, 'site', 'quest'), { recursive: true });
fs.copyFileSync(path.join(root, 'src', 'quest', 'rules.js'), path.join(root, 'site', 'quest', 'rules.js'));
console.log('copied src/quest/rules.js -> site/quest/rules.js');
