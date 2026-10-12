#!/usr/bin/env node
/**
 * 视频封面预热缓存（docs/SPEC.md §8.3）
 *
 * 用法：
 *   npm run covers              # 只补缺失的
 *   npm run covers -- --force   # 全部重抓
 *   npm run covers -- --dry     # 只打印将要抓什么，不写文件
 *
 * 设计要点：
 *   · 构建（astro build）**不发任何网络请求**——封面全部读 src/data/video-covers.json；
 *     本脚本负责把封面抓下来写进缓存，可离线构建、可复现。
 *   · 抓不到不影响构建：组件退回主题渐变封面（永不出现裂图）。
 *   · 需要 Node 22.18+/23+（原生 TS 导入）；旧版本用 --experimental-strip-types。
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const ROOT = process.cwd();
const CACHE_FILE = path.join(ROOT, 'src', 'data', 'video-covers.json');
const WORKS_FILE = path.join(ROOT, 'src', 'config', 'works.ts');
const COVERS_DIR = path.join(ROOT, 'public', 'covers');

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
const TIMEOUT_MS = 12000;
const args = new Set(process.argv.slice(2));
const FORCE = args.has('--force');
const DRY = args.has('--dry');

const c = {
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
  ok: (s) => `\x1b[32m${s}\x1b[0m`,
  warn: (s) => `\x1b[33m${s}\x1b[0m`,
  err: (s) => `\x1b[31m${s}\x1b[0m`,
  b: (s) => `\x1b[1m${s}\x1b[0m`,
};

async function loadWorks() {
  try {
    const mod = await import(pathToFileURL(WORKS_FILE).href);
    return mod.WORKS ?? [];
  } catch (err) {
    console.error(c.err('✗ 无法导入 src/config/works.ts'));
    console.error(c.dim(`  ${err.message.split('\n')[0]}`));
    console.error(`  需要 Node 22.18+/23+（原生 TS 支持）。旧版本请改用：`);
    console.error(c.b('  node --experimental-strip-types scripts/fetch-covers.mjs'));
    process.exit(1);
  }
}

async function getJson(url, headers = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': UA, accept: 'application/json,text/html,*/*', ...headers },
      redirect: 'follow',
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { json: await res.json(), finalUrl: res.url, text: null };
  } finally {
    clearTimeout(t);
  }
}

async function getText(url, headers = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': UA, accept: 'text/html,*/*', ...headers },
      redirect: 'follow',
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { text: await res.text(), finalUrl: res.url };
  } finally {
    clearTimeout(t);
  }
}

/** B站：api.bilibili.com/x/web-interface/view → data.pic（必须带浏览器 UA，否则可能 -412） */
async function bilibiliCover(id) {
  const key = id.startsWith('av') ? `aid=${id.slice(2)}` : `bvid=${id}`;
  const { json } = await getJson(`https://api.bilibili.com/x/web-interface/view?${key}`, {
    referer: 'https://www.bilibili.com/',
  });
  if (json?.code !== 0 || !json?.data?.pic) throw new Error(json?.message || 'no pic field');
  // 先剥掉任意 @... 尺寸后缀，再追加 16:9 裁切 webp（省流量）
  const pic = String(json.data.pic).replace(/^http:/, 'https:').replace(/@.*$/, '');
  return `${pic}@672w_378h_1c.webp`;
}

/** YouTube：零请求直推（maxres 可能在冷门视频上 404，组件侧用 hq 兜底） */
function youtubeCover(id) {
  return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}

/** 抖音：短链跟随跳转 → 抓 og:image（可能需要登录/风控，失败即兜底） */
async function douyinCover(url) {
  const { text, finalUrl } = await getText(url, { referer: 'https://www.douyin.com/' });
  const og =
    text.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ??
    text.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
  if (!og) throw new Error(`未找到 og:image（final=${finalUrl.slice(0, 60)}）`);
  return og[1].replace(/^http:/, 'https:');
}

/** 通用兜底：抓页面 og:image */
async function ogImage(url) {
  const { text } = await getText(url);
  const og =
    text.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ??
    text.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
  if (!og) throw new Error('未找到 og:image');
  return og[1].replace(/^http:/, 'https:');
}

function detectPlatform(url) {
  if (/BV[0-9A-Za-z]{8,}|bilibili\.com|b23\.tv/.test(url)) return 'bilibili';
  if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
  if (/douyin\.com/.test(url)) return 'douyin';
  if (/vimeo\.com/.test(url)) return 'vimeo';
  return 'other';
}

/**
 * 本地化下载：把封面存进 public/covers/<key>.<ext>，彻底摆脱防盗链与 CDN 抖动。
 * 失败不影响流程——退回使用远端直链。
 * 注意：构建期「只读缓存」，下载只发生在本脚本里（构建零网络）。
 */
async function downloadCover(key, url, platform) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS * 2);
  try {
    const res = await fetch(url, {
      headers: {
        'user-agent': UA,
        accept: 'image/avif,image/webp,image/*,*/*',
        ...(platform === 'bilibili' ? { referer: 'https://www.bilibili.com/' } : {}),
      },
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const type = res.headers.get('content-type') ?? '';
    const ext = type.includes('avif')
      ? 'avif'
      : type.includes('webp')
        ? 'webp'
        : type.includes('png')
          ? 'png'
          : 'jpg';
    const bytes = Buffer.from(await res.arrayBuffer());
    if (bytes.length < 1024) throw new Error(`过小（${bytes.length}B），疑似占位图`);
    await mkdir(COVERS_DIR, { recursive: true });
    const file = `${key}.${ext}`;
    await writeFile(path.join(COVERS_DIR, file), bytes);
    return { local: `/covers/${file}`, bytes: bytes.length };
  } finally {
    clearTimeout(t);
  }
}

async function main() {
  const works = await loadWorks();
  const cache = JSON.parse(await readFile(CACHE_FILE, 'utf8').catch(() => '{}'));
  const videos = works.filter((w) => w.kind === 'video' && w.video && !w.cover);

  console.log(c.b(`\n视频封面预热 · ${videos.length} 条视频作品\n`));

  let ok = 0;
  let skip = 0;
  let fail = 0;

  for (const w of videos) {
    const platform = w.platform ?? detectPlatform(w.video);
    const label = `${w.key}`.padEnd(22);

    if (cache[w.key] && !FORCE) {
      console.log(`  ${c.dim('·')} ${label} ${c.dim('已缓存，跳过（--force 可重抓）')}`);
      skip++;
      continue;
    }
    if (DRY) {
      console.log(`  ${c.dim('·')} ${label} ${c.dim(`将抓取 [${platform}] ${w.video}`)}`);
      continue;
    }

    try {
      let cover;
      if (platform === 'bilibili') {
        const id = w.video.match(/BV[0-9A-Za-z]{8,}/)?.[0] ?? w.video.match(/av\d+/)?.[0];
        if (!id) throw new Error('短链需先展开（b23.tv 需联网跟随跳转）');
        cover = await bilibiliCover(id);
      } else if (platform === 'youtube') {
        const id = w.video.match(/(?:v=|shorts\/|embed\/|live\/|youtu\.be\/)([A-Za-z0-9_-]{6,})/)?.[1];
        if (!id) throw new Error('无法从链接解析 YouTube ID');
        cover = youtubeCover(id);
      } else if (platform === 'douyin') {
        cover = await douyinCover(w.video);
      } else {
        cover = await ogImage(w.video);
      }

      // 本地化：下载进 public/covers/（失败则保留远端直链）
      let stored = cover;
      let note = '';
      try {
        const dl = await downloadCover(w.key, cover, platform);
        stored = dl.local;
        note = ` → 本地化 ${Math.round(dl.bytes / 1024)}KB`;
      } catch (dlErr) {
        note = ` → 本地化失败（保留远端直链：${dlErr.message}）`;
      }

      cache[w.key] = stored;
      console.log(`  ${c.ok('✓')} ${label} ${c.dim(stored.slice(0, 66) + note)}`);
      ok++;
    } catch (err) {
      console.log(`  ${c.warn('!')} ${label} ${c.warn(`抓取失败：${err.message}`)}`);
      console.log(`  ${c.dim(' '.repeat(4) + '→ 该卡片将使用主题渐变封面（不影响构建）')}`);
      fail++;
    }
  }

  if (!DRY) {
    const out = {
      ...cache,
      $meta: {
        note: '视频封面缓存（由 `npm run covers` 生成，勿手改）。键 = works.ts 里的 work.key，值 = 本地 /covers/xxx 或远端直链。缺失时组件自动退回主题渐变封面。',
        version: 2,
        updatedAt: new Date().toISOString(),
      },
    };
    await writeFile(CACHE_FILE, `${JSON.stringify(out, null, 2)}\n`, 'utf8');
    console.log(
      `\n${c.b('结果')}：成功 ${ok} · 跳过 ${skip} · 失败 ${fail} → ${c.dim('src/data/video-covers.json')}\n`,
    );
  }
}

main().catch((err) => {
  console.error(c.err(`\n✗ ${err.message}\n`));
  process.exit(1);
});
