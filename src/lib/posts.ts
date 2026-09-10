/**
 * 内容派生纯函数（docs/SPEC.md §6.4）
 * 约定：全部为纯函数、无副作用、可单测；不在组件内直接读内容集合。
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ArchiveGroup, PostSummary, TagWeight } from '../types/content';

type PostEntry = CollectionEntry<'posts'>;

/** 条目 → 摘要（slug 取 entry.id；minutes 缺省按字数估算） */
export function toSummary(entry: PostEntry): PostSummary {
  const { data, id } = entry;
  return {
    slug: id,
    title: data.title,
    description: data.description,
    pubDate: data.pubDate,
    updatedDate: data.updatedDate,
    category: data.category,
    tags: data.tags,
    minutes: data.minutes ?? estimateMinutes(entry.body ?? ''),
    featured: data.featured,
    pinned: data.pinned,
    lang: data.lang,
  };
}

/** 全部文章摘要：排除 draft，按 pubDate 倒序（SPEC §6.4） */
export async function getPostSummaries(): Promise<PostSummary[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.PROD ? !data.draft : true);
  return posts
    .map(toSummary)
    .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());
}

/** 首页精选：pinned 优先 → featured → 时间倒序（SPEC §6.4） */
export async function getFeatured(n = 5): Promise<PostSummary[]> {
  const all = await getPostSummaries();
  const pinned = all.filter((p) => p.pinned);
  const featured = all.filter((p) => !p.pinned && p.featured);
  const rest = all.filter((p) => !p.pinned && !p.featured);
  return [...pinned, ...featured, ...rest].slice(0, n);
}

/** 按分类 / 标签过滤（SPEC §6.4） */
export async function getByCategory(category: string): Promise<PostSummary[]> {
  const all = await getPostSummaries();
  return all.filter((p) => p.category === category);
}

export async function getByTag(tag: string): Promise<PostSummary[]> {
  const all = await getPostSummaries();
  return all.filter((p) => p.tags.includes(tag));
}

/** 归档分组：年 → 月（SPEC §6.4） */
export function groupByYearMonth(posts: PostSummary[]): ArchiveGroup[] {
  const years = new Map<number, Map<number, PostSummary[]>>();
  for (const post of posts) {
    const y = post.pubDate.getFullYear();
    const m = post.pubDate.getMonth() + 1;
    if (!years.has(y)) years.set(y, new Map());
    const months = years.get(y)!;
    if (!months.has(m)) months.set(m, []);
    months.get(m)!.push(post);
  }
  return [...years.entries()]
    .sort(([a], [b]) => b - a)
    .map(([year, months]) => ({
      year,
      months: [...months.entries()]
        .sort(([a], [b]) => b - a)
        .map(([month, posts]) => ({ month, posts })),
    }));
}

/** 标签加权：count → 1–5 权重（SPEC §6.4） */
export function weightTags(posts: PostSummary[]): TagWeight[] {
  const counts = new Map<string, number>();
  for (const p of posts) {
    for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const max = sorted.length ? sorted[0][1] : 1;
  return sorted.map(([name, count]) => ({
    name,
    count,
    weight: Math.max(1, Math.min(5, Math.ceil((count / max) * 5))) as TagWeight['weight'],
  }));
}

/** 阅读时长估算：中文字数 / 400，向上取整，最小 1（SPEC §5.2） */
export function estimateMinutes(body: string): number {
  const zhChars = (body.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const words = (body.match(/[a-zA-Z0-9]+/g) ?? []).length;
  return Math.max(1, Math.ceil((zhChars + words) / 400));
}
