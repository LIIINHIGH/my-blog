/**
 * 数据契约（docs/SPEC.md §6.4）——与组件 Props 一一对应，禁止 any。
 */
export interface PostSummary {
  slug: string;
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  category: string;
  tags: string[];
  minutes: number;
  featured: boolean;
  pinned: boolean;
  lang: 'zh-CN' | 'en';
}

export interface NavItem {
  key: string;
  label: string;
  href: string;
}

export interface KpiItem {
  value: string;
  label: string;
}

export interface TerminalLine {
  text: string;
  tone?: 'cmd' | 'ok' | 'accent';
}

export interface TocHeading {
  depth: number;
  slug: string;
  text: string;
}

export interface TagWeight {
  name: string;
  count: number;
  /** 1–5 映射标签云字号 12→20px（SPEC §7.3） */
  weight: 1 | 2 | 3 | 4 | 5;
}

export interface ArchiveMonth {
  month: number;
  posts: PostSummary[];
}

export interface ArchiveGroup {
  year: number;
  months: ArchiveMonth[];
}

/** 社交链接条目（SPEC §6.4 / §7.1 社交区） */
export interface SocialItem {
  /** 稳定 slug（头像文件按它命名：public/socials/<key>.png 存在即自动生效） */
  key: string;
  /** 展示 ID（如 @handle） */
  id: string;
  /** 平台 / 网站名 */
  site: string;
  /** 点击跳转地址 */
  url: string;
  /** 头像图片地址（可选；远端 URL，或改用 key 自动探测本地文件） */
  avatarUrl?: string;
  /** 头像渐变（缺省按站点色板兜底） */
  avatarGradient?: string;
  /** 悬停提示（如 TODO 提醒） */
  note?: string;
}

/** 配色主题选项（设计系统规范 §四；与 tokens.css data-theme 键一致） */
export interface ThemeOption {
  key: string;
  label: string;
  mode: 'dark' | 'light';
  /** 主题切换器色点 */
  dot: string;
}
