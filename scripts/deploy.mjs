// Publish the production build (dist/) to the gh-pages branch.
// Usage: npm run deploy  (this runs `npm run build` first)
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const out = join(tmpdir(), 'janbroz-gh-pages');

if (!existsSync(dist)) {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

const remote = execFileSync('git', ['remote', 'get-url', 'origin'], { cwd: root })
  .toString()
  .trim();

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(dist, out, { recursive: true });
writeFileSync(join(out, '.nojekyll'), '');

const git = (...args) => execFileSync('git', args, { cwd: out, stdio: 'inherit' });

git('init', '-q');
git('add', '-A');
git(
  '-c',
  'user.name=JanBroz Deploy',
  '-c',
  'user.email=deploy@janbroz.local',
  'commit',
  '-q',
  '-m',
  'Deploy site to gh-pages',
);
git('branch', '-M', 'gh-pages');
git('push', '-f', remote, 'gh-pages');

console.log('\nPublished to gh-pages → https://saber7jan.github.io/JanBroz/');
