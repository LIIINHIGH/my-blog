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

## 当前状态与下一步

- 阶段 1–3 完成（tag `spec-v1`）；设计系统 v2.1 大胆加码落地；阶段 4 动效就绪（`astro check` 0/0/0、build 零错误）
- 评审首页（四套主题都可切换看看）→ 阶段 5（内容系统全量路由：文章列表/分页/分类/标签/归档/关于 + TOC + Pagefind）
- 待人类提供（阶段 6 前）：站点名/作者/域名、社交真实账号（`src/config/site.ts`）、Giscus 仓库

## 本机环境事实（实测）

| 项 | 值 |
| --- | --- |
| Node | v26.4.0 |
| npm | 11.17.0（**必须用 `npm.cmd`**，PowerShell 拦截 `npm.ps1`） |
| 依赖 | astro 7.3.2 / tailwindcss 4.3.3 / @astrojs/mdx 8.0.1 / @astrojs/sitemap 3.7.4 / @astrojs/rss 4.0.19 / typescript 6.0.3 |
