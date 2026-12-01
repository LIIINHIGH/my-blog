/** 追加一条首页动态；--publish 会构建并部署到现有 Cloudflare Pages 项目。 */
import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'src', 'data', 'updates.json');
const args = process.argv.slice(2);
const publish = args.includes('--publish');
const text = args.filter((arg) => arg !== '--publish').join(' ').replace(/\s+/g, ' ').trim();

if (!text || text === '--help') {
  console.log('用法：npm.cmd run update -- "今天做了什么" [--publish]');
  process.exit(text === '--help' ? 0 : 1);
}
if (text.length > 280) {
  console.error('动态请控制在 280 字以内。');
  process.exit(1);
}

const updates = JSON.parse(readFileSync(file, 'utf8'));
if (!Array.isArray(updates)) throw new Error('动态数据不是数组，未写入。');
const now = new Date().toISOString();
updates.unshift({
  id: `${now.replace(/\D/g, '').slice(0, 14)}-${randomUUID().slice(0, 8)}`,
  publishedAt: now,
  text,
});
writeFileSync(file, `${JSON.stringify(updates, null, 2)}\n`, 'utf8');
console.log(`已保存动态：${text}`);

if (publish) {
  const run = (windowsCommand, unixCommand) => {
    const isWindows = process.platform === 'win32';
    const result = isWindows
      ? spawnSync('cmd.exe', ['/d', '/s', '/c', windowsCommand], { cwd: root, stdio: 'inherit' })
      : spawnSync('sh', ['-c', unixCommand], { cwd: root, stdio: 'inherit' });
    if (result.error) throw result.error;
    if (result.status !== 0) process.exit(result.status ?? 1);
  };
  run('npm.cmd run build', 'npm run build');
  run('npx.cmd wrangler pages deploy dist --project-name my-blog', 'npx wrangler pages deploy dist --project-name my-blog');
}
