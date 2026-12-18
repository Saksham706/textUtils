import fs from 'fs';
import path from 'path';

const gitDir = path.join(process.cwd(), '.git');
if (!fs.existsSync(gitDir)) {
  console.log('[install-hooks] No .git directory found; skipping hook installation.');
  process.exit(0);
}

const hooksDir = path.join(gitDir, 'hooks');
fs.mkdirSync(hooksDir, { recursive: true });

const hookScript = `#!/bin/sh
node scripts/antivirus-guard.mjs
`;

for (const hookName of ['pre-commit', 'pre-push', 'post-merge']) {
  const hookPath = path.join(hooksDir, hookName);
  fs.writeFileSync(hookPath, hookScript, { encoding: 'utf8', mode: 0o755 });
}

console.log('[install-hooks] Installed pre-commit, pre-push, and post-merge antivirus hooks.');
