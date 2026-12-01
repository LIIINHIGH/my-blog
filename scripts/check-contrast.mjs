/**
 * 深浅模式的无障碍对比度审计（正文 ≥ 4.5:1）。
 * 直接解析 src/styles/tokens.css，按 WCAG 2.1 公式计算，不依赖浏览器。
 *
 * 用法：node scripts/check-contrast.mjs
 */
import { readFile } from 'node:fs/promises';

const css = await readFile('src/styles/tokens.css', 'utf8');

/** 抓取某个主题选择器块内的令牌 */
function themeBlock(selector) {
  const start = css.indexOf(`${selector} {`);
  const end = css.indexOf('\n}', start);
  if (start < 0 || end < 0) throw new Error(`未找到 ${selector} 设计令牌`);
  return css.slice(start, end);
}

function token(block, name) {
  const m = block.match(new RegExp(`--${name}:\\s*([^;]+);`));
  return m ? m[1].trim() : null;
}

function parseColor(s) {
  if (!s) return null;
  s = s.trim();
  let m = s.match(/^#([0-9a-f]{6})$/i);
  if (m) {
    const n = parseInt(m[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 };
  }
  m = s.match(/^#([0-9a-f]{3})$/i);
  if (m) {
    const h = m[1];
    return {
      r: parseInt(h[0] + h[0], 16),
      g: parseInt(h[1] + h[1], 16),
      b: parseInt(h[2] + h[2], 16),
      a: 1,
    };
  }
  m = s.match(/^rgba?\(([^)]+)\)$/i);
  if (m) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  return null;
}

/** 前景（可能半透明）合成到背景上 */
function over(fg, bg) {
  const a = fg.a ?? 1;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

function luminance(c) {
  const ch = (v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}

const THEMES = [
  ['深色', ':root'],
  ['浅色', ":root[data-theme-mode='light']"],
];

/**
 * 每个断言：fg 令牌 / bg 令牌 / 最低要求 / 为什么
 * 背景若带 alpha（surface 系列）会自动合成到 --bg 上再算。
 */
const RULES = [
  { fg: 'text', bg: 'bg', min: 4.5, why: '正文（SPEC §7.5 正文 ≥ 4.5:1；调研建议 ≥ 12:1 更佳）' },
  { fg: 'text', bg: 'surface', min: 4.5, why: '卡片内正文（glass 面板上的文字）' },
  { fg: 'text-secondary', bg: 'bg', min: 4.5, why: '次级正文（描述、摘要）' },
  { fg: 'text-secondary', bg: 'surface', min: 4.5, why: '卡片内次级正文' },
  { fg: 'text-muted', bg: 'bg', min: 4.5, why: '弱化文字（元信息/日期/角标/面包屑）——muted 全部用于小字，按正文 4.5:1 要求' },
  { fg: 'text-muted', bg: 'surface', min: 4.5, why: '卡片内弱化文字' },
  { fg: 'accent', bg: 'bg', min: 3, why: '强调色（链接/hover 文字，非正文 3:1）' },
  { fg: 'accent', bg: 'surface', min: 3, why: '卡片内强调色' },
  { fg: 'accent-strong', bg: 'bg', min: 3, why: '强调色 hover 态' },
  { fg: 'on-accent', bg: 'accent', min: 4.5, why: '主按钮文字' },
  { fg: 'border-strong', bg: 'bg', min: 1.5, why: '交互描边（可见即可，非文字）' },
];

let fails = 0;
const summary = [];

for (const [theme, selector] of THEMES) {
  const block = themeBlock(selector);
  const bg = parseColor(token(block, 'bg'));
  console.log(`\n【${theme}】bg = ${token(block, 'bg')}`);
  for (const rule of RULES) {
    const rawFg = parseColor(token(block, rule.fg));
    let rawBg = parseColor(token(block, rule.bg));
    if (!rawFg || !rawBg) {
      console.log(`  ? ${rule.fg}/${rule.bg} 令牌缺失，跳过`);
      continue;
    }
    // surface 类带 alpha → 先合成到 --bg
    if (rawBg.a < 1) rawBg = over(rawBg, bg);
    const fg = rawFg.a < 1 ? over(rawFg, rawBg) : rawFg;
    const r = contrast(fg, rawBg);
    const pass = r >= rule.min;
    if (!pass) fails++;
    console.log(
      `  ${pass ? '✓' : '✗'} ${rule.fg} / ${rule.bg} = ${r}:1（需 ≥ ${rule.min}）` +
        (pass ? '' : `  ← ${rule.why}`),
    );
    summary.push({ theme, pair: `${rule.fg}/${rule.bg}`, ratio: r, min: rule.min, pass });
  }
}

console.log('\n—— 汇总（深浅模式）——');
const pairs = [...new Set(summary.map((s) => s.pair))];
for (const p of pairs) {
  const rows = summary.filter((s) => s.pair === p);
  const min = Math.min(...rows.map((r) => r.ratio));
  const max = Math.max(...rows.map((r) => r.ratio));
  const allPass = rows.every((r) => r.pass);
  console.log(`  ${allPass ? '✓' : '✗'} ${p}: ${min}~${max}:1`);
}

console.log(
  fails === 0
    ? `\n深浅模式对比度审计通过 ✓（${summary.length} 项断言）`
    : `\n${fails} 项对比度不达标 ✗`,
);
process.exit(fails === 0 ? 0 : 1);
