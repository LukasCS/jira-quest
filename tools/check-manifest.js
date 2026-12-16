// Offline check of manifest.yml against the schema that ships with the Forge
// libraries (@forge/manifest). This is not `forge lint`: lint also needs a
// Forge login and checks scopes against the code. Exit 0 = schema check passed.
const path = require('node:path');
const { validate } = require('@forge/manifest');

const file = process.argv[2] || path.join(__dirname, '..', 'manifest.yml');

validate(false, file).then((r) => {
  const version = JSON.parse(require('node:fs').readFileSync(path.join(path.dirname(require.resolve('@forge/manifest')), '..', 'package.json'), 'utf8')).version;
  if (r.success) {
    console.log(`manifest.yml passes the @forge/manifest ${version} schema check`);
    process.exit(0);
  }
  for (const e of r.errors || []) console.log(`line ${e.line}: ${e.message}`);
  process.exit(1);
}).catch((e) => { console.error(e.message); process.exit(1); });
