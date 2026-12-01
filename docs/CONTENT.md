# 内容写作指南

> 唯一的发布动作：**新建 Markdown/MDX 文件 + push**。构建自动完成：字体装配、静态生成、
> Pagefind 中文索引、RSS、sitemap。零手动步骤（DoD-5）。

## 1. 文件放哪

```
src/content/posts/<YYYY-MM-DD>-<slug>.md   或 .mdx
```

- 文件名即文章 URL：`/posts/2026-09-10-building-a-personal-site/`
- 目录按年/月归档自动生成（`/archive/` 时间线）

## 2. Frontmatter schema（以 `src/content.config.ts` 为准）

```yaml
---
title: 文章标题（≤ 80 字）
description: 摘要（10–200 字；用于列表卡片、OG/RSS/搜索片段）
pubDate: 2026-09-10
updatedDate: 2026-09-12        # 可选：更新日期（PostMeta 展示「更新于」）
category: 工程                    # 随笔 / 工程 / 设计 / 读书（见下）
tags: [Astro, 设计系统, 工程实践] # 可选，标签云加权、标签归档
cover: ../../assets/xxx.png      # 可选：文章封面图（用 image() 引用，自动优化）
draft: false                     # true = 开发可见、构建跳过
featured: false                  # true = 进首页「精选文章」（getFeatured）
pinned: false                    # 预留：置顶
minutes: 8                       # 可选：手动阅读时长；缺省自动估算
lang: zh-CN                      # zh-CN | en（预留 i18n，保持 zh-CN）
---
```

> 类型校验：`npm run check`（astro check）会验证 frontmatter，写错会红字报错。

## 3. 分类体系（SPEC §12 Q14）

`随笔 / 工程 / 设计 / 读书` 四类为默认；分类索引 `/categories/` 自动生成（含计数），
0 篇的分类也有空态页。新增分类无需任何代码改动。

## 4. 正文写法

- **标题层级**：正文从 `##` 开始（`#` 留给页面标题）；`##`/`###` 自动进右侧 TOC。
- **代码块**：```` ```ts ```` 起止；带复制按钮；随 `data-theme` 切换亮暗双主题。
- **图片**：放 `src/assets/` 用 `cover` 引用，或正文里 `![](相对路径)`；Astro 自动压缩。
- **布局**：正文 68ch 阅读栏；引用、表格、列表均有设计系统样式。
- 试试 MDX：`.mdx` 可以在正文里 import 组件。

## 5. 预览与发布

```powershell
npm run dev        # http://127.0.0.1:4321 本地预览（草稿也可见）
npm run build      # 生产构建：字体 + astro + pagefind 一条龙
npm run preview    # 本地预览生产产物（含真实搜索索引）
git push           # Cloudflare Pages 自动构建上线
```

## 6. 检查清单（发布前）

- [ ] `title` / `description` / `pubDate` / `category` 齐全
- [ ] `npm run check` 0 errors
- [ ] `npm run build` 通过（含 pagefind 索引）
- [ ] 本地预览：文章页 TOC、上/下篇、评论位、搜索能搜到
