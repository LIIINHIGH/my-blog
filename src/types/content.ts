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
