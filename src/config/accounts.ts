/**
 * 社媒账号 × 最新作品（首页「社媒作品流」数据源，SPEC §7.7）
 *
 * 设计：**每个账号固定 4 个坑位**，横向排布。坑位里 `work` 为空时渲染成
 * 「待填」占位块（虚线 + 序号 + 提示），而不是假装有内容——这样 5 个账号
 * 的版式可以立刻看到效果，你只要把真实链接贴进来就把占位替换掉了。
 *
 * 缩略图完全复用作品集那套封面管线（lib/works.ts 的 resolveCover）：
 *   手动 cover → public/works/<key>.* 本地图 → 视频封面缓存/直推（B站 API、
 *   YouTube 直推、抖音 og:image）→ 主题渐变兜底。
 * 即：**贴一个视频链接，缩略图自动就来了**，不需要自己截图。
 *
 * ── 待你补齐（不影响现在的展示） ──────────────────────────────────
 *   1. 哔哩哔哩：space.bilibili.com/75797102（吉吉国民道理）——已有真实主页
 *   2. 抖音「紫色尖刺（啵啵骇灾）」——需要主页分享链接（现在指向站内搜索）
 *   3. 抖音「喵酱（特效团）」——同上
 *   4. 抖音「哈夫克小虫」——同上
 *   5. 第 5 个坑位：YouTube 频道，等你给频道链接
 *   头像：把文件丢进 public/socials/<key>.jpg（png/webp 同样认），无需改代码。
 */
import type { WorkItem } from '../types/works';

/** 一个坑位：有 work 就渲染缩略图卡，没有就渲染「待填」占位 */
export interface AccountSlot {
  work: WorkItem | null;
  /** 占位文案（如「贴抖音链接」） */
  hint?: string;
}

export interface SocialAccount {
  /** 与 public/socials/<key>.<ext> 头像文件名一致 */
  key: string;
  platform: 'bilibili' | 'douyin' | 'youtube';
  displayName: string;
  /** 展示用的账号标识（抖音号 / UID / @handle） */
  handle: string;
  /** 主页链接 */
  url: string;
  /** 头像兜底渐变（放了头像文件就被覆盖） */
  gradient: string;
  /** 用于封面兜底配色的序号（0–3，对应全局 .cv-N 渐变） */
  note: string;
  /** 固定 4 个坑位 */
  slots: AccountSlot[];
}

const TODO = (hint: string): AccountSlot => ({ work: null, hint });

export const ACCOUNTS: SocialAccount[] = [
  {
    key: 'bilibili-jiji',
    platform: 'bilibili',
    displayName: '吉吉国民道理',
    handle: 'UID 75797102',
    url: 'https://space.bilibili.com/75797102',
    gradient: 'linear-gradient(135deg, #fb7299, #23ade5)',
    note: '哔哩哔哩主频道 · 长视频与特效拆解',
    slots: [
      {
        work: {
          key: 'niagara-burst',
          title: 'Niagara 粒子：爆发与消散',
          kind: 'video',
          year: 2026,
          duration: '3:24',
          video: 'https://www.bilibili.com/video/BV1CCy7YkEvm',
          platform: 'bilibili',
          desc: '一条完整的粒子爆发—消散演示。',
        },
      },
      TODO('贴 B 站链接'),
      TODO('贴 B 站链接'),
      TODO('贴 B 站链接'),
    ],
  },
  {
    key: 'douyin-purple-spike',
    platform: 'douyin',
    displayName: '紫色尖刺',
    handle: '啵啵骇灾',
    url: 'https://www.douyin.com/search/%E7%B4%AB%E8%89%B2%E5%B0%96%E5%88%BA',
    gradient: 'linear-gradient(135deg, #25f4ee, #fe2c55)',
    note: '抖音主号 · 竖屏短剪辑',
    slots: [
      {
        work: {
          key: 'vertical-fx-loop',
          title: '竖屏特效循环',
          kind: 'video',
          year: 2026,
          duration: '0:18',
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/',
          desc: '为竖屏重排的循环特效。',
        },
      },
      TODO('贴抖音链接'),
      TODO('贴抖音链接'),
      TODO('贴抖音链接'),
    ],
  },
  {
    key: 'douyin-miaojiang',
    platform: 'douyin',
    displayName: '喵酱',
    handle: '特效团',
    url: 'https://www.douyin.com/search/%E5%96%B5%E9%85%B1%20%E7%89%B9%E6%95%88%E5%9B%A2',
    gradient: 'linear-gradient(135deg, #fe2c55, #7a5cff)',
    note: '抖音 · 特效团作品',
    slots: [TODO('贴抖音链接'), TODO('贴抖音链接'), TODO('贴抖音链接'), TODO('贴抖音链接')],
  },
  {
    key: 'douyin-hafuke',
    platform: 'douyin',
    displayName: '哈夫克小虫',
    handle: '个人号',
    url: 'https://www.douyin.com/search/%E5%93%88%E5%A4%AB%E5%85%8B%E5%B0%8F%E8%99%AB',
    gradient: 'linear-gradient(135deg, #ffb400, #fe2c55)',
    note: '抖音 · 日常与实验片段',
    slots: [TODO('贴抖音链接'), TODO('贴抖音链接'), TODO('贴抖音链接'), TODO('贴抖音链接')],
  },
  {
    key: 'youtube-main',
    platform: 'youtube',
    displayName: 'YouTube 频道',
    handle: '待填频道链接',
    url: 'https://www.youtube.com/',
    gradient: 'linear-gradient(135deg, #ff0033, #7a5cff)',
    note: '第 5 个坑位 · 等你给频道链接',
    slots: [
      {
        work: {
          key: 'reel-2026',
          title: '2026 个人作品集 Reel',
          kind: 'video',
          year: 2026,
          duration: '1:12',
          video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
          platform: 'youtube',
          desc: '作品集年剪。',
        },
      },
      TODO('贴 YouTube 链接'),
      TODO('贴 YouTube 链接'),
      TODO('贴 YouTube 链接'),
    ],
  },
];

/** 首页「最新动态」混排用的序号（0–3，对应全局 .cv-N 渐变） */
export const accountVariant = (key: string): number => {
  let sum = 0;
  for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
  return sum % 4;
};
