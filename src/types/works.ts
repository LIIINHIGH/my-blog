/**
 * 作品集数据契约（docs/SPEC.md §8）
 * 用于首页「作品」区与 /works/ 页；图片作品与视频作品共用一张卡。
 */
export type WorkKind = 'image' | 'video';

export type VideoPlatform = 'bilibili' | 'youtube' | 'douyin' | 'vimeo' | 'other';

/** 卡片比例（竖屏视频用 9/16，宽幅渲染图用 21/9） */
export type WorkRatio = '16/9' | '4/3' | '1/1' | '4/5' | '9/16' | '21/9';

export interface WorkItem {
  /** 稳定 slug：封面缓存键、图片自动探测文件名（public/works/<key>.jpg） */
  key: string;
  title: string;
  kind: WorkKind;
  /** 简介（1–2 句） */
  desc?: string;
  year: number;
  /** 已核验的原平台发布日期（ISO 8601）；未知时省略，不能由 year 或视频 ID 猜测。 */
  publishedAt?: string;
  /** 分类：场景 / 材质 / 特效 / 角色 / 工具…（用于筛选） */
  category?: string;
  /** 软件栈（Unreal Engine 5 / Blender / Substance…） */
  tools?: string[];
  /** 分工（如「个人独立完成」「场景 + 灯光」） */
  role?: string;

  /** 图片作品：留空则自动探测 public/works/<key>.<ext>，都没有则用主题渐变封面 */
  image?: string;
  /** 卡片比例，默认：图片 16/9、竖屏视频 9/16、横屏视频 16/9 */
  ratio?: WorkRatio;

  /** 视频作品：B站 / YouTube / 抖音 链接 */
  video?: string;
  platform?: VideoPlatform;
  /** 手动指定封面（优先级最高；本地路径或远端 URL） */
  cover?: string;
  /** 时长徽标（如 '3:24'） */
  duration?: string;
  /** 竖屏视频（9:16） */
  vertical?: boolean;

  /** 详情 / 原站链接 */
  link?: string;
  /** 首页作品区优先展示 */
  featured?: boolean;
}
