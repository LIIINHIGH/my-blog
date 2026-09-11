# 部署指南（Cloudflare Pages）

> 目标：**写文件 → push → 上线** 全自动，零人工步骤（DoD-5）。
> 构建产物：`dist/`（含 `pagefind/` 站内搜索索引、`sitemap-index.xml`、`rss.xml`、`robots.txt`）。

## 0. 一次性准备

```powershell
# 在项目根目录（blog/）初始化并关联你已建好的仓库
git remote add origin https://github.com/LIIINHIGH/my-blog.git
git branch -M main
git push -u origin main
```

> 仓库需为 **Public** 且已开启 **Discussions**（Giscus 依赖，Q10 已完成）。

## 1. 连接 Cloudflare Pages（推荐：Git 集成）

1. 登录 [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**；
2. 授权 GitHub，选择仓库 `LIIINHIGH/my-blog`；
3. 构建设置（其余留空）：

| 项 | 值 |
| --- | --- |
| Framework preset | `Astro`（或 `None`，以构建命令为准） |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/`（若把 `blog/` 作为独立仓库根则留空；若整仓包含 `blog/` 子目录则填 `blog`） |
| 环境变量 | `NODE_VERSION` = `22`（也可由仓库根 `.nvmrc` 提供，已含） |

4. **Save and Deploy** → 首次构建约 1–2 分钟，成功后得到免费域名 `https://<project>.pages.dev`。

> `npm run build` 已串联三步：`prepare-fonts`（自托管字体装配）→ `astro build` → `pagefind --site dist`（中文搜索索引）。

## 2. 拿到真实域名后替换占位（**唯一必须改的一步**）

把下面两处的 `https://xxx.pages.dev` 换成 Cloudflare 分配的真实子域名（或绑定自定义域）：

- `astro.config.mjs` → `site: 'https://xxx.pages.dev'`
- `src/config/site.ts` → `SITE.url`

改完 push，Cloudflare 自动重建；**sitemap / RSS / canonical / OG / robots.txt 全部从这两处派生**，无需逐个改。

## 3. 评论（Giscus）

仓库已接入（`src/config/site.ts` 的 `GISCUS`），只差两个**非密钥** ID：

```powershell
# 方式一（推荐）：本机有 GitHub 访问权限时
curl -s https://api.github.com/repos/LIIINHIGH/my-blog | findstr node_id   # → data-repo-id
# 分类 ID 需 GraphQL（或直接用方式二）
```

**方式二**：打开 [giscus.app](https://giscus.app) → 填 `LIIINHIGH/my-blog` → 选分类（建议在仓库 Discussions 新建 **Announcements** 类型）→ 复制 `data-repo-id` 与 `data-category-id` → 填入 `GISCUS.repoId` / `GISCUS.categoryId`。

> 首次有人访问评论区时，浏览器会引导完成 **giscus GitHub App 授权**（仓库管理员点一次即可），无需手动安装。
> 两个 ID 未补齐前，`GISCUS_READY` 为 false，评论区整块不渲染——站点其余部分完全正常。

## 4. 统计（Umami，可后补）

1. 到 [umami.is](https://umami.is) 注册 → Add website → 拿到 **Tracking ID** 与 **Host**；
2. 填入 `src/config/site.ts` 的 `ANALYTICS.websiteId` / `ANALYTICS.host`；
3. push 后 **正式环境**自动注入 `<script defer src="<host>/script.js" data-website-id="...">`（开发环境不注入；无 Cookie，不需要弹窗）。

## 5. 部署后自检清单

| 检查 | 期望 |
| --- | --- |
| `https://<域名>/` | 首页正常，四套主题可切换、切页后主题保持 |
| `https://<域名>/posts/` | 列表 + 分页（文章 ≥11 篇时出现分页器） |
| `https://<域名>/rss.xml` | 合法 RSS 2.0，link 指向真实域名 |
| `https://<域名>/sitemap-index.xml` | 含全部页面 URL |
| `https://<域名>/robots.txt` | 含 `Sitemap:` 真实地址 |
| `Ctrl/Cmd+K` 搜索 | 输入中文关键词有结果（索引在构建产物内） |
| `/fonts/*.woff2` | 200 且 `content-type: font/woff2`（自托管，无外部 CDN 请求） |
| DevTools → Network | **无任何 fonts.googleapis.com / gstatic 请求** |
| 任意文章页 | TOC 滚动高亮、上下篇导航正常 |

## 6. 备选部署路径

| 路径 | 说明 |
| --- | --- |
| **直接上传** | `npm run build` 后 `npx wrangler pages deploy dist`（读取根目录 `wrangler.toml`） |
| GitHub Pages | 需改 `astro.config.mjs` 的 `site` + 处理 `base`，并把 `.nojekyll` 放进 `public/`；本项目按 Cloudflare 设计，不推荐改道 |
| VPS / Nginx | `npm run build` 后把 `dist/` 作为静态根；尾斜杠路由为目录形式，注意 `try_files $uri $uri/index.html =404` |

## 7. 回滚

Cloudflare Pages → 项目 → **Deployments** → 选中历史成功构建 → **Rollback**（秒级回滚，无需重新构建）。
Git 侧对应 `git revert <commit>` 后 push，形成新的部署记录。
