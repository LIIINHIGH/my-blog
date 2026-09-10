/**
 * 站点元信息 · 单一来源（docs/SPEC.md §9 / §12 Q9）
 * TODO(Q9)：以下占位值需人类提供真实信息后替换。
 */
import type { NavItem, SocialItem, ThemeOption } from '../types/content';

export interface SiteConfig {
  /** 站点品牌名（骨架期固定，正式名由 title 决定） */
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
  brand: 'dsh × Blog',
  title: 'TODO_SITE_TITLE',
  author: 'TODO_SITE_AUTHOR',
  description: 'TODO_SITE_DESCRIPTION',
  url: 'https://example.com', // 与 astro.config.mjs 的 site 保持一致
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

/** 分类体系（SPEC §12 Q14，待确认） */
export const CATEGORIES = ['随笔', '工程', '设计', '读书'] as const;

/**
 * 四套配色主题（设计系统规范 §四；顺序即主题切换器展示顺序）
 * key 与 tokens.css / design-tokens.json 的 data-theme 值一一对应。
 */
export const THEMES: ThemeOption[] = [
  { key: 'amber-dusk', label: '琥珀暮色', mode: 'dark', dot: '#e5b65c' },
  { key: 'jade-ink', label: '玄青', mode: 'dark', dot: '#35d0a6' },
  { key: 'paper-moon', label: '月白纸感', mode: 'light', dot: '#c23b2e' },
  { key: 'midnight-neon', label: '午夜霓虹', mode: 'dark', dot: '#6c5ce7' },
];

/** 分页大小（SPEC §4.1） */
export const PAGE_SIZE = 10;

/** Giscus 配置（SPEC §9.2，阶段 6 启用；ID 非密钥，可入库） */
export const GISCUS = {
  repo: 'TODO_GISCUS_REPO', // e.g. 'owner/repo'
  repoId: 'TODO_GISCUS_REPO_ID',
  category: 'Announcements',
  categoryId: 'TODO_GISCUS_CATEGORY_ID',
  mapping: 'pathname',
  reactionsEnabled: '1',
  inputPosition: 'top',
} as const;

/** Umami 分析（SPEC §9.3，阶段 6 启用；仅在 PROD 注入） */
export const ANALYTICS = {
  websiteId: 'TODO_UMAMI_WEBSITE_ID',
  host: 'TODO_UMAMI_HOST',
} as const;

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
