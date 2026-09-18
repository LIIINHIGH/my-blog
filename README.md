# dsh × Blog — 骨架期工程

用 **dsh（DeepSeek Harness）** 为开发主力、**Astro 7.3.2** 为运行时的个人博客。
当前状态：**阶段 1–3 完成 + 设计系统 v2.0 重构 + 阶段 4 动效就绪**（`docs/SPEC.md §14`）。

## 快速开始

```bash
# 本机注意：PowerShell 执行策略会拦截 npm.ps1，请用 npm.cmd（见 docs/SPEC.md §10.5）
npm.cmd install
npm.cmd run dev      # http://127.0.0.1:4321
npm.cmd run build    # 产物输出到 dist/
npm.cmd run preview  # 本地预览构建产物
npm.cmd run check    # astro check（类型与内容 schema 校验）
```

## 文档

| 文件 | 说明 |
| --- | --- |
| `docs/SPEC.md` | **开发规范（单一事实来源）**：设计方向、token、路由、内容 schema、组件契约、阶段计划、验收门、待确认清单 |
| `docs/design-tokens.json` | 设计变量唯一来源（结构 token + 四套配色主题），镜像到 `src/styles/tokens.css` |
| 工作区根目录 `博客设计系统与配色主题参考.md` | **权威设计系统输入**（唯一风格 + 10 条铁律 + 四套主题，v2.0 依据） |
| 工作区根目录三份 HTML | 技术设计文档 + 两份补充调研（架构、选型、dsh 可行性） |

## 骨架包含

- Astro 7.3.2 + Tailwind CSS v4.3（`@tailwindcss/vite`）+ MDX + sitemap，版本全部锁定
- 设计系统 v2.2：四套配色主题（**墨金 Noir Brass 默认 / 蓝染 Indigo Sumi / 纸与朱 Paper Vermilion 亮 / 酸柠电紫 Violet Acid**——低彩度带温度中性底 + 单一高彩度焦点 + 相邻色相渐变）+ 8 项统一装置（渐变扫光 / 环境光球 / 渐变描边+光晕 / 超大排印 `--fs-mega` / 跑马灯 / 色块封面 / 强玻璃 / 强显现）——每套主题逐项同构，风格统一不杂糅
- 内容集合 `posts` + `pages`（schema 校验），两条样章，`/posts/[slug]` 文章页
- 首页（真实组件 + 真实数据）：Hero（`--fs-mega` 逐字显现 + KPI + 霓虹终端）/ 跑马灯标语带 / Bento 精选 / Lab 实验区 / 最新文章 / **社交链接区**（头像+ID+站点，点击外跳）/ 标签云
- 阶段 4 动效：ClientRouter 页面过渡、强显现滚动、无限循环装置（扫光/漂移/跑马灯）、reduced-motion 全降级（无 gsap，JS 预算优先）
- CI：`.github/workflows/deploy.yml` 构建校验 + Cloudflare Pages 部署钩子说明

## 文档索引

| 文档 | 内容 |
| --- | --- |
| `docs/SPEC.md` | 设计系统规范（铁律/装置/token/主题）+ 阶段进度 + 变更记录 |
| `docs/design-tokens.json` | token 权威清单（镜像 `src/styles/tokens.css`） |
| `docs/DEPLOY.md` | Cloudflare Pages 部署手册（构建/域名/Giscus/Umami/自检/回滚） |
| `docs/CONTENT.md` | 写作指南（frontmatter schema、分类、预览发布） |
| `docs/design-system-reference.md` | 人类提供的设计系统原稿（只读） |

## 当前状态与下一步

- 阶段 1–3 完成（tag `spec-v1`）；设计系统 v2.2 换色落地；阶段 4 动效就绪；阶段 5 内容系统全量路由完成；**阶段 6 完成 + 阶段 7 部署准备就绪（v2.5）**：`astro check` 0/0/0、build 19 页零错误 + pagefind 中文索引
- **站点身份（Q9）**：「这人谁啊」· 作者「谷天骁」· 域名 = **`my-blog-8j6.pages.dev`**（Cloudflare Pages，已替换占位，sitemap/RSS/canonical/robots 全自动跟随）
- **社交（v2.6）**：哔哩哔哩「吉吉国民道理」（`space.bilibili.com/75797102`）+ 抖音「紫色尖刺（啵啵骇灾）」「喵酱（特效团）」「哈夫克小虫」；头像放 `public/socials/<key>.png` 即自动生效（命名表见 `public/socials/README.md`）
- **字体（v2.4.2 裁决）**：**Fraunces 衬线标题 + Inter 正文 + JetBrains Mono 代码**（回到 v1 字体对）；Latin 三款自托管 latin 子集（`npm run build` 首步自动执行 `scripts/prepare-fonts.mjs`，合计 ≈152KB），中文走 v1 系统栈，不引 Google Fonts
- **RSS/SEO**：`/rss.xml`、`/sitemap-index.xml`、`/robots.txt`、canonical/OG/Twitter Card/JSON-LD 全站注入
- **Giscus（Q10）**：✅ **已上线** —— 仓库 `LIIINHIGH/my-blog` 接入（滚动懒加载），人类已补齐双 ID（分类 `General`、输入框 `bottom`），评论区从构建产物开始渲染
- **Umami（Q11）**：注入逻辑就绪（`ANALYTICS_READY` 门控、仅 PROD），填入 `site.ts` 的 `ANALYTICS` 即生效
- **下一步（需人类）**：抖音三条主页分享链接（暂用站内搜索 URL）+ 4 张头像图片（丢进 `public/socials/` 即生效）；Umami Tracking ID 可选

## 本机环境事实（实测）

| 项 | 值 |
| --- | --- |
| Node | v26.4.0 |
| npm | 11.17.0（**必须用 `npm.cmd`**，PowerShell 拦截 `npm.ps1`） |
| 依赖 | astro 7.3.2 / tailwindcss 4.3.3 / @astrojs/mdx 8.0.1 / @astrojs/sitemap 3.7.4 / @astrojs/rss 4.0.19 / typescript 6.0.3 |
