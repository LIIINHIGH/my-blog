/**
 * 站点元信息 · 单一来源（docs/SPEC.md §9）
 * Q9 已由人类提供（2026-09-10）：站点名「这人谁啊」、作者「谷天骁」。
 * 域名：真实部署域名 `my-blog-8j6.pages.dev`（Cloudflare Pages 免费子域名，2026-09-10 替换占位）；
 * SITE.url 与 astro.config.mjs 的 site 保持一致，sitemap/RSS/canonical/OG/robots 全部由此派生。
 */
import type { NavItem, SocialItem, ThemeOption } from '../types/content';

export interface SiteConfig {
  /** 品牌名（导航/页脚展示） */
  brand: string;
  title: string;
  author: string;
  description: string;
  url: string;
  lang: 'zh-CN';
  since: number;
  /** 导航结构（SPEC §4.2） */
  nav: NavItem[];
}

export const SITE: SiteConfig = {
  brand: '这人谁啊',
  title: '这人谁啊',
  author: '谷天骁',
  description: '「这人谁啊」——谷天骁的个人博客：工程、设计、随笔与读书笔记。',
  url: 'https://my-blog-8j6.pages.dev', // Q9：真实部署域名（Cloudflare Pages 免费子域名，已替换占位）
  lang: 'zh-CN',
  since: 2026,
  nav: [
    { key: 'home', label: '首页', href: '/' },
    { key: 'posts', label: '文章', href: '/posts/' },
    { key: 'categories', label: '分类', href: '/categories/' },
    { key: 'tags', label: '标签', href: '/tags/' },
    { key: 'archive', label: '归档', href: '/archive/' },
    { key: 'about', label: '关于', href: '/about/' },
  ],
};

/**
 * 关于页内容（SPEC §7.4；Q9 已提供：作者「谷天骁」）
 */
export const ABOUT = {
  /** 显示名（头像首字） */
  name: '谷天骁',
  /** 一句话身份 */
  role: '写代码的 · 写字的 · 玩插件的',
  /** 简介正文（支持 \n 换行） */
  bio: '你好，我是谷天骁。「这人谁啊」是我的个人博客：记录工程实践、设计思考、随笔与读书笔记。\n这个站点由 dsh（DeepSeek Harness）生成骨架，Astro 7 + Tailwind v4 构建，Fraunces / Inter 自托管字体，四套配色主题可切换。',
  /** 技术栈签名 */
  stack: [
    'Astro 7',
    'Tailwind CSS v4',
    'TypeScript',
    'MDX',
    'dsh · DeepSeek Harness',
    'Pagefind',
    'Cloudflare Pages',
  ],
  /** 头像渐变（缺省用主题色派生） */
  avatarGradient: 'linear-gradient(135deg, var(--accent), var(--accent-3))',
  /** 终端彩蛋 */
  motd: '$ dsh whoami → 谷天骁',
} as const;

/** 分类体系（SPEC §12 Q14，待确认） */
export const CATEGORIES = ['随笔', '工程', '设计', '读书'] as const;

/**
 * 四套配色主题（v2.2 换色；顺序即主题切换器展示顺序）
 * key 与 tokens.css / design-tokens.json 的 data-theme 值一一对应。
 * 设计原则：低彩度暖/冷中性底 + 单一高彩度焦点 + 相邻色相渐变。
 */
export const THEMES: ThemeOption[] = [
  { key: 'noir-brass', label: '墨金', mode: 'dark', dot: '#c8a45c' },
  { key: 'indigo-sumi', label: '蓝染', mode: 'dark', dot: '#5b7fa6' },
  { key: 'paper-vermilion', label: '纸与朱', mode: 'light', dot: '#a63a2b' },
  { key: 'violet-acid', label: '酸柠电紫', mode: 'dark', dot: '#7a5cff' },
];

/** 分页大小（SPEC §4.1） */
export const PAGE_SIZE = 10;

/**
 * Giscus 评论（SPEC §9.2，阶段 6 启用）
 * Q10 已提供仓库：https://github.com/LIIINHIGH/my-blog（public + Discussions 已开启）
 * ⚠️ repoId / categoryId 需由 GitHub API 生成，本环境无法访问 api.github.com；
 *    两个 ID 均为**非密钥**，任意一种方式补齐即可：
 *      ① 打开 https://giscus.app → 填 owner/repo → 选分类 → 复制 data-repo-id / data-category-id；
 *      ② 或在可访问 GitHub 的机器执行：
 *         curl -s https://api.github.com/repos/LIIINHIGH/my-blog | grep node_id
 *    （giscus GitHub App 授权在首次有人访问评论框时由浏览器引导完成，无需手动安装。）
 */
export const GISCUS = {
  repo: 'LIIINHIGH/my-blog',
  repoId: 'R_kgDOUV6iuA', // 替换好的仓库ID
  category: 'General', // 改成General，和你giscus页面保持一致
  categoryId: 'DIC_kwDOUV6iuM4DFWEZ', // 替换好的分类ID
  mapping: 'pathname',
  reactionsEnabled: '1',
  inputPosition: 'bottom', // 你之前giscus选的评论框在底部，这里从top改成bottom
} as const;


/** Giscus 是否已配置完整（缺 ID 时不渲染评论区，避免控制台报错） */
export const GISCUS_READY =
  !GISCUS.repoId.startsWith('TODO') && !GISCUS.categoryId.startsWith('TODO');

/**
 * Umami 分析（SPEC §9.3）
 * Q11 裁决（人类，2026-09-10）：**先放占位符，统计脚本后补**；上线后注册 umami.is →
 * 添加网站 → 把 Tracking ID 填到 websiteId 即生效（仅在 PROD 注入，dev 不上报）。
 */
export const ANALYTICS = {
  websiteId: 'TODO_UMAMI_WEBSITE_ID',
  host: 'TODO_UMAMI_HOST',
} as const;

/** Umami 是否已配置（未配置则完全不注入脚本，控制台零报错） */
export const ANALYTICS_READY =
  !ANALYTICS.websiteId.startsWith('TODO') && !ANALYTICS.host.startsWith('TODO');

/**
 * 社交链接（SPEC §7.1 社交区；点击外跳）
 * TODO(Q9)：以下为占位条目——把 id/url/avatarUrl 换成你的真实账号即可。
 */
export const SOCIALS: SocialItem[] = [
  {
    id: '@your-github',
    site: 'GitHub',
    url: 'https://github.com/',
    avatarGradient: 'linear-gradient(135deg, #6e5494, #24292e)',
    note: 'TODO(Q9)：替换为你的 GitHub 主页',
  },
  {
    id: '@your-x',
    site: 'X / Twitter',
    url: 'https://x.com/',
    avatarGradient: 'linear-gradient(135deg, #1da1f2, #0f1419)',
    note: 'TODO(Q9)：替换为你的 X 主页',
  },
  {
    id: '@your-juejin',
    site: '掘金',
    url: 'https://juejin.cn/',
    avatarGradient: 'linear-gradient(135deg, #1e80ff, #0e5fd8)',
    note: 'TODO(Q9)：替换为你的掘金主页',
  },
  {
    id: '@your-mail',
    site: 'Email',
    url: 'mailto:todo@example.com',
    avatarGradient: 'linear-gradient(135deg, #e8b54b, #ff4d8f)',
    note: 'TODO(Q9)：替换为你的邮箱',
  },
];
