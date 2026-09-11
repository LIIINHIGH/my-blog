/**
 * 构建期字体子集化（SPEC §9.4）
 * ─────────────────────────────────────────────────────────────
 * 输入（node_modules 内，全部自托管，不引 Google Fonts）：
 *   · 得意黑 Smiley Sans  → @fontpkg/smiley-sans/SmileySans-Oblique.ttf   （标题）
 *   · MiSans              → @fontpkg/mi-sans/MiSans-{Regular,Semibold}.otf（正文）
 *   · JetBrains Mono      → @fontsource-variable/jetbrains-mono（latin 子集，直接复制）
 * 处理：
 *   扫描 src/ 下全部文本（含文章 MDX）提取「站点实际用到的字符」+ 安全集
 *   （ASCII 可打印 + 中文标点 + UI 符号），用 subset-font（harfbuzz wasm）产出 woff2。
 * 输出：public/fonts/*.woff2 —— 随内容增长自动重新子集化（构建脚本串联，零人工）。
 */
import { readFile, writeFile, mkdir, readdir, stat, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import subsetFont from 'subset-font';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'src');
const OUT_DIR = path.join(ROOT, 'public', 'fonts');
const SCAN_EXT = new Set(['.astro', '.ts', '.md', '.mdx', '.css']);

/** 安全集：ASCII 可打印 + 常用标点/符号（不含中文——中文由内容扫描决定） */
const SAFETY =
  ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`' +
  'abcdefghijklmnopqrstuvwxyz{|}~' +
  '—–‘’“”…·×÷°©®™±≈≤≥∞←→↑↓↔↗↙◆◇●○■□▲▼✓✕∅⌕⌘⏎§¶†‡•‹›«»¡¿' +
  '，。、；：？！（）【】《》〈〉「」『』〔〕—…～￥·　';

async function walk(dir) {
  const out = [];
  for (const name of await readdir(dir)) {
    const full = path.join(dir, name);
    const s = await stat(full);
    if (s.isDirectory()) out.push(...(await walk(full)));
    else if (SCAN_EXT.has(path.extname(name))) out.push(full);
  }
  return out;
}

/** 站点实际用到的字符集合 */
async function collectChars() {
  const chars = new Set([...SAFETY]);
  const files = await walk(SRC_DIR);
  for (const f of files) {
    const text = await readFile(f, 'utf8');
    for (const ch of text) {
      const cp = ch.codePointAt(0);
      if (cp === undefined) continue;
      // 收集：CJK 统一表意文字 + 中文标点 + 全角符号（其余 ASCII 已由安全集覆盖）
      if (
        (cp >= 0x3000 && cp <= 0x303f) ||
        (cp >= 0x4e00 && cp <= 0x9fff) ||
        (cp >= 0xff00 && cp <= 0xffef) ||
        (cp >= 0x2000 && cp <= 0x206f)
      ) {
        chars.add(ch);
      }
    }
  }
  return [...chars].join('');
}

const JOBS = [
  {
    out: 'smiley-sans.woff2',
    src: 'node_modules/@fontpkg/smiley-sans/SmileySans-Oblique.ttf',
    label: '得意黑 Smiley Sans（标题）',
  },
  {
    out: 'misans-regular.woff2',
    src: 'node_modules/@fontpkg/mi-sans/MiSans-Regular.otf',
    label: 'MiSans Regular 400（正文）',
  },
  {
    out: 'misans-semibold.woff2',
    src: 'node_modules/@fontpkg/mi-sans/MiSans-Semibold.otf',
    label: 'MiSans Semibold 600（强调/按钮）',
  },
];

/** JetBrains Mono：fontsource 已按 unicode-range 子集化，直接复制 latin 变量字体 */
const MONO_SRC = 'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2';

async function main() {
  const text = await collectChars();
  const cjk = [...text].filter((c) => c.codePointAt(0) >= 0x4e00 && c.codePointAt(0) <= 0x9fff).length;
  console.log(`[fonts] 字符集：${[...text].length} 个字形（其中 CJK ${cjk} 个）`);

  await mkdir(OUT_DIR, { recursive: true });

  for (const job of JOBS) {
    const srcPath = path.join(ROOT, job.src);
    if (!existsSync(srcPath)) {
      console.error(`[fonts] 缺少源字体：${job.src}（跳过 ${job.out}）`);
      process.exitCode = 1;
      continue;
    }
    const input = await readFile(srcPath);
    const out = await subsetFont(input, text, { targetFormat: 'woff2' });
    await writeFile(path.join(OUT_DIR, job.out), out);
    const kb = (out.length / 1024).toFixed(1);
    console.log(`[fonts] ✓ ${job.label} → fonts/${job.out}（${kb} KB，源 ${(input.length / 1024 / 1024).toFixed(1)} MB）`);
  }

  const monoPath = path.join(ROOT, MONO_SRC);
  if (existsSync(monoPath)) {
    await copyFile(monoPath, path.join(OUT_DIR, 'jetbrains-mono.woff2'));
    const kb = ((await stat(path.join(OUT_DIR, 'jetbrains-mono.woff2'))).size / 1024).toFixed(1);
    console.log(`[fonts] ✓ JetBrains Mono（latin 变量子集）→ fonts/jetbrains-mono.woff2（${kb} KB）`);
  } else {
    console.error(`[fonts] 缺少源字体：${MONO_SRC}`);
    process.exitCode = 1;
  }
}

await main();
