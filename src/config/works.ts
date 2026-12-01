/**
 * 作品数据（docs/SPEC.md §8 / docs/WORKS.md）
 *
 * 怎么加作品：
 *   1) 图片作品：把图丢进 `public/works/<key>.jpg`（或 .png/.webp/.avif），
 *      下面写一条 { key, title, kind: 'image', ... } 即可——图片自动探测，无需写路径。
 *   2) 视频作品：粘 B站 / YouTube / 抖音 链接到 `video`，跑一次 `npm run covers` 抓封面
 *      （B站/抖音走网络抓取；YouTube 可零请求直接推导），抓不到就自动用主题渐变封面兜底。
 *   3) 想手动指定封面：写 `cover: '/works/xxx.jpg'` 或远端 URL（优先级最高）。
 *
 * 只放已确认属于站主的作品。尚未核验的项目不放示例数据占位。
 */
import type { WorkItem } from '../types/works';

export const WORKS: WorkItem[] = [];

/** 筛选用的分类并集（稳定顺序：先出现的在前） */
export const WORK_CATEGORIES: string[] = [
  ...new Set(WORKS.map((w) => w.category).filter((c): c is string => Boolean(c))),
];

/** 首页作品区：featured 优先，取前 n 条 */
export function getFeaturedWorks(n = 4): WorkItem[] {
  const featured = WORKS.filter((w) => w.featured);
  const rest = WORKS.filter((w) => !w.featured);
  return [...featured, ...rest].slice(0, n);
}
