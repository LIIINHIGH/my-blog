# dsh × Blog — 骨架期工程

用 **dsh（DeepSeek Harness）** 为开发主力、**Astro 7.3.2** 为运行时的个人博客。
当前状态：**阶段 1–2 完成**（规范文档 + 可运行骨架），等待设计方向确认（`docs/SPEC.md §12`）。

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
| `docs/SPEC.md` | **开发规范（单一事实来源）**：设计方向、token、路由、内容 schema、组件契约、阶段计划、验收门、待确认清单 Q1–Q14 |
| `docs/design-tokens.json` | 设计变量唯一来源（色值/字号/间距/圆角/动效），镜像到 `src/styles/tokens.css` |
| 工作区根目录三份 HTML | 技术设计文档 + 两份补充调研（架构、选型、dsh 可行性） |

## 骨架包含

- Astro 7.3.2 + Tailwind CSS v4.3（`@tailwindcss/vite`）+ MDX + sitemap，版本全部锁定
- 设计 token 落地（暗色主 / 亮色备，首屏无闪烁的主题脚本）
- 内容集合 `posts` + `pages`（schema 校验），两条样章，`/posts/[slug]` 文章页
- 首页 = **设计方向预览页**（色板 / 排印 / 玻璃面板 / 非对称栅格 / 终端彩蛋 / 内容管线证据 / 待确认清单）
- CI：`.github/workflows/deploy.yml` 构建校验 + Cloudflare Pages 部署钩子说明

## 下一步

1. 打开 `http://127.0.0.1:4321` 预览设计方向（右上角可切换暗/亮主题）。
2. 阅读 `docs/SPEC.md §12`，回复裁决结果（可只回「全部按推荐」）。
3. 确认后：打 tag `spec-v1` → 进入阶段 3 切片 `P3-1`（`BaseLayout` 组件化 + `Nav`）。

## 本机环境事实（实测）

| 项 | 值 |
| --- | --- |
| Node | v26.4.0 |
| npm | 11.17.0（**必须用 `npm.cmd`**，PowerShell 拦截 `npm.ps1`） |
| 依赖 | astro 7.3.2 / tailwindcss 4.3.3 / @astrojs/mdx 8.0.1 / @astrojs/sitemap 3.7.4 / @astrojs/rss 4.0.19 / typescript 6.0.3 |
