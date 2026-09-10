# SPEC · 个人博客开发规范（单一事实来源 / SSOT）

| 项 | 值 |
| --- | --- |
| 文档版本 | **v1.1（已冻结）** |
| 状态 | **设计方向已确认**（2026-09-10：Q1–Q14 全部按推荐；v1.1 人类评审加码「配色/透明更大胆 + 社交区」；tag `spec-v1`） |
| 建立日期 | 2026-09-10 |
| 冻结日期 | 2026-09-10 |
| 工程根目录 | `blog/`（本仓库） |
| 关联输入 | `用dsh搭建个人博客 · 技术设计文档.html`（技术设计）<br>`个人博客技术栈选型调研报告（补充）.html`（选型数据）<br>`dsh建站可行性调研报告（补充）.html`（dsh 可行性/插件） |
| 读者 | **执行者**：dsh Agent；**决策者/验收者**：人类 |
| 协议 | MIT |

---

## 0. 元信息与使用方式

### 0.1 文档地位

本文件是**唯一事实来源（SSOT）**。任何实现细节（组件名、Props、字段名、色值、路由、间距）如与本文件冲突，以本文件为准；本文件未覆盖的内容，先补文档再写代码。

### 0.2 写作纪律（反文档膨胀）

- 只写「能指导执行」的粒度；不写背景论证（论证在三份调研 HTML 里，不在本文件重复）。
- 不写「待定」。任何未决项**必须**进入 §12「待确认清单」，并在表格中给出推荐默认值。
- 长会话中模型会「遗忘」，因此每阶段开工前只读本文件的**相关小节**，而非全文（大任务按 §11.3 分会话）。

### 0.3 术语表

| 术语 | 含义 |
| --- | --- |
| dsh | DeepSeek Harness，AI 开发 Agent，即「开发工具层」，**不在线上运行** |
| 运行时层 | 构建产物（纯静态 HTML/CSS/JS）+ CDN + 第三方服务，面向读者 |
| SDD | Specification-Driven Development，规范驱动开发：先规范 → 再切片 → 后验收 |
| 切片 | 一次 dsh 会话可完成的独立实现单元（1–2 个组件或 1 个页面） |
| token | 设计变量（色值/字号/间距/圆角/动效），单一来源见 `docs/design-tokens.json` |
| 岛屿 | Astro Islands，唯一允许引入客户端 JS 的位置 |
| DoD | Definition of Done，阶段验收门（§11.2） |

### 0.4 变更记录

| 版本 | 日期 | 变更 |
| --- | --- | --- |
| v0.1 | 2026-09-10 | 首版：设计 token、路由、内容 schema、组件契约、验收标准；阶段 1–2 产出物 |
| v1.0 | 2026-09-10 | **冻结**：§12 Q1–Q14 全部按推荐（人类裁决）；tag `spec-v1`；进入阶段 3 |
| v1.1 | 2026-09-10 | **设计加码（人类评审）**：① 配色/透明更大胆——新增第三强调 `--punch`（玫红）、渐变文字、环境光球（`blur(80px)` 缓漂）、玻璃升级（blur 18px + 内高光 + 面板透明度 0.52）、Hero 排印放大至 `clamp(2.8rem,6vw,4.3rem)`、章节数字改描边大号；② 首页新增**社交区**（头像+ID+站点卡片，点击外跳），`SocialGrid` 组件与 `SocialItem` 契约落地 |

---

## 1. 项目概述

### 1.1 一句话定义

用 **dsh** 作为开发主力，从零构建一座以 **Astro 7.3.2** 静态站点为运行时的个人博客：视觉上达到「个人艺术家」级高级感，工程上保持零 JS 默认与可回滚的确定性产物。

### 1.2 两层架构（不可混淆）

```
┌─ Layer 0 · dsh 开发工具层（仅开发期存在，127.0.0.1:3080）────────┐
│  Agent 运行时（DeepSeek 模型 + 工具循环）· 插件/技能 · SDD 工作流  │
└───────────────────────────┬──────────────────────────────────────┘
                            │ 产出源码：Astro 工程 + MDX 内容 + 设计 token
                            ▼  git commit / push
┌─ Layer 1 · 博客运行时层（面向读者，全球 CDN）────────────────────┐
│  静态 HTML/CSS/JS · 交互岛屿（搜索/主题切换/滚动动效）· 第三方服务 │
└──────────────────────────────────────────────────────────────────┘
```

**红线**：dsh 本体不可部署到 Serverless 平台（需常驻进程 + 读写文件）；只有 `dist/` 产物上线。运行时层对 dsh 零依赖。

### 1.3 技术选型（已定，不再讨论）

| 维度 | 选择 | 版本 | 一句话理由 |
| --- | --- | --- | --- |
| 框架 | Astro | **7.3.2** | Rust 编译链提速 15–61%，群岛默认零 JS，Cloudflare 原生集成 |
| 样式 | Tailwind CSS | **4.3.3**（`@tailwindcss/vite` 4.3.3） | CSS-first `@theme` token + 容器查询/`:has()`；原子类利于逐组件生成 |
| 内容 | MDX + Content Layer | `@astrojs/mdx` 8.0.1 | schema 校验 + 类型安全，与 Git 工作流同构 |
| 动画 | View Transitions + GSAP + CSS | `gsap` 3.15.0 | 过渡 / 滚动叙事 / 微交互各司其职 |
| 搜索 | Pagefind | 1.5.2 | 构建期静态索引，零后端，中文 WASM 分词 |
| 评论 | Giscus | GitHub Discussions 驱动 | 免后端，数据与代码同仓 |
| 分析 | Umami（自托管）或 Plausible | — | 轻量、隐私友好、无 Cookie 合规负担 |
| SEO | `@astrojs/sitemap` 3.7.4 + `@astrojs/rss` 4.0.19 + OG + JSON-LD | — | 官方生态开箱 |
| 部署 | Cloudflare Pages | — | 无限带宽 + 与 Astro/Vite 同源生态 |
| 语言 | TypeScript | 6.0.3（`@astrojs/check` peer 约束 ^5\|\|^6；7.x 暂不兼容） | 内容契约与组件 Props 类型安全 |

**备选路线（不实施，仅记录）**：Next.js 16.3 + Vercel。仅在需求演进为「需要用户系统 / API / 实时功能」时切换；两条路线共享同一套设计 token 与组件抽象。

### 1.4 成功标准

| 维度 | 口径 |
| --- | --- |
| 审美 | 非模板化：不得直接套用任一现成主题皮肤；具备可识别的个人艺术家特征（§2） |
| 性能 | Lighthouse 桌面 + 移动四项 ≥ 95；LCP ≤ 1.6s；除交互岛屿外**零 JS** |
| 内容 | 「写文件 → push → 上线」零人工步骤 |
| 工程 | 每阶段 git 提交可回滚；`npm run build` 零错误零警告 |
| 合规 | 键盘可达、`prefers-reduced-motion` 全量降级、无 Cookie 弹窗 |

---

## 2. 设计方向（已确认 · 2026-09-10 冻结）

> 人类已裁决：§12 Q1–Q8 / Q13 / Q14 **全部按推荐**。本节即最终方向，后续修改须走 §0.4 变更记录并重新评审。

### 2.1 视觉 DNA

**玻璃拟态为基底 + 非对称杂志排版 + 艺术家个性化元素。**

页面由「深蓝灰画布 + 低透明度玻璃面板 + 编辑级栅格」构成；个性元素（像素徽章、终端彩蛋、等宽标注、手写感批注）像贴纸一样**克制地**出现在固定位置，不干扰阅读。

### 2.2 设计语言三要素

| 要素 | 落点 | 反例（禁止） |
| --- | --- | --- |
| 反模板 | 首页非对称栅格 + 实验区；侧栏 OS 隐喻窗口卡片 | 居中大标题 + 三栏等宽卡片堆叠的通用博客壳 |
| 亚文化痕迹 | 像素风徽章、终端/命令行彩蛋、等宽字体标注、mascot 小元素 | 满屏霓虹、贴纸覆盖主视觉、动漫立绘当 Hero |
| 工艺感 | 排版密度与留白节奏对齐编辑杂志；动效服务叙事 | 无意义的入场动画、滚动视差堆砌 |

### 2.3 主题模式策略

| 模式 | 地位 | 默认行为 |
| --- | --- | --- |
| 暗色 | **主** | `prefers-color-scheme: dark` 或无偏好时的默认 |
| 亮色 | 备 | 跟随系统；手动切换后以 `localStorage` 记忆 |

- 切换实现：`<html data-theme="dark\|light">` + 内联首屏脚本（防 FOUC，**不允许**主题闪烁）。
- 无 JS 时：靠 `@media (prefers-color-scheme)` 兜底暗色，站点完全可读。

### 2.4 个性符号使用守则（防止审美失控）

1. 单屏最多出现 **2 个**个性符号。
2. 符号色只用 `--amber`（纪念性元素）/ `--cyan`（功能性元素）两色。
3. 符号尺寸不超过所在容器高度的 25%，不得参与主要信息层级。
4. 每个符号必须有 `aria-hidden="true"`（装饰性，不进屏幕阅读器）。

---

## 3. 设计 Token 体系

> 机器可读版本：`docs/design-tokens.json`（**唯一来源**）
> 浏览器落地版本：`src/styles/tokens.css`（由 JSON 逐项镜像，命名 1:1）
> 修改流程：改 JSON → 同步 tokens.css → 提交（两步必须同一次 commit）

### 3.1 色板 · 暗色（主）

| Token | 色值 | 用途 |
| --- | --- | --- |
| `--bg0` | `#0a0f16` | 页面底色（深蓝灰近黑，冷调） |
| `--bg1` | `#0f1720` | 卡片 / 面板 |
| `--bg2` | `#141e2a` | 悬浮层 / 弹层 |
| `--bg3` | `#1a2634` | 强调面板 / 滚动条 |
| `--line` | `rgba(154,174,199,.14)` | 边框 / 分割线（克制低对比） |
| `--line2` | `rgba(154,174,199,.28)` | 强调边框 / hover |
| `--ink` | `#e8edf3` | 主文字 |
| `--ink2` | `#a5b2c1` | 次文字（正文辅助、说明） |
| `--ink3` | `#6f7f92` | 弱文字（标注、时间戳） |
| `--amber` | `#e8b54b` | **主强调**：章节数字、关键数据、CTA、选中态 |
| `--amber2` | `#ffd585` | 主强调高亮（hover、正文强调） |
| `--amber-dim` | `rgba(232,181,75,.14)` | 主强调底纹 |
| `--cyan` | `#5ec8c8` | **辅助强调**：链接、代码、状态、运行时层标识 |
| `--cyan2` | `#8adfdf` | 辅助强调高亮 |
| `--cyan-dim` | `rgba(94,200,200,.10)` | 辅助强调底纹 |
| `--punch` | `#ff4d8f` | **第三强调（v1.1 加码）**：渐变端点、环境光球、社交 hover、纪念性高亮 |
| `--punch2` | `#ff8ab5` | 第三强调高亮 |
| `--punch-dim` | `rgba(255,77,143,.14)` | 第三强调底纹 |
| `--grad-accent` | `linear-gradient(115deg, amber → punch → punch2)` | 渐变文字（Hero 强调词、品牌字、kicker 短线） |
| `--danger` | `#e08a6a` | 警示 / 风险等级（少量） |

**用色原则（v1.1 加码）**：琥珀金给「值得被记住」的元素，青色给功能性元素，玫红 `--punch` 只用于渐变端点、环境光球与纪念性高亮；三色面积合计 **≤ 画面 12%**（v1.0 为 8%），其余交给文字层级与留白。

### 3.2 色板 · 亮色（备，建议值待确认）

| Token | 建议值 | 说明 |
| --- | --- | --- |
| `--bg0` | `#f6f2ea` | 暖纸底，延续编辑杂志气质（非纯白） |
| `--bg1` | `#fffdf8` | 卡片 |
| `--bg2` | `#f1ece1` | 悬浮层 |
| `--bg3` | `#e9e2d4` | 强调面板 |
| `--line` | `rgba(33,29,21,.12)` | 边框 |
| `--line2` | `rgba(33,29,21,.26)` | 强调边框 |
| `--ink / --ink2 / --ink3` | `#1c1a16` / `#4c463a` / `#8b8371` | 三层文字 |
| `--amber` | `#b1791a` | 亮底加深以保证对比（≥ 4.5:1） |
| `--cyan` | `#0f6f6f` | 同上 |
| `--punch` | `#d61f6b` | 第三强调（亮色加深版） |
| `--danger` | `#b4451f` | 警示 |

### 3.3 字体与排印

字体栈（**阶段 2 不加载任何远程字体**，仅系统栈；自托管子集化见 §9.4）：

```css
--font-display: "Noto Serif SC","Source Han Serif SC","Songti SC",STSong,"SimSun",serif;
--font-sans:    "Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,-apple-system,sans-serif;
--font-mono:    "JetBrains Mono","SFMono-Regular",Consolas,"Noto Sans Mono CJK SC",monospace;
```

| 角色 | 字体 | 规格 |
| --- | --- | --- |
| 展示 / H1 | display 900 | `clamp(2.8rem, 6vw, 4.3rem)` · lh 1.1 · ls .01em · `text-wrap: balance` · 强调词用 `--grad-accent` 渐变 + punch 光晕 |
| 章节标题 / H2 | display 700 | `clamp(1.45rem, 2.6vw, 1.95rem)` · lh 1.3 |
| H3 | sans 700 | 1.12rem · 前置菱形标记 |
| 正文 | sans 400/500 | 15.5px（移动 14.5px）· lh 1.85 · ls .01em · **行长 ≤ 40 全角字** |
| 辅助 / 标注 | sans 300 | 11.5–13px · ls .05–.14em |
| 代码 / 数据 | mono 400/500/700 | 12.3–12.5px · lh 1.7 |

中文排版铁律：正文行高 ≥ 1.7；字重 ≥ 400；标题用衬线建立杂志感，正文用无衬线保证长文可读；数字与英文统一走等宽形成「数据感」。

### 3.4 间距 / 圆角 / 边框 / 阴影 / 玻璃

| 组 | Token 与值 |
| --- | --- |
| 间距 | `space-1..12` = 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 54 / 64 / 80 px |
| 圆角 | `radius-sm` 8 · `radius-md` 12 · `radius-lg` 16 · `radius-pill` 999 |
| 边框 | `1px solid var(--line)`；强调用 `var(--line2)` |
| 阴影 | `shadow-card`: `0 22px 60px -26px rgba(0,0,0,.8)`（暗）/ `0 16px 40px -22px rgba(33,29,21,.4)`（亮） |
| 玻璃 | `glass-panel`（暗 `rgba(15,23,32,.52)` / 亮 `rgba(255,253,248,.58)`）+ `backdrop-filter: blur(18px) saturate(1.4)` + 内高光 `inset 0 1px 0 rgba(255,255,255,.1)` |
| 环境光球 | `body::before/::after` 固定光球（cyan 右上 / punch 左下，`blur(80px)`，26–32s 缓漂）——**为玻璃提供可模糊的彩色底**，透明关系才「看得见」 |

**玻璃性能约束**（对应设计文档风险项）：模糊层级 ≤ 2 层；只作用于小面积面板（≤ 45% 视口）；模糊元素加 `transform: translateZ(0)`；`max-width: 860px` 以下移动端降级为实色 `--bg1`；光球遵循 `prefers-reduced-motion`（动画归零，静态显示）。

### 3.5 动效 Token

| Token | 值 | 用途 |
| --- | --- | --- |
| `dur-instant` | 90ms | 按压反馈 |
| `dur-fast` | 160ms | hover / 边框 / 颜色 |
| `dur-base` | 220ms | 抬升、面板开合 |
| `dur-slow` | 420ms | 区块显现 |
| `dur-page` | 550ms | 页面过渡 |
| `ease-standard` | `cubic-bezier(.2,.8,.2,1)` | 通用 |
| `ease-entrance` | `cubic-bezier(.16,1,.3,1)` | 入场 |
| `ease-exit` | `cubic-bezier(.4,0,1,1)` | 退场 |
| `reveal-y` | 14px | 滚动显现位移 |
| `lift-hover` | -2px | hover 抬升 |

### 3.6 断点与栅格

| 断点 | 布局变化 |
| --- | --- |
| `> 1060px` | 双栏：左固定侧栏 `236px` + 主区；主内容 `max-width: 920px`；文章正文窄栏 680px + 右侧悬浮 TOC |
| `≤ 1060px` | 侧栏收起 → 顶部胶囊导航（横向滚动，含滚动高亮） |
| `≤ 860px` | KPI / 组件网格降为 2 列或 1 列；玻璃降级为实色 |
| `≤ 520px` | 正文 14.5px；标题缩小；单列 |

容器：页面 `wrap` max-width `1280px`，左右 padding 28px（移动 18px）。

---

## 4. 信息架构与路由

### 4.1 路由表

| 路径 | 页面 | 数据源 | 渲染 | 阶段 |
| --- | --- | --- | --- | --- |
| `/` | 首页（宣言 + 精选 + 实验区） | `posts` 精选/置顶/最新 | SSG | 3 |
| `/posts/` | 文章列表（每页 10） | `posts` | SSG | 5 |
| `/posts/page/[page]/` | 分页 | `posts` | SSG | 5 |
| `/posts/[slug]/` | 文章详情 | `posts` + headings | SSG + 岛屿 | 5 |
| `/categories/` | 分类索引 | 聚合 | SSG | 5 |
| `/categories/[category]/` | 分类归档 | 过滤 | SSG | 5 |
| `/tags/` | 标签云（按文章数加权） | 聚合 | SSG | 5 |
| `/tags/[tag]/` | 标签归档 | 过滤 | SSG | 5 |
| `/archive/` | 时间归档（年 → 月 → 篇） | 分组 | SSG | 5 |
| `/about/` | 关于（OS 隐喻窗口卡片） | `pages` 集合单页 | SSG | 5 |
| `/404` | 未找到（含搜索入口与彩蛋） | — | SSG | 3 |
| `/rss.xml` | RSS 订阅 | `posts` | 端点 | 6 |
| `/sitemap-index.xml` | 站点地图 | 全站 | 集成 | 2 |
| `/robots.txt` | 爬虫规则 | — | 静态 | 6 |

### 4.2 导航结构

```
桌面（左栏 sticky）：品牌 → 首页 / 文章 / 分类 / 标签 / 归档 / 关于 → 搜索入口(Ctrl+K) / 主题切换 / RSS
移动（顶部胶囊）：品牌 + 上述条目的横向滚动胶囊；滚动时高亮当前分区
页脚：RSS 入口 · 版权 · 「一切皆插件」签名 · 备案（可选）
```

### 4.3 URL 与命名规则

- 全站 **trailing slash 统一带斜杠**（`trailingSlash: 'always'`），canonical 与 sitemap 一致。
- slug：小写英文 / 数字 / 连字符；中文标题的 slug 由 frontmatter 显式指定（禁止自动转拼音）。
- 分类与标签：`encodeURIComponent` 后的中文可读形式；分类**单选**，标签**多选**。
- 每篇文章一个稳定 URL，一旦发布**永不修改**（改名走 `redirects`）。

### 4.4 生成端点字段

- **RSS**：`title` / `link` / `description` / `pubDate` / `category` / `author`（`author` 来自 `SITE.author`，`description` 缺省时取正文前 160 字）。
- **JSON-LD**（文章页）：`@type: BlogPosting`，字段 `headline` / `datePublished` / `dateModified` / `author` / `image` / `keywords` / `inLanguage`。
- **OG / Twitter Card**：`og:title` / `og:description` / `og:type` / `og:image`（缺省用动态生成的站点 OG 图）/ `twitter:card: summary_large_image`。

---

## 5. 内容模型

### 5.1 内容集合定义（`src/content.config.ts`）

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80),
      description: z.string().min(10).max(200),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.string().default('随笔'),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      pinned: z.boolean().default(false),
      lang: z.enum(['zh-CN', 'en']).default('zh-CN'),
      minutes: z.number().int().positive().optional(), // 缺省时按字数估算
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), description: z.string().optional() }),
});

export const collections = { posts, pages };
```

### 5.2 字段说明

| 字段 | 类型 | 必填 | 默认 | 说明 |
| --- | --- | --- | --- | --- |
| `title` | string | ✔ | — | ≤ 80 字；用于 H1、OG 标题、RSS |
| `description` | string | ✔ | — | 10–200 字；用于摘要、OG 描述、列表页 |
| `pubDate` | date | ✔ | — | 首次发布；排序与归档依据 |
| `updatedDate` | date | ✘ | — | 有则页面显示「更新于」 |
| `category` | string | ✘ | `随笔` | 单选；自动生成分类页 |
| `tags` | string[] | ✘ | `[]` | 多选；加权生成标签云 |
| `cover` | image | ✘ | — | 相对路径，经 `astro:assets` 优化为 AVIF/WebP |
| `draft` | boolean | ✘ | `false` | `true` 时生产构建排除 |
| `featured` | boolean | ✘ | `false` | 首页精选位 |
| `pinned` | boolean | ✘ | `false` | 首页/列表置顶（优先级高于 `featured`） |
| `lang` | enum | ✘ | `zh-CN` | 输出 `inLanguage` / `hreflang` |
| `minutes` | number | ✘ | 自动 | 阅读时长；缺省按「中文字数 / 400」估算 |

### 5.3 frontmatter 示例

```mdx
---
title: 用 dsh 搭一座博客：从规范开始
description: 记录以 DeepSeek Harness 为开发主力、Astro 为运行时的建站过程与取舍。
pubDate: 2026-09-10
category: 工程
tags: [Astro, dsh, SDD]
featured: true
lang: zh-CN
---

正文……
```

### 5.4 MDX 能力与限制

| 允许 | 禁止 |
| --- | --- |
| GFM 表格 / 任务列表 / 脚注 | 在内容里写内联 `<script>` |
| 导入 `src/components/` 下的展示型组件 | 引入新的 npm 依赖（依赖属工程，不属内容） |
| 代码块（Shiki 高亮，双主题） | 大段自定义 HTML 布局（布局归组件） |

### 5.5 图片资源规范

- 存放：`src/assets/`（需优化）/ `public/`（OG 图、favicon 等不需优化资源）。
- 正文图片一律走 `<Image>` / `<Picture>`：显式宽高（CLS = 0）、`loading="lazy"`、`decoding="async"`。
- 单图 ≤ 300KB；封面统一 16:9。

---

## 6. 组件清单与接口契约

### 6.1 组件树

```
BaseLayout
├─ SeoHead（meta / OG / JSON-LD）
├─ Nav ─────────────── 桌面左栏（sticky）
├─ MobileBar ───────── 移动顶栏胶囊
├─ <slot/>  ← 页面内容
└─ Footer

页面
├─ index          → Hero · PostList(asymmetric) · LabSection · TagCloud
├─ posts/[...]    → PostLayout → PostHeader · TOC · Prose · Giscus · PostNav
├─ posts/page/[n] → PostList(list) · Pagination
├─ categories/..  → CategoryNav · PostList(list)
├─ tags/..        → TagCloud · PostList(list)
├─ archive/       → Timeline
└─ about/         → GlassPanel · Prose
```

### 6.2 组件清单（含所属阶段）

| 组件 | 阶段 | 关键点 |
| --- | --- | --- |
| `BaseLayout` | 3 | 主题初始化内联脚本、字体栈、全局样式装配 |
| `SeoHead` | 6 | canonical / OG / Twitter / JSON-LD |
| `Nav` / `MobileBar` | 3 | sticky 侧栏 / 胶囊；滚动高亮（IntersectionObserver） |
| `Hero` | 3 | 大号衬线宣言 + 终端彩蛋 + KPI 条 |
| `TerminalCard` | 3 | 签名元素：命令行彩蛋（装饰性） |
| `Kpi` | 3 | 关键数据条 |
| `PostCard` | 3 | 三态：`feature` / `standard` / `compact` |
| `PostList` | 3 | 非对称栅格 / 列表两态 |
| `SectionHeading` | 3 | 章节序号（描边 → 填充）+ 中英标题 |
| `GlassPanel` | 4 | 玻璃拟态容器（受限使用） |
| `PixelBadge` | 4 | ACG 点缀符号（装饰性） |
| `LabSection` | 4 | 蓝图网格背景实验区 |
| `TagPill` / `TagCloud` | 5 | 按文章数加权字号 |
| `TOC` | 5 | 岛屿：`client:idle`，滚动高亮 |
| `Prose` | 4 | Markdown 容器排版（含代码块样式） |
| `CopyButton` | 4 | 岛屿：`client:visible`，代码块复制 |
| `PostMeta` | 5 | 日期 / 更新日 / 阅读时长 / 分类 / 标签 |
| `Pagination` | 5 | 上一页 / 页码 / 下一页 |
| `Timeline` | 5 | 归档时间线（年 → 月） |
| `ThemeToggle` | 4 | 岛屿：`client:load`（小体积，首屏可见） |
| `SearchModal` | 6 | 岛屿：`client:idle`，Pagefind UI，Ctrl/Cmd+K |
| `Giscus` | 6 | 岛屿：`client:visible`，滚动到评论区才加载 |
| `Analytics` | 6 | Umami 脚本（`defer`，非阻塞） |
| `Footer` | 3 | RSS 入口 + 版权 + 签名 |
| `SocialGrid` | 3（v1.1 追加） | 社交链接卡片：头像 + ID + 站点，点击外跳 |

### 6.3 Props 契约（结构组件）

> 所有组件：Props 用 TS interface 显式声明；不接收未在契约内的字段；不得在组件内直接读全局数据（数据由页面注入）。

| 组件 | Props |
| --- | --- |
| `BaseLayout` | `{ title: string; description?: string; ogType?: 'website' \| 'article'; cover?: string; noindex?: boolean }` |
| `SeoHead` | `{ title: string; description: string; canonical: string; ogType: 'website' \| 'article'; image?: string; jsonLd?: Record<string, unknown> }` |
| `Nav` | `{ items: NavItem[]; activeKey?: string }` |
| `MobileBar` | `{ items: NavItem[]; activeKey?: string }` |
| `Hero` | `{ kicker: string; title: string; titleAccent?: string; lead: string; metrics: KpiItem[]; terminal: TerminalLine[] }` |
| `TerminalCard` | `{ title: string; lines: TerminalLine[] }` |
| `Kpi` | `{ items: KpiItem[] }` |
| `PostCard` | `{ post: PostSummary; variant?: 'feature' \| 'standard' \| 'compact' }` |
| `PostList` | `{ posts: PostSummary[]; layout?: 'asymmetric' \| 'list' }` |
| `SectionHeading` | `{ index?: string; title: string; en?: string; lead?: string }` |
| `GlassPanel` | `{ as?: keyof HTMLElementTagNameMap; tone?: 'default' \| 'amber' \| 'cyan'; blur?: 1 \| 2 }` |
| `PixelBadge` | `{ text: string; tone?: 'amber' \| 'cyan' }` |
| `LabSection` | `{ title: string; caption?: string }`（内容走 slot） |
| `TagCloud` | `{ tags: TagWeight[]; max?: number }` |
| `TOC` | `{ headings: TocHeading[]; minDepth?: 2; maxDepth?: 3 }` |
| `PostMeta` | `{ post: PostSummary }` |
| `Pagination` | `{ current: number; total: number; basePath: string }` |
| `Timeline` | `{ groups: ArchiveGroup[] }` |
| `ThemeToggle` | `{ defaultMode?: 'system' \| 'dark' \| 'light' }` |
| `SearchModal` | `{ placeholder?: string; hotkey?: string }` |
| `Giscus` | `{ repo: string; repoId: string; category: string; categoryId: string; mapping?: 'pathname' \| 'title'; reactions?: string; inputPosition?: 'top' \| 'bottom' }` |
| `Footer` | `{ since: number; icp?: string }` |
| `SocialGrid` | `{ items: SocialItem[] }` |

### 6.4 数据契约（`src/types/content.ts`）

```ts
export interface PostSummary {
  slug: string;
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  category: string;
  tags: string[];
  cover?: ImageMetadata;
  minutes: number;
  featured: boolean;
  pinned: boolean;
  lang: 'zh-CN' | 'en';
}

export interface NavItem { key: string; label: string; href: string }
export interface KpiItem { value: string; label: string }
export interface TerminalLine { text: string; tone?: 'cmd' | 'ok' | 'accent' }
export interface TocHeading { depth: number; slug: string; text: string }
export interface TagWeight { name: string; count: number; weight: 1 | 2 | 3 | 4 | 5 }
export interface ArchiveGroup { year: number; months: { month: number; posts: PostSummary[] }[] }
export interface SocialItem {
  id: string;            // 展示 ID（如 @handle）
  site: string;          // 平台 / 网站名
  url: string;           // 点击跳转地址
  avatarUrl?: string;    // 头像图片（可选；缺省用首字渐变头像）
  avatarGradient?: string;
  note?: string;         // 悬停提示
}
```

**派生函数契约**（`src/lib/posts.ts`，纯函数、无副作用、可单测）：

| 函数 | 签名 | 语义 |
| --- | --- | --- |
| `getPostSummaries` | `() => Promise<PostSummary[]>` | 排除 `draft`，按 `pubDate` 倒序 |
| `getFeatured` | `(n?: number) => Promise<PostSummary[]>` | `pinned` 优先，其次 `featured`，再按时间 |
| `getByCategory` / `getByTag` | `(key: string) => Promise<PostSummary[]>` | 过滤 + 排序 |
| `groupByYearMonth` | `(posts: PostSummary[]) => ArchiveGroup[]` | 归档分组 |
| `weightTags` | `(posts: PostSummary[]) => TagWeight[]` | 按 `count` 映射 1–5 权重 |
| `estimateMinutes` | `(body: string) => number` | 中文字数 / 400，向上取整，最小 1 |

### 6.5 岛屿策略（性能红线）

| 岛屿 | 指令 | 理由 |
| --- | --- | --- |
| `ThemeToggle` | `client:load` | 首屏可见，体积极小（< 1KB） |
| `TOC` | `client:idle` | 不阻塞首屏，滚动时高亮 |
| `CopyButton` | `client:visible` | 仅文章页，进入视口才加载 |
| `SearchModal` | `client:idle` | Ctrl+K 唤起，按需拉取 Pagefind |
| `Giscus` | `client:visible` | 第三方 iframe 延后加载 |
| 其余全部组件 | **无 JS** | 静态渲染 |

---

## 7. 页面规格

### 7.1 首页（借鉴 Astro Theme Pure 非对称 + rauno.me 实验区）

| 区块 | 内容 | 栅格 |
| --- | --- | --- |
| Hero | kicker + 大号衬线宣言（含琥珀金强调词）+ 一句 lead + 元信息条 + 终端彩蛋 | 单列，max 920 |
| KPI 条 | 5 格关键数据（等宽数字 + 说明） | 5 列 → 2 列（≤860）→ 2 列（≤520） |
| 精选文章 | 1 个 `feature` 大卡 + 2–4 个 `standard` 不等宽卡 | 非对称：`1.4fr / 1fr / 1fr`，feature 跨 2 行 |
| 实验区 Lab | 蓝图网格背景；放小工具 / 像素徽章 / 终端彩蛋 | 单列，含 `caption` 说明 |
| 最新文章 | `compact` 列表 + 「全部文章 →」 | 单列 |
| 社交区（v1.1 追加） | 多个社交卡片：渐变/图片头像 + `@ID` + 站点名，整卡点击 `_blank` 外跳（`rel="noopener noreferrer"`） | `auto-fill minmax(190px,1fr)` |
| 标签云 | 加权标签 | 流式换行 |

### 7.2 文章页（借鉴 Astro Cactus 排印 + maximeheckel 代码视觉化）

```
顶部元信息（日期 · 更新于 · 阅读时长 · 分类 · 标签）
H1（衬线，balance）
摘要（可选，ink2）
──────────── 内容区 ────────────
左：正文窄栏 680px（Prose）   右：悬浮 TOC（sticky，滚动高亮）
代码块：深色卡片 + 行号 + 高亮 + 复制按钮 + 横向滚动
──────────── 内容区结束 ────────
上一页 / 下一页导航
Giscus 评论（client:visible）
```

### 7.3 列表 / 归档 / 标签 / 分类

- 列表页：`list` 布局（左缩略图右信息），每页 10 篇 + 分页。
- 归档页：时间线（年 → 月 → 篇），年份为锚点。
- 标签页：标签云（权重 1–5 映射字号 `12 → 20px`），点击进入标签归档。
- 分类页：分类索引（含计数）+ 分类归档（复用列表布局）。
- 空态：必须有文案与返回入口，不得出现空白页。

### 7.4 关于 / 404

- 关于：OS 隐喻窗口卡片（标题栏三点）+ 头像 + 简介 + 联系方式 + 站点技术栈签名。
- 404：一句亚文化台词 + 搜索入口 + 返回首页；彩蛋不超过一个。

### 7.5 响应式与无障碍规则

- 任何宽度下**不得出现横向滚动条**（代码块内部滚动除外）。
- 点击目标 ≥ 44×44px（移动端胶囊 ≥ 32px 高 + 足够间距）。
- 焦点可见：`:focus-visible` 轮廓用 `--amber`，禁止 `outline: none` 裸用。
- 语义结构：每页唯一 `<h1>`；标题层级不跳级；`<nav>` / `<main>` / `<article>` 正确使用。
- 颜色对比：正文 ≥ 4.5:1，大字 ≥ 3:1（亮/暗两套主题都要过）。

---

## 8. 交互与动效规范

### 8.1 三层职责（不得越界）

| 层 | 技术 | 负责 |
| --- | --- | --- |
| 页面过渡 | View Transitions API | 列表→文章、分类切换的 fade + 8px slide |
| 滚动叙事 | GSAP ScrollTrigger（按需加载） | 阅读进度条、Hero 首屏视差、章节数字描边填充、代码块逐行显现 |
| 微交互 | 纯 CSS | hover 抬升 2px、边框变亮、按压回弹、链接下划线 |

### 8.2 View Transitions

- 渐进增强：检测 `document.startViewTransition`，不支持时**直接普通导航**，内容不依赖过渡渲染。
- 默认全站启用淡入淡出 + 8px 位移；同页锚点跳转不触发过渡。
- 过渡期间禁止布局跳动（图片必须有宽高）。

### 8.3 GSAP 约束

- 体积 ~60KB：**只能按需加载**，且只在需要的页面引入；不得进主包。
- 动画不得阻塞 LCP：首屏关键内容先渲染，动画只做「已渲染元素的显现」。
- 滚动驱动动画必须用 `ScrollTrigger` 的 `once` 语义（显现类），不做持续绑定滚动事件。

### 8.4 微交互规范

| 交互 | 规格 |
| --- | --- |
| hover | `translateY(-2px)` + 边框 `--line → --line2`，≤ 200ms |
| 按压 | `scale(.98)`，90ms |
| 链接 | 下划线由 25% → 100% 透明度，160ms |
| 面板开合 | 220ms，`ease-standard` |

### 8.5 无障碍与降级

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
```

- `prefers-reduced-motion: reduce` 下：GSAP 全部跳过，滚动显现元素直接可见，页面过渡退化为瞬时。
- 键盘：`Ctrl/Cmd+K` 搜索、`Esc` 关闭弹层、`Tab` 顺序与视觉顺序一致、弹层需焦点陷阱。

---

## 9. 第三方集成契约

### 9.1 Pagefind 搜索

- 构建钩子：`astro build` 后执行 `pagefind --site dist`（`package.json` 的 `build` 脚本串联）。
- UI：`@pagefind/default-ui` 的 `PagefindUI`，包在 `SearchModal` 岛屿内；弹层挂载时才 `import()`。
- 索引：仅索引正文与标题；`data-pagefind-ignore` 标记导航/页脚/评论区。
- 中文：`pagefind` 自带 WASM 分词，需在构建后验证中文命中（DoD 项）。

### 9.2 Giscus 评论（鉴权说明）

| 项 | 值 |
| --- | --- |
| 前置条件 | 仓库 **public** + 开启 **Discussions** + 安装 **giscus GitHub App** |
| 配置来源 | `src/config/site.ts` 中的 `giscus: { repo, repoId, category, categoryId }`；**ID 非密钥**，可入库 |
| 映射 | `mapping="pathname"`（文章 URL 即 discussion 标题） |
| 鉴权 | 读者用 **GitHub 账号**登录后评论；站点不需要任何 token/secret，浏览器端不携带凭据 |
| 数据归属 | 评论存于仓库 Discussions，可导出、可迁移 |
| 加载 | `client:visible`，滚动到评论区才请求（避免阻塞首屏与隐私前置） |
| 主题 | 通过 `postMessage` 跟随站点 `data-theme` 切换（暗 `dark_dimmed` / 亮 `light`） |
| 待办 | 阶段 6 需人类提供仓库地址并完成 GitHub App 安装 |

### 9.3 Umami 分析

- 脚本：`<script defer data-website-id="..." src="https://<umami-host>/script.js">`。
- 隐私：无 Cookie、不采集个人数据 → **不需要 Cookie 弹窗**。
- 加载：`defer`，且仅在 `import.meta.env.PROD` 注入，开发环境不上报。

### 9.4 字体加载策略（阶段 6 决定）

| 方案 | 取舍 |
| --- | --- |
| **A · 系统栈（当前默认）** | 零请求、零 FOUT；代价是跨平台观感不一致 |
| B · 自托管子集化 | 中文按 `unicode-range` 分片（Fontmin / 手工子集），`font-display: swap`；可控且无第三方请求，代价是构建复杂度 |
| C · 第三方 CDN | 上手最快，但引入阻塞与隐私依赖，**不推荐** |

**阶段 2 采用 A**；阶段 6 若追求排版一致性，切 B（Never C）。

---

## 10. 工程规范

### 10.1 目录结构（◆ = 阶段 1–2 已落地，其余标注所属阶段）

```
blog/
├─ docs/
│  ├─ SPEC.md              ← 本文件（SSOT）                          ◆
│  └─ design-tokens.json   ← token 唯一来源                          ◆
├─ public/                 ← 静态资源（favicon / og / robots）        ◆
├─ src/
│  ├─ assets/              ← 需优化的图片（构建期处理）               阶段 5
│  ├─ components/          ← .astro 组件（按 §6.2 命名）              阶段 3
│  ├─ config/site.ts       ← 站点元信息（标题/作者/导航/Giscus/分析）  ◆
│  ├─ content/
│  │  ├─ posts/            ← *.mdx 文章                               ◆
│  │  └─ pages/            ← 单页内容（about）                        ◆
│  ├─ content.config.ts    ← 内容集合 schema（§5.1）                  ◆
│  ├─ layouts/             ← BaseLayout（PostLayout 阶段 5）          ◆
│  ├─ lib/                 ← 纯函数（§6.4 派生逻辑）                  ◆
│  ├─ pages/               ← 路由（§4.1；当前仅 / · /posts/[slug] · /404） ◆
│  ├─ styles/
│  │  ├─ tokens.css        ← design token → CSS 变量                  ◆
│  │  └─ global.css        ← 基础样式 + Tailwind 入口 + Prose 基线     ◆
│  └─ types/content.ts     ← 数据契约（§6.4）                         ◆
├─ astro.config.mjs                                                  ◆
├─ package.json                                                      ◆
├─ tsconfig.json                                                     ◆
└─ .github/workflows/deploy.yml   ← CI 构建校验（部署由 Pages 集成）   ◆
```

### 10.2 命名与代码风格

| 项 | 规则 |
| --- | --- |
| 组件文件 | `PascalCase.astro`（`PostCard.astro`） |
| 工具/数据文件 | `camelCase.ts`（`posts.ts`） |
| CSS 类 | Tailwind 原子类优先；语义类用 `kebab-case` |
| CSS 变量 | `--kebab-case`，与 `design-tokens.json` 键 1:1 |
| 内容文件 | `YYYY-MM-DD-slug.mdx` 或 `slug.mdx`（保持 slug 稳定） |
| 缩进/分号 | 2 空格；Prettier 默认（阶段 4 接入） |
| 类型 | 禁止 `any`；组件 Props 必须显式 interface |

### 10.3 Git 工作流

- 分支：`main` 保持可构建；功能走 `feat/<切片名>`，合入用 squash。
- 提交粒度＝**切片**（§11.3），信息格式：

```
<type>(<scope>): <subject>

type: feat | fix | style | refactor | docs | chore | perf | test
scope: tokens | layout | home | post | list | motion | content | seo | deploy
```

- 里程碑 tag：`spec-v1`（规范冻结）→ `phase-2` … `phase-7` → `v1.0.0`（上线）。
- **保底纪律**：每次切片前先 commit 当前可运行状态；出问题可回滚（必要时用 dsh 的 rewind 类插件）。

### 10.4 CI/CD（Cloudflare Pages）

| 项 | 值 |
| --- | --- |
| 构建命令 | `npm run build` —— **目标态**：`astro build` + `pagefind --site dist`；pagefind 串联自阶段 5 生效，阶段 2 骨架仅执行 `astro build` |
| 输出目录 | `dist` |
| Node 版本 | 22+（生产建议 24 LTS；本机 26.4.0） |
| 触发 | `main` 推送 → 生产；PR → 预览部署 |
| 环境变量 | `PUBLIC_SITE_URL`、`PUBLIC_UMAMI_ID`（`PUBLIC_` 前缀才会进客户端） |
| 回滚 | Cloudflare Pages 的 deployment 回滚 + Git revert 双保险 |

### 10.5 本机环境事实（实测，2026-09-10）

| 项 | 值 / 结论 |
| --- | --- |
| Node | `v26.4.0` |
| npm 版本 | 11.17.0（脚本 `npm.ps1` 被执行策略拦截） |
| **调用方式** | 必须用 **`npm.cmd`**，不能直接写 `npm`（PowerShell `Set-ExecutionPolicy` 未放开） |
| npm 缓存 | 会话早期沙箱限制下须重定向：`$env:npm_config_cache="D:\DSH\mission3web\.npm-cache"`；全权限模式下可省略，保留则更快 |
| 工作区 | 工程根 `D:\DSH\mission3web\blog`；dsh 文件权限需 ≥ Workspace Write |
| 依赖版本 | astro 7.3.2 / @astrojs/mdx 8.0.1 / @astrojs/rss 4.0.19 / @astrojs/sitemap 3.7.4 / tailwindcss 4.3.3 / @tailwindcss/vite 4.3.3 / typescript 6.0.3 / gsap 3.15.0 / pagefind 1.5.2（TS 用 6.0.3 因 @astrojs/check peer 约束） |

### 10.6 性能预算（阶段 6 用 Lighthouse 断言）

| 指标 | 预算 |
| --- | --- |
| 首页 JS（gzip） | ≤ 20KB（含主题切换，不含搜索按需包） |
| 文章页 JS（gzip） | ≤ 45KB（含 TOC + 复制 + Giscus 壳） |
| 首屏 CSS | ≤ 30KB |
| 单页图片总量 | ≤ 600KB |
| LCP | ≤ 1.6s（桌面）/ ≤ 2.5s（移动 4G） |
| CLS | ≤ 0.02 |
| Lighthouse | 四项 ≥ 95 |

---

## 11. 阶段计划与验收（SDD）

### 11.1 七阶段

| 阶段 | 名称 | 产出 | 预估 |
| --- | --- | --- | --- |
| 1 | **规范文档** | 本文件 + `design-tokens.json` | 0.5–1 人天 ✅ 已完成 |
| 2 | **项目初始化** | 可 `dev` / `build` 的 Astro 骨架 + Git + CI | 0.5 人天 ✅ 已完成 |
| 3 | 核心组件 | Layout / Nav / Hero / PostCard / PostList / SectionHeading / Footer + 首页 | 1–2 人天 |
| 4 | 样式与动效 | 玻璃拟态面板 / View Transitions / GSAP 滚动叙事 / 微交互统一 | 1–2 人天 |
| 5 | 内容系统 | 内容集合全量页面（列表/详情/分类/标签/归档/关于）+ TOC + Pagefind | 1 人天 |
| 6 | 增强功能 | Giscus / Umami / RSS / sitemap / OG / JSON-LD / 字体子集化决策 | 1 人天 |
| 7 | 部署验收 | Cloudflare Pages 上线 + Lighthouse + E2E 断言 + 回滚演练 | 0.5–1 人天 |

总量 ≈ 6–9 人天（70–140 轮 dsh 对话）；视觉迭代占 50% 以上。

### 11.2 各阶段 DoD

| 阶段 | 验收门（全部满足才可进入下一阶段） |
| --- | --- |
| 1 | 每处「怎么做」都能在本文件找到答案；无未决项（全部进 §12）；tag `spec-v1` |
| 2 | `npm run build` 零错误；`npm run dev` 访问 `127.0.0.1:4321` 返回 200；内容集合 schema 校验通过；Git 首次提交完成 |
| 3 | 桌面/移动无溢出无横滚；组件全部走 token（无硬编码色值）；每组件一次提交；截图评审通过 |
| 4 | `prefers-reduced-motion` 下无动画；页面切换无闪烁无布局跳动；滚动动画不阻塞 LCP（本地 Lighthouse 复测） |
| 5 | 新文章「写文件 → push → 上线」零人工；Pagefind 中文搜索命中准确；分类/标签/归档计数与文章数一致 |
| 6 | RSS 可被阅读器订阅；sitemap 覆盖全部页面；OG 卡片正确展开；评论可发可回；分析仅生产环境上报 |
| 7 | Lighthouse 四项 ≥ 95；自定义域 HTTPS 生效；回滚演练通过；验收报告归档 |

### 11.3 切片顺序（TASK 摘要，阶段 3 起逐片执行）

| 切片 | 内容 | 依赖 |
| --- | --- | --- |
| P3-1 | `BaseLayout` + `SeoHead`(最小) + 全局样式装配 | 阶段 2 |
| P3-2 | `Nav` + `MobileBar`（含滚动高亮，先用 CSS+少量 JS） | P3-1 |
| P3-3 | `SectionHeading` + `Kpi` + `TerminalCard` | P3-1 |
| P3-4 | `Hero` + 首页静态稿（假数据） | P3-3 |
| P3-5 | `PostCard`（三态）+ `PostList`（非对称/列表） | P3-1 |
| P3-6 | 首页接真实内容集合数据 | P3-4、P3-5 |
| P4-1 | `GlassPanel` + 玻璃性能降级 | P3-* |
| P4-2 | View Transitions 全站接入 | P4-1 |
| P4-3 | GSAP 滚动叙事（进度条 / Hero / 章节数字） | P4-2 |
| P4-4 | 微交互统一 + `prefers-reduced-motion` 全量校验 | P4-3 |
| P5-* | 内容页面逐个切片（列表→详情→分类→标签→归档→关于） | P4-* |
| P6-* | 集成类切片（RSS→SEO→搜索→评论→分析→字体） | P5-* |
| P7-* | 部署、Lighthouse、E2E、回滚演练 | P6-* |

---

## 12. 待确认事项（已裁决 · 2026-09-10）

> ✅ **裁决结果：Q1–Q14 全部按推荐默认**（人类，2026-09-10）。方向类（Q1–Q8 / Q13 / Q14）已冻结；
> Q9–Q12 属「待人类提供数据/操作」，**不阻塞阶段 3 开发**（先用占位符，阶段 6 前补齐即可）。
> 本表保留为历史记录。

| # | 待确认项 | 推荐默认 | 备选 | 影响面 |
| --- | --- | --- | --- | --- |
| Q1 | **整体视觉基调** | 玻璃拟态 + 非对称杂志排版 + 艺术家元素（暗色优先） | ① 亮色纸感为主（调研报告 2 的 paper/ink 风）② 新粗野主义 | §2、§3 全部 token、所有组件 |
| Q2 | **主色方案** | 深蓝灰底 `#0a0f16` + 琥珀金 `#e8b54b`（主）+ 青色 `#5ec8c8`（辅） | ① 换成暖橙/棕 ② 换成紫青赛博 | §3.1、按钮/链接/强调态 |
| Q3 | **亮色模式** | 保留，暖纸底 `#f6f2ea`（建议值见 §3.2） | ① 只做暗色（砍掉一半适配工作） ② 亮色用冷白 | §3.2、§2.3、主题切换组件 |
| Q4 | **默认主题行为** | 跟随系统；无偏好时暗色 | ① 默认恒定暗色 ② 默认恒定亮色 | §2.3 首屏脚本 |
| Q5 | **首页分区** | Hero + KPI + 非对称精选 + Lab 实验区 + 最新 + 标签云 | ① 去掉 Lab ② 去掉 KPI | §7.1、P3-4/P3-6 |
| Q6 | **个性符号清单** | 终端彩蛋 + 像素徽章 + 等宽标注 | ① 加 mascot（需定形象，如鲸鱼 SVG） ② 全部去掉，走纯编辑风 | §2.4、P3-3/P4-* |
| Q7 | **字体策略** | 阶段 2–5 用系统栈，阶段 6 决定是否自托管子集化 | ① 立即可用第三方 CDN ② 恒用系统栈 | §9.4、§10.6 性能预算 |
| Q8 | **动效强度** | View Transitions + GSAP 滚动叙事 + CSS 微交互（克制） | ① 只保留 CSS 微交互（最轻） ② 加强（含噪点/视差） | §8、P4-* |
| Q9 | **站点身份信息** | `title` / `author` / `description` / `url` / 社交链接 → 需人类提供 | 先用占位符 `TODO_SITE_*` | `src/config/site.ts`、SEO、RSS |
| Q10 | **Giscus 仓库** | 需人类提供 public 仓库 + 开启 Discussions + 安装 App | 阶段 6 前完成即可 | §9.2、P6-* |
| Q11 | **分析服务** | Umami 自托管 | ① Plausible 云 ② 暂不接 | §9.3、P6-* |
| Q12 | **部署目标** | Cloudflare Pages | ① GitHub Pages（最省事） ② VPS 自托管 | §10.4、P7-* |
| Q13 | **内容语言** | 简中单语 | ① 中英双语（+i18n 路由，工作量 +1 人天） | §4、§5.2 |
| Q14 | **分类体系** | 先用 `随笔 / 工程 / 设计 / 读书` 四类 | 人类自定义 | §5.2 默认值、导航 |

---

## 13. 风险与对策（本项目具体化）

| 风险 | 等级 | 本项目对策 |
| --- | --- | --- |
| dsh 预览版破坏性变更 | 高 | 锁定 dsh 与插件版本（不用 `@latest`）；每阶段 tag；升级前先分支验证；`~/.dsh` 备份 |
| 第三方插件质量参差 | 中 | 一次只装一个，装完验证再启用；先审源码与 `dsh.bundle`；优先 star 高、近期有提交的 |
| 纯文本模型视觉判断短板 | 中 | 截图闭环：`dsh-web-review` / `dsh-verify` 出截图证据；审美最终由人类裁决（§12 即该机制的第一次应用） |
| 长任务 token 成本 | 中 | 按 §11.3 切片（每轮 1–2 个组件）；规范驱动减少返工；长阶段分会话执行 |
| 玻璃拟态性能 | 低 | 模糊 ≤ 2 层、面积受限、移动端降级为实色（§3.4） |
| View Transitions 兼容 | 低 | 渐进增强，检测 API 后降级为普通导航（§8.2） |
| Tailwind v4 CSS-first 心智 | 低 | token 只在 `tokens.css` 定义一次，组件用变量；不写 `tailwind.config.js` |
| TypeScript 7 与工具链兼容 | 低 | **已解决**（2026-09-10）：`@astrojs/check` peer 要求 ^5\|\|^6，锁定 typescript **6.0.3**；schema 改用 `astro/zod` 消除弃用 hint |

---

## 14. 参考

- 技术设计文档（架构、选型、七阶段路线图）：`用dsh搭建个人博客 · 技术设计文档.html`
- 技术栈选型数据（框架/样式/动效/内容/部署/增强）：`个人博客技术栈选型调研报告（补充）.html`
- dsh 可行性（插件清单、工作流、风险）：`dsh建站可行性调研报告（补充）.html`
- 上游官方：Astro / Tailwind CSS / Pagefind / Giscus / Umami / Cloudflare Pages 官方文档（链接见上述 HTML §9 / §sources）

---

**当前进度**：阶段 1–2 完成（tag `spec-v1`，2026-09-10）→ **阶段 3 已完成核心组件，v1.1 设计加码已落地**（punch 强调色、环境光球、玻璃升级、Hero 放大、章节描边数字、社交区 `SocialGrid`）→ 待人类评审首页后进入阶段 4（样式与动效）。
