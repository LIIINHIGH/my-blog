/**
 * 作品派生纯函数（docs/SPEC.md §8.2）
 * 封面解析优先级：手动 cover → 本地自动探测 → 封面缓存（npm run covers）→ YouTube 直推 → 主题渐变兜底
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import type { VideoPlatform, WorkItem, WorkRatio } from '../types/works';
import coversJson from '../data/video-covers.json';

const RAW = coversJson as unknown as Record<string, unknown>;
/** 去掉 $meta 等非封面键，只保留 string 值 */
const COVERS: Record<string, string> = Object.fromEntries(
  Object.entries(RAW).filter(([k, v]) => !k.startsWith('$') && typeof v === 'string'),
) as Record<string, string>;
const IMG_EXTS = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'svg'];

/** 本地封面/图片自动探测：public/works/<key>.<ext>（放文件即生效，无需改配置） */
export function detectLocalImage(key: string): string | null {
  if (!key) return null;
  for (const ext of IMG_EXTS) {
    const file = `${key}.${ext}`;
    if (existsSync(path.join(process.cwd(), 'public', 'works', file))) return `/works/${file}`;
  }
  return null;
}

/** 视频链接 → 平台 + 平台内 ID（无法解析时 platform='other'、id=null） */
export function parseVideo(url: string): { platform: VideoPlatform; id: string | null } {
  const u = url.trim();
  const bv = u.match(/(BV[0-9A-Za-z]{8,})/);
  if (bv) return { platform: 'bilibili', id: bv[1] };
  const av = u.match(/bilibili\.com\/video\/av(\d+)/);
  if (av) return { platform: 'bilibili', id: `av${av[1]}` };
  if (/(^|\.)b23\.tv/.test(u)) return { platform: 'bilibili', id: null };

  const yt =
    u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (yt) return { platform: 'youtube', id: yt[1] };
  if (/(^|\.)youtu\.be/.test(u)) return { platform: 'youtube', id: null };

  const vimeo = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { platform: 'vimeo', id: vimeo[1] };

  if (/(^|\.)douyin\.com/.test(u)) return { platform: 'douyin', id: null };

  return { platform: 'other', id: null };
}

/** YouTube 封面零请求直推（maxres 不存在时由浏览器/组件侧 hq 兜底） */
export function youtubeCover(id: string, hq = false): string {
  return `https://i.ytimg.com/vi/${id}/${hq ? 'hqdefault' : 'maxresdefault'}.jpg`;
}

export interface ResolvedCover {
  /** 可直接 <img src> 的地址；null = 用主题渐变封面 */
  src: string | null;
  /** 来源，用于调试与文档 */
  from: 'manual' | 'local' | 'cache' | 'derived' | 'none';
  /** YouTube 专用：maxres 拿不到时回退 hq 的地址 */
  fallbackSrc?: string;
}

/** 解析作品封面（构建期同步；不发网络请求——网络请求由 scripts/fetch-covers.mjs 预热缓存完成） */
export function resolveCover(work: WorkItem): ResolvedCover {
  if (work.cover) return { src: work.cover, from: 'manual' };

  const local = detectLocalImage(`${work.key}-cover`) ?? detectLocalImage(work.key);
  if (local) return { src: local, from: 'local' };

  const cached = COVERS[work.key];
  if (cached) return { src: cached, from: 'cache' };

  if (work.video) {
    const { platform, id } = parseVideo(work.video);
    if (platform === 'youtube' && id) {
      return { src: youtubeCover(id), from: 'derived', fallbackSrc: youtubeCover(id, true) };
    }
  }
  return { src: null, from: 'none' };
}

/** 卡片比例：显式 ratio → 竖屏 9/16 → 默认 16/9 */
export function resolveRatio(work: WorkItem): WorkRatio {
  if (work.ratio) return work.ratio;
  if (work.kind === 'video' && work.vertical) return '9/16';
  return '16/9';
}

export function ratioToPadding(ratio: WorkRatio): string {
  const [w, h] = ratio.split('/').map(Number);
  if (!w || !h) return '56.25%';
  return `${((h / w) * 100).toFixed(4)}%`;
}

/** 主题渐变封面变体（与 PostCard 色块封面同一构造，按 key 稳定派生） */
export function coverVariant(key: string): number {
  return [...key].reduce((s, c) => s + c.charCodeAt(0), 0) % 4;
}

/** 平台展示名与角标字符 */
export const PLATFORM_META: Record<VideoPlatform, { label: string; glyph: string }> = {
  bilibili: { label: '哔哩哔哩', glyph: 'B' },
  youtube: { label: 'YouTube', glyph: 'Y' },
  douyin: { label: '抖音', glyph: 'D' },
  vimeo: { label: 'Vimeo', glyph: 'V' },
  other: { label: '视频', glyph: '▶' },
};

/** 作品角标：视频显示平台，图片显示比例 */
export function workBadge(work: WorkItem): string {
  if (work.kind === 'video') {
    const p = work.platform ?? (work.video ? parseVideo(work.video).platform : 'other');
    return PLATFORM_META[p].label;
  }
  return resolveRatio(work);
}
