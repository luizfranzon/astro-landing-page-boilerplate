// Stop hook: the agent cannot finish while `npm run verify` fails (exit code 2 sends the output back).
import { spawnSync } from 'node:child_process';

const result = spawnSync('npm run verify', {
  cwd: process.env.CLAUDE_PROJECT_DIR,
  shell: true,
  encoding: 'utf8',
});

if (result.status !== 0) {
  process.stderr.write(`npm run verify failed:\n${(result.stdout + result.stderr).slice(-6000)}`);
  process.exit(2);
}
