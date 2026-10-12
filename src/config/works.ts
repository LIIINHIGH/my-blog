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
 * ⚠️ 下面 6 条是**示例数据**（Demonstration），替换成你自己的作品即可；key 改了就重新跑一次 covers。
 */
import type { WorkItem } from '../types/works';

export const WORKS: WorkItem[] = [
  {
    key: 'rainy-street-lumen',
    title: '雨夜街景 · Lumen 全动态光照',
    kind: 'image',
    desc: '一张以雨夜城市为题的实时渲染：湿地面反射、体积雾与霓虹招牌的层次压缩练习。',
    year: 2026,
    category: '场景',
    tools: ['Unreal Engine 5', 'Blender', 'Substance'],
    role: '独立完成（场景 / 灯光 / 后期）',
    featured: true,
  },
  {
    key: 'rusted-metal-study',
    title: '材质练习 · 锈蚀金属三件套',
    kind: 'image',
    desc: '同一条材质的三种时间状态：新、锈、蚀穿。重点在粗糙度断层的可读性。',
    year: 2026,
    category: '材质',
    tools: ['Substance Designer', 'UE5'],
    role: '独立完成',
    ratio: '4/3',
  },
  {
    key: 'niagara-burst',
    title: 'Niagara 特效 · 能量爆裂循环',
    kind: 'video',
    desc: '一发能量弹的完整生命周期：蓄力、爆裂、余烬。三段共享同一套材质与曲线。',
    year: 2026,
    category: '特效',
    tools: ['Unreal Engine 5', 'Niagara'],
    role: '独立完成',
    video: 'https://www.bilibili.com/video/BV1CCy7YkEvm',
    platform: 'bilibili',
    duration: '0:42',
    featured: true,
  },
  {
    key: 'reel-2026',
    title: '2026 个人作品集 Reel',
    kind: 'video',
    desc: '把这一年的场景、材质与特效剪成一支 90 秒的片子。',
    year: 2026,
    category: 'Reel',
    tools: ['UE5', 'DaVinci Resolve'],
    video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    platform: 'youtube',
    duration: '1:30',
  },
  {
    key: 'vertical-fx-loop',
    title: '竖屏特效循环 · 抖音投放版',
    kind: 'video',
    desc: '9:16 竖屏循环，验证同一套特效在移动端信息流里的可读性。',
    year: 2026,
    category: '特效',
    tools: ['UE5', 'Niagara'],
    video: 'https://v.douyin.com/xxxxxxx/',
    platform: 'douyin',
    duration: '0:15',
    vertical: true,
  },
  {
    key: 'anime-shader-test',
    title: '卡通渲染试验 · 描边与色阶',
    kind: 'image',
    desc: '后处理描边 + ramp 色阶的两种参数对撞，看看哪种更像手绘。',
    year: 2025,
    category: '材质',
    tools: ['UE5', 'HLSL'],
    ratio: '21/9',
  },
];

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
