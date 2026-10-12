// 一次性校验：design-tokens.json 可被解析，且与 tokens.css 的动效 token 对齐
import { readFile } from 'node:fs/promises';

const j = JSON.parse(await readFile('docs/design-tokens.json', 'utf8'));
const css = await readFile('src/styles/tokens.css', 'utf8');

const m = j.structural.motion;
const checks = [
  ['--ease-out', m.easing.out],
  ['--ease-in-out', m.easing.inOut],
  ['--ease-ui', m.easing.ui],
  ['--dur-fast', m.duration.fast],
  ['--dur-base', m.duration.base],
  ['--dur-slow', m.duration.slow],
];

let bad = 0;
for (const [name, val] of checks) {
  const norm = val.replace(/\s+/g, '');
  const hit = css.includes(`${name}: ${val}`) || css.replace(/\s+/g, '').includes(`${name}:${norm}`);
  if (!hit) {
    console.log(`✗ ${name} 不一致：design-tokens.json = ${val}`);
    bad++;
  } else {
    console.log(`✓ ${name} = ${val}`);
  }
}

// 已删除的 token 不得再出现在任何源文件里
const gone = ['--ease-spring'];
for (const g of gone) {
  const inCss = css.includes(g);
  if (inCss) {
    console.log(`✗ ${g} 应已删除，但 tokens.css 里还在`);
    bad++;
  } else {
    console.log(`✓ ${g} 已从 tokens.css 移除`);
  }
}

console.log(bad === 0 ? '\n令牌镜像一致 ✓' : `\n${bad} 处不一致 ✗`);
process.exit(bad === 0 ? 0 : 1);
