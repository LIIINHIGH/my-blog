import { ACCOUNTS } from '../config/accounts';
import type { SocialAccount } from '../config/accounts';
import type { WorkItem } from '../types/works';
import { PLATFORM_META, resolveCover } from './works';

export interface VideoUpdate {
  key: string;
  title: string;
  href: string;
  cover: string | null;
  accountName: string;
  platformLabel: string;
  /** 只有维护者核验过的平台发布日期才会返回。 */
  publishedAt?: string;
  /** 没有可靠日期时明确展示「最近收录」，不制造发布时间。 */
  dateLabel: string;
}

/** 可直接展示在动态区；更新账号配置并重新部署后才会更新。 */
export const VIDEO_UPDATE_NOTE = '各账号最近收录视频 · 非实时同步';

/** 验证为指定平台的具体视频页；搜索页、主页和任意外链不进入视频动态。 */
function videoHref(work: WorkItem, account: SocialAccount): string | null {
  if (work.kind !== 'video' || !work.video) return null;
  try {
    const url = new URL(work.video);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    const host = url.hostname.toLowerCase();
    const isHost = (domain: string) => host === domain || host.endsWith(`.${domain}`);
    const valid =
      (account.platform === 'bilibili' && isHost('bilibili.com') && /^\/video\/(BV[\da-z]+|av\d+)\/?$/i.test(url.pathname)) ||
      (account.platform === 'douyin' && isHost('douyin.com') && /^\/video\/\d+\/?$/.test(url.pathname)) ||
      (account.platform === 'youtube' && (
        (isHost('youtube.com') && ((url.pathname === '/watch' && /^[\w-]{6,}$/.test(url.searchParams.get('v') ?? '')) || /^\/shorts\/[\w-]{6,}\/?$/.test(url.pathname))) ||
        (host === 'youtu.be' && /^\/[\w-]{6,}\/?$/.test(url.pathname))
      ));
    if (!valid) return null;
    // Tracking parameters must not make one video appear as multiple updates.
    const videoId = account.platform === 'youtube' ? url.searchParams.get('v') : null;
    url.search = '';
    url.hash = '';
    if (videoId) url.searchParams.set('v', videoId);
    url.pathname = url.pathname.replace(/\/$/, '');
    return url.href;
  } catch {
    return null;
  }
}

function verifiedDate(value?: string): string | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)) return undefined;
  const time = Date.parse(value);
  return Number.isFinite(time) ? value : undefined;
}

/**
 * 静态数据投影，构建期间不请求平台接口。
 *
 * 当前账号列表按各账号作品的收录顺序维护，没有完整的已核验发布日期。
 * 因此按账号轮询，默认各取第一条；不把年份或抖音 ID 当成发布时间排序。
 * 当所有候选都有 publishedAt 时才启用跨账号倒序时间线。
 */
export function getVideoUpdates(limit = 5): VideoUpdate[] {
  const count = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 5;
  if (count === 0) return [];
  const updates: VideoUpdate[] = [];
  const seen = new Set<string>();
  const rows = ACCOUNTS.map((account) => ({
    account,
    works: account.slots.flatMap(({ work }) => {
      const href = work ? videoHref(work, account) : null;
      return work && href ? [{ work, href }] : [];
    }),
  }));
  const maxLength = Math.max(0, ...rows.map((row) => row.works.length));
  for (let index = 0; index < maxLength; index++) {
    for (const { account, works } of rows) {
      const entry = works[index];
      if (!entry || seen.has(entry.href)) continue;
      seen.add(entry.href);
      const publishedAt = verifiedDate(entry.work.publishedAt);
      updates.push({
        key: entry.work.key,
        title: entry.work.title,
        href: entry.href,
        cover: resolveCover(entry.work).src,
        accountName: account.displayName,
        platformLabel: PLATFORM_META[account.platform].label,
        ...(publishedAt ? { publishedAt } : {}),
        dateLabel: publishedAt
          ? new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(publishedAt))
          : '最近收录',
      });
    }
  }
  if (updates.length > 0 && updates.every((update) => update.publishedAt)) {
    updates.sort((a, b) => Date.parse(b.publishedAt!) - Date.parse(a.publishedAt!));
  }
  return updates.slice(0, count);
}
