const { execSync } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function run(cmd) {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { cwd: ROOT, stdio: 'inherit' });
}

console.log('=== Vespera Extension Build & Verification ===');
run('npm run check');
run('npm run package');
console.log('\n[DONE] Vespera build, validation, and VSIX packaging completed.');
