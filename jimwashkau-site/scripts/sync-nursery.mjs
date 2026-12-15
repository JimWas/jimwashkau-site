import { execFileSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dest = path.join(root, 'vendor/littleDroid');
const repo = 'https://github.com/JimWas/littleDroid.git';
const ref = process.env.LITTLEDROID_REF || 'main';

if (existsSync(path.join(dest, '.git'))) {
  execFileSync('git', ['-C', dest, 'fetch', '--depth', '1', 'origin', ref], { stdio: 'inherit' });
  execFileSync('git', ['-C', dest, 'checkout', '--force', 'FETCH_HEAD'], { stdio: 'inherit' });
} else {
  rmSync(dest, { recursive: true, force: true });
  execFileSync('git', ['clone', '--depth', '1', '--branch', ref, repo, dest], { stdio: 'inherit' });
}

const sha = execFileSync('git', ['-C', dest, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
console.log(`Nursery source: littleDroid ${sha} (${ref})`);
