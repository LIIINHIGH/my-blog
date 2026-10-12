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
- 首页（真实组件 + 真实数据）：**双栏 Hero（左信息 / 右三张小卡）** / 跑马灯标语带 / **02 作品区（图片 + 视频封面卡）** / Bento 精选 / Lab 实验区 / 最新文章 / **社交链接区** / 标签云
- 阶段 4 动效：ClientRouter 页面过渡、强显现滚动、无限循环装置（扫光/漂移/跑马灯）、reduced-motion 全降级（无 gsap，JS 预算优先）
- CI：`.github/workflows/deploy.yml` 构建校验 + Cloudflare Pages 部署钩子说明

## 文档索引

| 文档 | 内容 |
| --- | --- |
| `docs/SPEC.md` | 设计系统规范（铁律/装置/token/主题）+ 阶段进度 + 变更记录 |
| `docs/design-tokens.json` | token 权威清单（镜像 `src/styles/tokens.css`） |
| `docs/WORKS.md` | **作品集手册**：加图片作品 / 视频作品、封面自动抓取、版式规则 |
| `docs/DEPLOY.md` | Cloudflare Pages 部署手册（构建/域名/Giscus/Umami/自检/回滚） |
| `docs/CONTENT.md` | 写作指南（frontmatter schema、分类、预览发布） |
| `docs/design-system-reference.md` | 人类提供的设计系统原稿（只读） |

## 当前状态与下一步

- 阶段 1–3 完成（tag `spec-v1`）；设计系统 v2.2 换色、阶段 4 动效、阶段 5 内容系统全量路由完成；**阶段 6 完成 + 阶段 7 已上线**（`my-blog-8j6.pages.dev`）
- **v3.0 首页重构 + 作品集**：拆掉首屏大卡片 → **左信息 / 右三张小卡的双栏**；新增 **`/works/` 筛选页 + `/works/<key>/` 逐件详情页 + 首页「02 作品」区**；**视频封面自动获取**（`npm run covers`：YouTube 零请求直推 / B站 API / 抖音 og:image，抓不到用主题渐变兜底，构建零网络）；动效升级（spotlight 跟随高光、图片淡入、换页不重播首屏、`:has()` 悬停联动、横竖屏 dense 混排）
- **站点身份（Q9）**：**「GuGuの个人站」**（v3.4 由「这人谁啊」更名）· 作者「谷天骁」· 域名 = **`my-blog-8j6.pages.dev`**（Cloudflare Pages，sitemap/RSS/canonical/robots 全自动跟随）
- **社交（v2.6）**：哔哩哔哩「吉吉国民道理」（`space.bilibili.com/75797102`）+ 抖音「紫色尖刺（啵啵骇灾）」「喵酱（特效团）」「哈夫克小虫」；头像放 `public/socials/<key>.png` 即自动生效（命名表见 `public/socials/README.md`）
- **字体（v2.4.2 裁决）**：**Fraunces 衬线标题 + Inter 正文 + JetBrains Mono 代码**（回到 v1 字体对）；Latin 三款自托管 latin 子集（`npm run build` 首步自动执行 `scripts/prepare-fonts.mjs`，合计 ≈152KB），中文走 v1 系统栈，不引 Google Fonts
- **RSS/SEO**：`/rss.xml`、`/sitemap-index.xml`、`/robots.txt`、canonical/OG/Twitter Card/JSON-LD 全站注入
- **Giscus（Q10）**：✅ **已上线** —— 仓库 `LIIINHIGH/my-blog` 接入（滚动懒加载），人类已补齐双 ID（分类 `General`、输入框 `bottom`），评论区从构建产物开始渲染
- **Umami（Q11）**：注入逻辑就绪（`ANALYTICS_READY` 门控、仅 PROD），填入 `site.ts` 的 `ANALYTICS` 即生效
- **下一步（需人类）**：**推送**（本机 `git push origin main`）· 作品真实图片（放 `public/works/<key>.jpg`）· 抖音三条主页分享链接 · 4 张头像图片 · Umami Tracking ID（可选）

## 验证命令

```powershell
npm.cmd run check     # astro check（0/0/0）+ 令牌镜像一致性 + 四主题对比度 40 项审计
npm.cmd run build     # 字体装配 → astro build（26 页）→ pagefind 索引
npm.cmd run covers    # 视频封面预热（唯一会联网的脚本；构建期零网络）
node scripts/audit-layout.mjs   # 真实视口布局审计（需先 npm run dev；12 用例 × 4 主题）
node scripts/probe-transition.mjs   # 过渡诊断：是否软导航 / 换页有无异常亮帧（闪白回归测试）
```

`check` 里两个审计脚本是刻意做成「不依赖浏览器、不依赖肉眼」的：

| 脚本 | 守什么 | 为什么必要 |
| --- | --- | --- |
| `scripts/check-tokens.mjs` | `docs/design-tokens.json` 与 `tokens.css` 不漂移 | 该文件的规则要求同一次 commit 同步；也防已删除的 token 复现 |
| `scripts/check-contrast.mjs` | 四主题 WCAG 对比度（正文/次级/弱化 × bg 与 surface） | **v3.1 首次运行就查出 `--text-muted` 四主题全部不达标（亮色主题仅 2.42:1）** |
| `scripts/audit-layout.mjs` | 真实视口布局（横向溢出 / 网格列数 / 宽幅卡 / 渐变兜底层 / 图片） | **v3.2 首次运行就查出网格空洞与封面兜底黑洞**；`--dump-dom` 在 Edge 154 已失效，故走 CDP |
| `scripts/probe-transition.mjs` | 过渡诊断（ClientRouter 是否接管 / 软硬导航 / 换页期异常亮帧） | **v3.3 用它把「切页闪白」定位到 `html` 无背景 + `::view-transition` 背景透明**；采样必须用 PNG，JPEG 振铃会误报 |

## 本机环境事实（实测）

| 项 | 值 |
| --- | --- |
| Node | v26.4.0 |
| npm | 11.17.0（**必须用 `npm.cmd`**，PowerShell 拦截 `npm.ps1`） |
| 依赖 | astro 7.3.2 / tailwindcss 4.3.3 / @astrojs/mdx 8.0.1 / @astrojs/sitemap 3.7.4 / @astrojs/rss 4.0.19 / typescript 6.0.3 |
