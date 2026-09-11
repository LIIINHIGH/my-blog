/**
 * 自托管字体装配（SPEC §9.4）
 * ─────────────────────────────────────────────────────────────
 * 字体对（v2.4.2 人类裁决：回到 v1 的字体对）：
 *   · 标题  Fraunces（衬线显示体，可变字体 wght + opsz）      —— --font-display
 *   · 正文  Inter（无衬线，可变字体 wght）                    —— --font-sans
 *   · 代码  JetBrains Mono（等宽，可变字体 wght）             —— --font-mono
 * 三款均取自 @fontsource* 官方包的 **latin 子集**（按 unicode-range 预子集），
 * 复制到 public/fonts/ 由本站托管 —— 不引 Google Fonts 或任何第三方 CDN。
 * 中文不设 webfont：沿用 v1 的系统栈（Noto Serif SC / Songti SC → 系统衬线；
 * Noto Sans SC / PingFang SC / Microsoft YaHei → 系统黑体），零额外下载。
 * 如需中文也自托管（跨设备一致），见 SPEC §9.4「可选升级」：装 subset-font +
 * 完整中文字体源，再在 JOBS 里加一条 subset 任务即可。
 */
import { copyFile, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'fonts');

const JOBS = [
  {
    out: 'fraunces.woff2',
    src: 'node_modules/@fontsource-variable/fraunces/files/fraunces-latin-standard-normal.woff2',
    label: 'Fraunces（标题 · 衬线显示体，wght+opsz 可变）',
  },
  {
    out: 'inter.woff2',
    src: 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
    label: 'Inter（正文 · 无衬线，wght 可变）',
  },
  {
    out: 'jetbrains-mono.woff2',
    src: 'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
    label: 'JetBrains Mono（代码 · 等宽，wght 可变）',
  },
];

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  let total = 0;

  for (const job of JOBS) {
    const srcPath = path.join(ROOT, job.src);
    if (!existsSync(srcPath)) {
      console.error(`[fonts] 缺少源文件：${job.src}（跳过 ${job.out}）`);
      process.exitCode = 1;
      continue;
    }
    await copyFile(srcPath, path.join(OUT_DIR, job.out));
    const size = (await stat(path.join(OUT_DIR, job.out))).size;
    total += size;
    console.log(`[fonts] ✓ ${job.label} → fonts/${job.out}（${(size / 1024).toFixed(1)} KB）`);
  }

  console.log(`[fonts] 自托管字体合计 ${(total / 1024).toFixed(1)} KB（latin 子集，中文走系统栈）`);
}

await main();
