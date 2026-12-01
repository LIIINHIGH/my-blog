# SPEC · 个人博客开发规范（单一事实来源 / SSOT）

| 项 | 值 |
| --- | --- |
| 文档版本 | **v2.1（已冻结）** |
| 状态 | **大胆加码（人类裁决 v2.1）**：解除克制铁律 5/6/7，按「最大胆」实现；统一性由 §2.5 装置清单保证。v2.0 其余内容仍有效（tag `spec-v1` 保留） |
| 建立日期 | 2026-09-10 |
| 冻结日期 | 2026-09-10 |
| 工程根目录 | `blog/`（本仓库） |
| 关联输入 | 技术设计文档、技术栈选型调研报告，以及 **`docs/design-system-reference.md`（权威设计系统输入，§2/§3 依据）** |
| 读者 | **执行者**：开发者；**决策者/验收者**：站点所有者 |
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
| 开发工具层 | 编辑器、自动化脚本与本地开发环境，**不在线上运行** |
| 运行时层 | 构建产物（纯静态 HTML/CSS/JS）+ CDN + 第三方服务，面向读者 |
| SDD | Specification-Driven Development，规范驱动开发：先规范 → 再切片 → 后验收 |
| 切片 | 一次开发迭代可完成的独立实现单元（1–2 个组件或 1 个页面） |
| token | 设计变量（色值/字号/间距/圆角/动效），单一来源见 `docs/design-tokens.json` |
| 岛屿 | Astro Islands，唯一允许引入客户端 JS 的位置 |
| DoD | Definition of Done，阶段验收门（§11.2） |

### 0.4 变更记录

| 版本 | 日期 | 变更 |
| --- | --- | --- |
| v0.1 | 2026-09-10 | 首版：设计 token、路由、内容 schema、组件契约、验收标准；阶段 1–2 产出物 |
| v1.0 | 2026-09-10 | **冻结**：§12 Q1–Q14 全部按推荐（人类裁决）；tag `spec-v1`；进入阶段 3 |
| v1.1 | 2026-09-10 | **设计加码（人类评审）**：① 配色/透明更大胆——新增第三强调 `--punch`（玫红）、渐变文字、环境光球（`blur(80px)` 缓漂）、玻璃升级（blur 18px + 内高光 + 面板透明度 0.52）、Hero 排印放大至 `clamp(2.8rem,6vw,4.3rem)`、章节数字改描边大号；② 首页新增**社交区**（头像+ID+站点卡片，点击外跳），`SocialGrid` 组件与 `SocialItem` 契约落地 |
| v2.0 | 2026-09-10 | **按《博客设计系统与配色主题参考.md》重构设计系统（人类提供新规范输入）**：唯一风格「暗色编辑风 Editorial Glass」+ 10 条风格铁律（§2）；结构 token + **四套配色主题**（琥珀暮色默认 / 玄青 / 月白纸感 / 午夜霓虹，§3）；导航改**顶部玻璃栏**（替代左侧栏，单一来源）；卡片布局统一为 **Bento 不对称网格**；新增全站统一**噪点层**（SVG feTurbulence，3%）；动效收敛为三类（滚动显现 / 页面过渡 / hover 微交互）+ Hero 逐字显现。**冲突裁决**：v1.1 的 punch 强调色、环境光球（漂浮动画）、彩色投影违反新铁律 5/6/7，全部移除；「更大胆」由 `--fs-display`（clamp 2.75–5.5rem）超大标题与四套主题承担。期间交付：`astro check` 0/0/0、build 零错误 |
| v2.1 | 2026-09-10 | **大胆加码（人类裁决，推翻 v2.0 克制铁律 5/6/7）**：用户明示「最大胆，不要听克制铁律，但保证风格统一不杂糅」。新增 §2.5 大胆装置清单（渐变扫光 / 环境光球 / 渐变描边+光晕 / 超大排印 / 跑马灯 / 色块封面 / 强玻璃 / 强显现）；四套主题逐项实现同一装置；`--fs-mega` `clamp(3.4rem,11vw,8.5rem)`、每主题派生第三强调色 `--accent-3` 与渐变/光晕/环境光 token。统一性铁律（1/2/3/4/8/9/10）不因加码而破。`astro check` 0/0/0、build 零错误 |
| v2.2 | 2026-09-10 | **四套主题换色（人类评审：原配色「土」，要求高级配色，可有激进可安静）**：调研后按「低彩度带温度中性底 + 单一高彩度焦点 + 相邻色相渐变」重做四套——墨金 Noir Brass（安静·暖·默认）、蓝染 Indigo Sumi（安静·冷）、纸与朱 Paper Vermilion（安静·亮）、酸柠电紫 Violet Acid（激进·冷）；废弃全光谱互补（琥珀+青+品红 / 紫+粉+青）与高饱和三连发。key 同步重命名（旧 key 由首屏脚本自动回退默认）。`astro check` 0/0/0、build 零错误 |
| v2.3 | 2026-09-10 | **阶段 5 内容系统全量路由完成**：`/posts/`（列表·分页）+ `/posts/page/[n]`、文章页升级（PostMeta + TOC 岛屿滚动高亮 + PostNav 上下篇 + 双栏阅读布局）、`/categories/`（含计数索引）+ `/categories/[name]`、`/tags/`（加权云）+ `/tags/[name]`、`/archive/`（年→月时间线）、`/about/`（OS 窗口卡片）、**Pagefind 站内搜索**（Ctrl/Cmd+K，自绘 UI）。**裁决**：弃用 `@pagefind/default-ui`（第三方 CSS 违反铁律 10 与 token-only 纪律），改为自绘 UI 调 Pagefind JS API；build 脚本 = `astro build && pagefind --site dist`。19 页零错误，pagefind 索引 589 词（含中文片段） |
| v2.4 | 2026-09-10 | **阶段 6 集成首轮（元信息 + 字体 + RSS + 评论框架）**：① Q9 站点身份落地——站点名「这人谁啊」、作者「谷天骁」、域名 Cloudflare Pages 占位（`xxx.pages.dev`）；② **字体人类裁决**——得意黑标题 + MiSans 正文 + JetBrains Mono 代码，**全部自托管并子集化**（构建期 content-based 子集化，`scripts/subset-fonts.mjs`，禁 Google Fonts 外链；四文件 ≈340KB）；③ RSS 2.0 `/rss.xml` + canonical/OG/Twitter Card/JSON-LD（WebSite+Person）；④ Giscus 框架落地（`LIIINHIGH/my-blog`，滚动懒加载，`GISCUS_READY` 门控，**repoId/categoryId 待补齐**）；⑤ Umami 占位确认（后补）。`astro check` 0/0/0、build 19 页零错误 |
| v2.4.1 | 2026-09-10 | **人类评审修复**：① **切页主题回退**——根因：Astro ClientRouter 的 `swapRootAttributes()` 每次导航把新页面 `<html>` 属性整份覆盖，SSG 写死的 `data-theme` 被重置；修复：`<html>` 不再写死主题（由 head 脚本首屏应用，tokens.css `:root, [data-theme='noir-brass']` 兜底默认色），导航后在 `astro:page-load` 上重新应用 localStorage 主题；② **巨型数字（01–05）边缘裁切**——`background-clip: text` 的绘制区=border-box，紧行高（0.8/0.9）时字形溢出盒子导致顶部/底部渐变丢失；修复：`.sec-n` / `.tl-y` 加 padding 撑大绘制区（负 margin 抵消排版位移）；③ **首页 Hero 改为幽默冷知识库**——`src/config/trivia.ts` 24 条冷知识，标题 = 「你知道吗，」渐变字标 + 事实逐字显现，点击标题或「换一条」按钮随机切换（aria-live 播报，字体子集自动收字） |
| v2.4.2 | 2026-09-10 | **字体回退（人类裁决）**：「字体还是换回一开始那套，以前那版比较好」→ 恢复 v1 字体对：**Fraunces 衬线标题 + Inter 正文 + JetBrains Mono 代码**，弃用得意黑/MiSans。自托管范围收敛为 **Latin 三款**（`scripts/prepare-fonts.mjs` 复制 @fontsource latin 子集 → `public/fonts/`，合计 **152 KB**，较 v2.4 的 ≈470 KB 减重约 2/3）；**中文不设 webfont**，回到 v1 系统栈（Noto Serif SC/Songti SC → 系统衬线；Noto Sans SC/PingFang SC/微软雅黑），零额外下载、零外链。Fraunces 采用 standard 轴（wght+opsz），大字号自动光学尺寸 = v1 标题观感；`--font-display` 命名保留（25 处引用不动）。卸载 `misans` / `@fontpkg/mi-sans` / `@fontpkg/smiley-sans` / `subset-font` |
| v2.5 | 2026-09-10 | **阶段 6 收尾 + 阶段 7 部署准备（无人值守可执行项）**：① **Umami 注入实现**（§9.3）——`ANALYTICS_READY` 门控（ID/Host 未填完全不注入、控制台零报错），仅 `import.meta.env.PROD` 注入；② **robots.txt 端点化**（`src/pages/robots.txt.ts`，随 `site` 配置自动同步 sitemap 地址，含 `/pagefind/` 屏蔽）；③ **Cloudflare Pages 部署准备**——`wrangler.toml`（`pages_build_output_dir = "dist"`）、`.nvmrc`（Node 22）、`docs/DEPLOY.md`（Git 集成步骤 + 域名替换 + Giscus/Umami 补齐 + 自检清单 + 回滚）；④ **`docs/CONTENT.md`** 内容写作指南（frontmatter schema、分类、预览发布）；⑤ 清理 21 个 Windows 写盘抖动残留的 `docs/*~RF*.TMP`。`astro check` 0/0/0、build 19 页零错误 |
| v2.5.1 | 2026-09-10 | **Q10 落地（评论上线）**：人类补齐 **Giscus 双 ID**（`repoId = R_kgDOUV6iuA`、`categoryId = DIC_kwDOUV6iuM4DFWEZ`），分类改为 `General`（与 giscus.app 页面一致），`inputPosition` 改 `bottom`（底部输入框）——`GISCUS_READY` 转 true，文章评论区自下一构建渲染。push 到 `main`（`git push -u origin main`，`origin/main` = 本地 HEAD） |
| v2.5.2 | 2026-09-10 | **Q9 域名落地 + 上线**：Cloudflare Pages 真实子域名 **`my-blog-8j6.pages.dev`** 替换占位 `xxx.pages.dev`（`astro.config.mjs` 的 `site` 与 `site.ts` 的 `SITE.url`）。sitemap / RSS / canonical / OG / robots.txt 全部自动切换到真实域名；push 触发 Cloudflare 重建上线 |
| v2.6 | 2026-09-10 | **人类评审：去大标题 + 社交真实账号**。① **删除 Hero 冷知识大标题**（裁决「标题字太大了。删掉冷知识，直接不要大标题」）——移除 `src/config/trivia.ts`、`data-hero-trivia` 逐字/随机切换脚本、「换一条」按钮与「你知道吗，」渐变字标；Hero 的 `h1` 改为**站点名**「这人谁啊」@ `--fs-h1` `clamp(2rem,4vw,2.75rem)`（原 `--fs-mega` `clamp(3.4rem,11vw,8.5rem)`，缩至约 1/3），保留 h1 语义与逐字显现；`--fs-mega` token 保留备用（§2.5 装置 4 改由 `--fs-numeral` 承载）。② **社交真实账号落地**——哔哩哔哩「吉吉国民道理」（`space.bilibili.com/75797102`）+ 抖音「紫色尖刺（啵啵骇灾）」「喵酱（特效团）」「哈夫克小虫」；③ **头像零改动接线**——`SocialItem` 新增 `key`，`SocialGrid` 构建期探测 `public/socials/<key>.{png,jpg,jpeg,webp,avif,svg}`，存在即用、否则 `avatarGradient` 首字渐变兜底（`public/socials/README.md` 给了命名表与规格）。**待人类**：抖音三条主页分享链接（本环境 douyin.com 不可达，暂用站内搜索 URL）+ 4 张头像图片。`astro check` 0/0/0、build 19 页零错误 |
| **v3.4** | 2026-09-10 | **站名更名 + 首屏改版为「身份条 + 平行双栏」**。① **全局更名**：站点名「这人谁啊」→ **「GuGuの个人站」**（`SITE.brand` / `SITE.title` / description / 关于页 bio 与注释）。因为导航、页脚、各页 `<meta description>`、OG、JSON-LD、RSS 全部由 `SITE.brand`/`SITE.title` 派生，改一处即全局生效；实测导航品牌宽 118px、1440 下链接组 504px，**没有把导航挤坏**。② **社媒作品流从「首屏之后的独立区块」改为「首屏内、与最新动态平行、位于其左侧」**（裁决原话：「这五个账号＋缩略图板块应该是和最新动态平行的，在最新动态的左边，不是下边」）。为此首屏拆成两层：**身份条**（pill → 站名 → 导语 → 主入口，横贯整幅）+ **平行双栏**（左 `1fr` 作品流 / 右固定 `280–340px` 最新动态）。1440 实测 **768px 作品流 ‖ 340px 动态**，首页区块序号随之变为 01 作品流（在首屏内）/ 02 精选 / 03 作品 / 04 最新 / 05 标签。**≤1140px 收成单栏**（右栏落到作品流下方）——这是刻意的取舍：1024 下若强行双栏，每号 4 条的缩略图会被压到约 135px，「四条横向排布」就失去意义。布局审计 12/12 零横向溢出（1440/1024/860/390 × 四主题）。 |
| **v3.3** | 2026-09-10 | **首屏去 KPI、新增社媒作品流、修闪白结构性缺口**。① 删掉首屏 KPI 数字行（篇文章/标签/分类/平均阅读/主题数）——那是站点的自我统计，第一眼看不到实质内容；② 右栏由 7:5 收窄到 **2:1**（实测 733/367px），「最新文章」升级为**「最新动态」**（文章 / 作品 / 社媒三类混排，最多 3 条）；③ 新增 **§7.7 社媒作品流**（`SocialWorks.astro` + `src/config/accounts.ts`）：5 个账号 × 每号 4 条横向排布，缩略图复用视频封面管线（贴链接就来封面），空坑位渲染成虚线「待填」块并把 hint 写清，头像支持 `public/socials/<key>.*` 自动探测；首页原来的「社交链接」卡片区移除以免账号出现两次（`/about/` 保留）。④ **闪白**：`html` 之前**没有背景**、`::view-transition` 背景也是透明的 → 整页重载的首帧与 View Transition 交叉淡入时，快照层下面没有不透明主题层，就会透出浏览器默认白画布。修法是三处：`html { background-color: var(--bg) }`、`::view-transition { background-color: var(--bg) }`、以及 `<meta name="color-scheme" content="dark light">`（让 UA 在 CSS 生效前就用暗色画布）。⑤ **验证工具合并**：6 个一次性探测脚本收敛为 `scripts/probe-transition.mjs`（一次跑完「ClientRouter 是否接管 / 软导航还是硬跳转 / 换页期有没有异常亮帧 / html 底色」），改用 **PNG 无损采样**——此前用 JPEG 采样时，亮色主题下的压缩振铃被误判成「252.8 的近白帧」，换 PNG 后最亮帧 233（稳态 227）、最亮像素 `rgb(250,247,243)` 就是纸主题自己的 surface 色，**证明渲染管线里没有白闪**。 |
| **v3.2** | 2026-09-10 | **真实视口布局审计 + 修网格空洞与封面兜底黑洞**。新增 `scripts/audit-layout.mjs`（开发期工具，**不进 check/产物**）：借系统 Edge 的 CDP 接口在**真实视口**下跑 12 个用例（首页/作品页/详情页/文章页 × 1440/1024/860/390 × 四主题），读回横向滚动条、Hero 网格列、作品网格列、宽幅卡数、渐变兜底层数、图片加载与超视口元素——补齐「模型无法看图」的验证缺口（`--dump-dom` 在 Edge 154 已失效，故走 CDP + Node 内置 WebSocket，零新依赖）。审计**第一次运行即查出两个真缺陷**：① **网格是破的**——原规则给「横屏视频」也加 `span 2`，3 列网格下首页 4 张卡里 3 张跨列，跨列卡互相挤压留下填不满的空洞；改为**只有首页首件整行宽幅**，层次感交给封面比例承载。② **封面兜底是黑洞**——`is-broken` 只隐藏裂图，露出的是 `--bg-deep` 纯黑块，主题渐变层原本只在 `cover.src` 为空时才渲染；改为**渐变层常驻在 `<img>` 下方**（`z-index` 分层：渐变 0 / 图 1 / 压暗 2 / 播放环 3 / 角标 4），远端封面 404/被墙/防盗链失败都会露出主题渐变。同时把竖屏视频的**列表卡**比例从 9/16 改为 4/5（9/16 单卡高达 560px，同排横屏卡仅 178px，参差得难看；详情页仍按原比例 `contain` 不裁构图）。**复测 12/12 全过**：任何宽度（390~1440）**零横向滚动条**、Hero 7:5 双栏在 860 断点正确转单列（h1 44→40.96→34.4→32px clamp 生效）、作品网格 3→2→1 列、首页整行宽幅恰 1 张、**渐变层数 == 卡片数**（4/4、6/6）。 |
| **v3.1** | 2026-09-10 | **四主题对比度审计 + 弱化文字令牌修正（人类无法看图时的替代验证）**。新增 `scripts/check-contrast.mjs`（并入 `npm run check`）：从 `tokens.css` 解析四主题 token，按 WCAG 2.1 计算 40 项断言（正文/次级/弱化 × bg 与 surface + 强调色 + 描边），**不依赖浏览器**。审计第一次运行即查出真缺陷：**`--text-muted` 四套主题全部不达标**（noir 3.63 / indigo 3.73 / violet 3.35，亮色主题 paper-vermilion 仅 **2.42:1**）——而 muted 专门承载日期、分类、面包屑、作品参数、页脚等**12px 小字**，属真实正文文字，标准是 4.5:1（研究结论亦如此）。修法：**保持色相与饱和度不变、只反推明度**至 ≥ 4.6:1，并同时对 `--bg` 与 `--surface` 达标（玻璃面板在暗色主题提亮背景、亮色主题比纸底更白，两侧都过才算数）：noir `#6e6a61→#858176`、indigo `#626f80→#788597`、paper `#a39c8f→#736c5f`、violet `#665f85→#827ba0`。层级未塌（正文 16.3 → 次级 7.3 → 弱化 4.6），四主题观感统一。 |
| **v3.0** | 2026-09-10 | **首页重构 + 作品集（人类评审 + 三路调研）**。裁决「不要做第一个大卡片……右边做一小列卡片，左边是信息」+「要有作品展示的图片、视频链接＋自动获取封面缩略图」+「更多联动动画，丝滑高级，避免廉价审美」。① **拆掉首屏大卡片 → 7:5 非对称双栏**（§7.1）：左栏 kicker + `h1` + 定位句 + KPI + 双 CTA；右栏**一列 3 张小卡**（最新文章 / 最近作品缩略 / 终端状态）——第一眼即可读到实质信息；② **作品集上线**（§7.6 新增）：`src/config/works.ts` 数据源 + `WorkCard/Works` 组件 + `/works/` 筛选页 + **`/works/<key>/` 逐件详情页**（可分享可索引，图片 `contain` 不裁构图）+ 首页「02 作品」区（首件跨两列）；③ **视频封面自动获取**（§8.4.1）：`npm run covers` 预热缓存 + YouTube 零请求直推 + B站 API（`@672w_378h_1c.webp` + `referrerpolicy=no-referrer`）+ 抖音 og:image + 渐变兜底（永不裂图、构建零网络）；④ **动效升级**（§8.4）：spotlight 鼠标跟随高光（rAF 合并、仅精确指针）、图片淡入、`astro:after-swap` 让换页不重播首屏、Ticker `transition:persist`、`grid-auto-flow: dense` 横竖屏混排、`:has()` 悬停联动（同级卡片降透明度）、`is-pop` 筛选重排；⑤ **按调研收紧廉价风险**：hover 位移 4px→**-2px**、删除 overshoot 缓动（新增 `--ease-ui`）、视频卡不自动播放、角标安全区内缩、封面最大 `scale(1.02)`；⑥ 新增 `docs/WORKS.md` 手册。`astro check` 0/0/0、build **26 页**（新增作品索引 + 6 个详情页）零错误、pagefind 索引 26 页。**实测预算（gzip）**：首页 JS **10.7KB**（外链 7.5 + 内联动效层 3.3，预算 20KB）、首屏 CSS **12KB**（预算 30KB）——全部新增动效（spotlight / 磁吸 / 图片淡入 / 筛选 / 换页不重播）合计只占 3.3KB gzip，零新依赖（无 gsap）。 |

---

## 1. 项目概述

### 1.1 一句话定义

从零构建一座以 **Astro 7.3.2** 静态站点为运行时的个人博客：视觉上达到「个人艺术家」级高级感，工程上保持零 JS 默认与可回滚的确定性产物。

### 1.2 两层架构（不可混淆）

```
┌─ Layer 0 · 开发工具层（仅开发期存在）───────────────────────────┐
│  编辑器 · 自动化脚本 · 本地预览 · SDD 工作流                    │
└───────────────────────────┬──────────────────────────────────────┘
                            │ 产出源码：Astro 工程 + MDX 内容 + 设计 token
                            ▼  git commit / push
┌─ Layer 1 · 博客运行时层（面向读者，全球 CDN）────────────────────┐
│  静态 HTML/CSS/JS · 交互岛屿（搜索/主题切换/滚动动效）· 第三方服务 │
└──────────────────────────────────────────────────────────────────┘
```

**红线**：开发工具不可部署到 Serverless 平台；只有 `dist/` 产物上线。运行时层对本地工具零依赖。

### 1.3 技术选型（已定，不再讨论）

| 维度 | 选择 | 版本 | 一句话理由 |
| --- | --- | --- | --- |
| 框架 | Astro | **7.3.2** | Rust 编译链提速 15–61%，群岛默认零 JS，Cloudflare 原生集成 |
| 样式 | Tailwind CSS | **4.3.3**（`@tailwindcss/vite` 4.3.3） | CSS-first `@theme` token + 容器查询/`:has()`；原子类利于逐组件生成 |
| 内容 | MDX + Content Layer | `@astrojs/mdx` 8.0.1 | schema 校验 + 类型安全，与 Git 工作流同构 |
| 动画 | View Transitions（`<ClientRouter />`）+ 原生 CSS/内联脚本 | —（v2.0：不引入 gsap，见 §8.3） | 页面过渡 / 滚动显现 / hover 微交互 / Hero 逐字显现，全部克制实现 |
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

## 2. 设计方向（v2.0 · 按《博客设计系统与配色主题参考.md》重构）

> 权威设计系统输入：**`博客设计系统与配色主题参考.md（可直接喂给dsh）.md`**（工作区根目录）。
> v1.0 的 Q1–Q14 裁决仍有效；其中设计相关条目（Q1–Q8/Q13）被本版覆盖。后续修改须走 §0.4 变更记录并重新评审。

### 2.1 唯一风格声明

**暗色编辑风 · Editorial Glass = 玻璃拟态 × 杂志排版 × 克制动效。** 三根支柱缺一不可：

1. **玻璃拟态**：卡片 = 半透明玻璃底 + 1px 半透明描边 + 弱投影 + 背景微模糊；禁止拟物、纯扁平、粗野主义。
2. **编辑排版**：标题衬线（Serif）/ 正文无衬线（Sans）；超大标题 `--fs-display`（clamp 2.75–5.5rem）作为首页主视觉。
3. **克制动效**：全站只允许 滚动显现 / 页面过渡 / hover 微交互 + 首页 Hero 逐字显现；禁止旋转、弹跳、漂浮、无限循环。

### 2.2 风格统一铁律（10 条，违反任何一条即返工）

> **v2.1 人类裁决**：铁律 5 / 6 / 7 已解除（大胆加码）；其余 7 条是「风格统一」的地基，**不因加码而破**。

| # | 铁律 | 禁止事项 | v2.1 状态 |
| --- | --- | --- | --- |
| 1 | 唯一设计语言：玻璃拟态 + 编辑排版 | 混入拟物、粗野主义、纯扁平、新拟态 | ✅ 保持 |
| 2 | 字体对唯一：衬线标题（Fraunces）+ 无衬线正文（Inter）+ 等宽代码（JetBrains Mono）；标题字重只允许 600 / 800 | 第三种正文/标题字体 | ✅ **v2.4.2 人类裁决：回到 v1 字体对**（得意黑/MiSans 方案经评审后弃用）；一组字体对不变，Latin 三款自托管 latin 子集，中文沿用 v1 系统栈（§9.4） |
| 3 | 布局唯一：Bento 不对称网格 | 第二套卡片布局体系 | ✅ 保持 |
| 4 | 圆角唯一：16 / 12 / 8 三级 | 其他圆角值（0 圆角、20px、999 胶囊） | ✅ 保持 |
| 5 | 阴影唯一：玻璃弱投影 + 1px 半透明描边 | 硬投影、多层投影、彩色投影 | ⚠️ **解除**：允许彩色光晕（`--glow-*`）与多层投影（装置 3） |
| 6 | 动效克制：只允许 滚动显现 / 页面过渡 / hover 微交互 | 旋转、弹跳、漂浮、无限循环 | ⚠️ **解除**：允许漂浮（环境光球）、无限循环（扫光/跑马灯/呼吸灯）（装置 1/2/5）；仍禁止与语义无关的弹跳抖动 |
| 7 | 配色纪律：accent 使用面积 ≤ 全页 5% | 彩色正文（正文永远 `--text`） | ⚠️ **解除**：accent 面积不设上限（装置 1/6）；正文仍永远 `--text`（可读性不破） |
| 8 | 质感统一：全站同一层 3% 噪点纹理（SVG feTurbulence，fixed 顶层，pointer-events: none） | 局部加深 / 取消噪点 | ✅ 保持 |
| 9 | 密度分层：首页 = 个人画廊（Bento），文章页 = 安静阅读（阅读栏 max-width 68ch） | 文章页用画廊式大卡片堆叠 | ✅ 保持 |
| 10 | 组件单一来源：按钮 / 标签 / 卡片 / 导航各只有一套定义（`global.css @layer components`） | 页面内另写样式覆盖全局组件 | ✅ 保持 |

### 2.5 大胆装置清单（v2.1 · 统一性的保证）

> **大胆 ≠ 杂糅**：所有大胆手段收敛为下面 8 个装置，四套主题必须逐项实现同一装置；
> 任何装置只能由 token 派生（`tokens.css` §五），禁止页面内一次性硬编码新颜色/新动画。

| # | 装置 | 落地（token / 组件） | 统一性检查 |
| --- | --- | --- | --- |
| 1 | 渐变扫光 | `--grad-accent`（accent→accent-3→accent-2）+ `sweep` 无限往返动画；用于 txt-grad / 按钮 / 徽章 / 品牌字 / 章节数字 | 四主题都有 `--grad-accent` |
| 2 | 环境光球 + 色场 | `body` 三层主题派生径向色场 + 两枚 `blur(110px)` 光球 30s 缓漂（`--ambient-1/2/3`） | 四主题都有 `--ambient-*` |
| 3 | 渐变描边 + 光晕 | `.card/.glass-bar/.ticker/.footer` 用 padding-box/border-box 渐变描边；`--glow-soft/strong/cool` 光晕 | 四主题都有 `--grad-card` + `--glow-*` |
| 4 | 超大排印 | `--fs-numeral` `clamp(2.75rem,7vw,5.5rem)`（章节数字 01–05 / 封面字 / 时间线年份）；`--tracking-mega`。**v2.6 起 Hero 不再用 `--fs-mega`**（人类裁决「标题字太大了，不要大标题」），`--fs-mega` token 保留备用 | 结构 token 共用 |
| 5 | 跑马灯 | `.ticker`（唯一一处，首页 Hero 下）；36s 无缝滚动；hover 暂停 | 组件单一来源 |
| 6 | 色块封面 | PostCard 封面 = 主题派生的饱和渐变（`cv-0..3` 四角度变体，按分类名稳定派生） | 构造同一，仅角度/停靠不同 |
| 7 | 强玻璃 | 卡片 `blur(22px) saturate(1.6)` + 内高光 + 内部聚光（`.card::before` 径向 accent） | 结构 token 共用 |
| 8 | 强显现 | `data-reveal`：位移 30px + 微缩放 + `blur(10px)` → 归零，900ms `--ease-out` | 结构 token 共用 |

**禁止回退项**（防杂糅红线）：正文永远 `--text`；圆角永远三级；字体对永远一组；卡片布局永远 Bento；所有动效时长/缓动只从 token 取。

### 2.3 四套配色主题（切换只换颜色 token，绝不改动结构）

| 主题 | key | 明暗 | 气质 | 主强调 accent |
| --- | --- | --- | --- | --- |
| 墨金 Noir Brass（默认） | `noir-brass` | 暗 | 安静 · 奢华编辑（墨色 + 低彩度黄铜，Aesop/Kinfolk 式） | 黄铜 `#C8A45C` |
| 蓝染 Indigo Sumi | `indigo-sumi` | 暗 | 安静 · 和风冷调（日本蓝染/和服色） | 薄蓝 `#5B7FA6` |
| 纸与朱 Paper Vermilion | `paper-vermilion` | 亮 | 安静 · 暖纸感（宣纸 + 朱 + 墨） | 朱 `#A63A2B` |
| 酸柠电紫 Violet Acid | `violet-acid` | 暗 | 激进 · 冷（电紫主导 + 酸柠单点爆发） | 电紫 `#7A5CFF` |

- 切换机制：`<html data-theme="<key>">` + 顶部主题切换器（4 选 1）；`localStorage('theme')` 记忆；首访跟随 `prefers-color-scheme`（暗 → 墨金，亮 → 纸与朱）；内联首屏脚本防 FOUC，**不允许主题闪烁**。
- 无 JS 时：`:root` 即墨金，站点完全可读。
- 完整色值见 `docs/design-tokens.json → themes` 与 `src/styles/tokens.css`（1:1 镜像）。

### 2.4 个性符号使用守则（防止审美失控）

1. 单屏最多出现 **2 个**个性符号（像素徽章、终端彩蛋等）。
2. 符号色只用 `--accent`（纪念性元素）/ `--accent-2`（功能性元素）两色。
3. 符号尺寸不超过所在容器高度的 25%，不得参与主要信息层级。
4. 每个符号必须有 `aria-hidden="true"`（装饰性，不进屏幕阅读器）。

---

## 3. 设计 Token 体系（v2.0）

> 权威输入：《博客设计系统与配色主题参考.md》§三（结构）/ §四（四套主题）
> 机器可读版本：`docs/design-tokens.json`（**唯一来源**）
> 浏览器落地版本：`src/styles/tokens.css`（由 JSON 逐项镜像，命名 1:1）
> 修改流程：改 JSON → 同步 tokens.css → 提交（两步必须同一次 commit）

### 3.1 结构 Token（四套主题共用，禁止修改）

| 组 | Token 与值 |
| --- | --- |
| 字体 | `--font-display`: Fraunces（衬线显示体，自托管）→ Noto Serif SC → Songti SC → serif<br>`--font-sans`: Inter（自托管）→ Noto Sans SC → PingFang SC → Microsoft YaHei<br>`--font-mono`: JetBrains Mono（自托管）/ SFMono-Regular / Consolas |
| 字号阶梯 | `--fs-display` `clamp(2.75rem,7vw,5.5rem)`（首页 hero）· `--fs-h1` `clamp(2rem,4vw,2.75rem)` · `--fs-h2` `1.75rem` · `--fs-h3` `1.375rem` · `--fs-body` `1.0625rem` · `--fs-body-lg` `1.1875rem` · `--fs-small` `0.875rem` · `--fs-caption` `0.75rem` · `--fs-code` `0.9rem` |
| 字重 | 标题只允许 600 / 800（铁律 2） |
| 间距 | `space-1..9` = 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 px |
| 圆角 | `radius-lg` 16 · `radius-md` 12 · `radius-sm` 8（唯一三级，铁律 4） |
| 动效 | `dur-fast` 150ms · `dur-base` 300ms · `dur-slow` 600ms<br>`ease-out` `cubic-bezier(.16,1,.3,1)`（出场/显现）· `ease-in-out` `cubic-bezier(.65,0,.35,1)`（页面过渡） |
| 排版参数 | `leading-body` 1.75 · `leading-heading` 1.15 · `tracking-tight` `-0.02em`（仅大标题）· `reading-width` 68ch |
| 质感 | `noise-opacity` 0.03（全站统一噪点，SVG feTurbulence） |
| 布局（追加，非配色） | `wrap-max` 1180px · `content-max` 1120px · `nav-h` 62px · `hit-min` 44px · `glass-blur-card` 8px |

### 3.2 四套配色主题（颜色类变量）

每套主题覆盖：`--bg` `--bg-deep` `--surface` `--surface-raised` `--border` `--border-strong` `--text` `--text-secondary` `--text-muted` `--accent` `--accent-strong` `--accent-soft` `--accent-2` `--success` `--warning` `--danger` `--glass-bg` `--glass-border` `--glass-blur` `--shadow-glass`。

**v2.1 大胆层（每主题同构派生，见 tokens.css §五）**：`--accent-3`（第三强调）/ `--grad-accent` / `--grad-card` / `--glow-soft|strong|cool` / `--ambient-1|2|3` / 结构新增 `--fs-mega` `--fs-numeral` `--tracking-mega` `--border-w-strong` `--dur-reveal|ambient|sweep|ticker`。

完整色值以 `docs/design-tokens.json → themes` 与 `src/styles/tokens.css` 为准（两处 1:1，修改必须同步）。要点：

| 主题 | 底 | 强调 | 投影 |
| --- | --- | --- | --- |
| noir-brass | `#0C0C0E` / 阅读区 `#070708` | `#C8A45C`（`--accent-2: #9A6B4F`，`--accent-3: #8A4A3F`） | `0 8px 32px rgba(0,0,0,.35)` |
| indigo-sumi | `#0C1016` / `#070A0F` | `#5B7FA6`（`--accent-2: #5E8B7F`，`--accent-3: #7E9487`） | `0 8px 32px rgba(0,0,0,.32)` |
| paper-vermilion | `#F6F1E8` / `#EDE6D9` | `#A63A2B`（`--accent-2: #B0713F`，`--accent-3: #A9824E`） | `0 8px 24px rgba(60,50,40,.12)`（亮色必须减淡） |
| violet-acid | `#0A0812` / `#060510` | `#7A5CFF`（`--accent-2: #4D7CFF`，`--accent-3: #C9F04D` 酸柠单点） | `0 8px 32px rgba(0,0,0,.40)` |

**v2.2 用色纪律**：低彩度中性底（带温度，禁纯灰）+ **单一高彩度焦点** + 渐变只走相邻色相（全光谱三色互补视为返工）；正文永远 `--text`，禁止彩色正文（可读性红线）；光晕/多层投影 v2.1 起允许（`--glow-*`），禁硬投影。

### 3.3 玻璃与噪点

- **卡片**（`.card`，唯一一套）：`--surface` 底 + `1px var(--border)` 描边 + `--shadow-glass` 弱投影 + `backdrop-filter: blur(var(--glass-blur-card))`；hover → `--surface-raised` + `--border-strong`。
- **顶部导航**（`.glass-bar`，唯一一套）：`--glass-bg` + `blur(var(--glass-blur))` + 1px 底部 `--border`。
- **噪点层**（`.noise-layer`）：SVG feTurbulence data-URI，`position: fixed; inset: 0; z-index: 9999; opacity: var(--noise-opacity)`，pointer-events: none，全站唯一。
- **性能**：模糊层级 ≤ 2 层；面板面积 ≤ 45% 视口；`max-width: 860px` 以下卡片降级为不模糊（保留 surface 底色）；无装饰性动画。

### 3.4 断点与栅格

| 断点 | 布局变化 |
| --- | --- |
| `> 860px` | 顶部玻璃导航单行；Bento 6 列（feature 3×2 + standard 3×1）；Hero 区 KPI 4 列 + 终端 2 列 |
| `≤ 860px` | 导航换行两行（链接行横向滚动）；Bento 2 列；Hero 单列堆叠；主题切换器只显色点 |
| `≤ 520px` | Bento 1 列；正文 `--fs-body`；单列 |

容器：`wrap` max-width 1180px，左右 padding 24px。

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
顶部玻璃栏（fixed，全断点唯一形态）：品牌 → 首页 / 文章 / 作品 / 分类 / 标签 / 归档 / 关于 → 主题切换器（4 选 1）
移动（≤860px）：玻璃栏换行两行，链接行横向滚动；主题切换器只显色点
页脚：RSS 入口 · 版权 · 「一切皆插件」签名 · 备案（可选）
```

> v3.0 起新增 **作品**（`/works/`）一级入口（SPEC §8）。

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

#### 实践日志 journal

首页已取消精选文章模块，原文章归档继续保留。新增 `src/content/journal/**/*.md` 集合，用于实践子页和作品集；草稿不公开。

| 字段 | 类型 / 默认 | 说明 |
| --- | --- | --- |
| `title` | string，必填 | 1–100 字 |
| `description` | string / 空字符串 | 列表摘要 |
| `pubDate` | date，必填 | 日志时间 |
| `topic` | enum，必填 | editing / ai / three-d / printing / photography / programming / reporting |
| `subtopic` | string，可选 | 二级筛选标签 |
| `images` | {src, alt}[] / [] | 照片路径及替代文本 |
| `portfolio` | enum，可选 | three-d / editing / photography；选填后收录到作品集 |
| `draft` | boolean / false | true 时不生成公开页面 |

发布步骤见 `docs/JOURNAL.md`。首页栏目使用 `?section=accounts|skills|portfolio` 定位。

### 5.3 frontmatter 示例

```mdx
---
title: 搭一座个人站：从规范开始
description: 记录以 Astro 为运行时搭建个人站的过程与取舍。
pubDate: 2026-09-10
category: 工程
tags: [Astro, 设计系统, 工程实践]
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
| `BaseLayout` | 3 | 主题初始化内联脚本（四主题，防 FOUC）、ClientRouter、噪点层、全局样式装配 |
| `SeoHead` | 6 | canonical / OG / Twitter / JSON-LD |
| `Nav`（顶部玻璃栏，唯一一套） | 3 | fixed 玻璃栏 + 品牌 + 链接行（移动横向滚动）+ 主题切换器；`transition:persist` |
| `ThemeSwitcher` | 3 | 4 选 1 主题按钮（色点 + 标签），localStorage 记忆 |
| `Hero` | 3 | `--fs-display` 超大衬线标题 + 构建期逐字显现 + 终端彩蛋 + KPI 条（Bento 6 列） |
| `TerminalCard` | 3 | 签名元素：命令行彩蛋（装饰性，dots 用 success/warning/danger） |
| `Kpi` | 3 | 关键数据条（`--surface` 小格） |
| `PostCard` | 3 | 三态：`feature` / `standard` / `compact`（基于 `.card` 单一源） |
| `PostList` | 3 | Bento 不对称网格 / 列表两态 |
| `SectionHeading` | 3 | 章节序号 + 中英标题（衬线 H2，字重 800） |
| `PixelBadge` | 3 | 像素徽章（装饰性，静态 2° 倾斜非动画） |
| `LabSection` | 3 | 蓝图网格背景实验区 |
| `GlassPanel` | 4 | 废弃：卡片统一走 `.card`（铁律 10） |
| `TagPill` / `TagCloud` | 5 | 按文章数加权字号 |
| `TOC` | 5 | 岛屿：`client:idle`，滚动高亮 |
| `Prose` | 4 | Markdown 容器排版（含代码块样式，68ch 阅读栏） |
| `CopyButton` | 4 | 岛屿：`client:visible`，代码块复制 |
| `PostMeta` | 5 | 日期 / 更新日 / 阅读时长 / 分类 / 标签 |
| `Pagination` | 5 | 上一页 / 页码 / 下一页 |
| `PostNav` | 5 | 文章页上/下篇导航卡片 |
| `Timeline` | 5 | 归档时间线（年 → 月） |
| `EmptyState` | 5 | 空态：文案 + 返回入口（分类/标签/列表/归档共用） |
| `SearchModal` | 5 | 自绘 UI 调 Pagefind JS API（弃 `@pagefind/default-ui`，token-only；Ctrl/Cmd+K） |
| `Giscus` | 6 | 岛屿：`client:visible`，滚动到评论区才加载 |
| `Analytics` | 6 | Umami 脚本（`defer`，非阻塞） |
| `Footer` | 3 | RSS 入口 + 版权 + 签名（`--bg-deep`） |
| `SocialGrid` | 3 | 社交链接卡片：头像 + ID + 站点，点击外跳 |

### 6.3 Props 契约（结构组件）

> 所有组件：Props 用 TS interface 显式声明；不接收未在契约内的字段；不得在组件内直接读全局数据（数据由页面注入）。

| 组件 | Props |
| --- | --- |
| `BaseLayout` | `{ title: string; description?: string; ogType?: 'website' \| 'article'; cover?: string; noindex?: boolean; variant?: 'site' \| 'bare'; navKey?: string }` |
| `SeoHead` | `{ title: string; description: string; canonical: string; ogType: 'website' \| 'article'; image?: string; jsonLd?: Record<string, unknown> }` |
| `Nav` | `{ items: NavItem[]; activeKey?: string }` |
| `ThemeSwitcher` | 无（读 `site.ts THEMES`） |
| `Hero` | `{ kicker: string; title: string; titleAccent?: string; lead: string; metrics: KpiItem[]; terminal: TerminalLine[]; terminalTitle?: string }` |
| `TerminalCard` | `{ title?: string; lines: TerminalLine[] }` |
| `Kpi` | `{ items: KpiItem[] }` |
| `PostCard` | `{ post: PostSummary; variant?: 'feature' \| 'standard' \| 'compact' }` |
| `PostList` | `{ posts: PostSummary[]; layout?: 'bento' \| 'list' }` |
| `SectionHeading` | `{ index?: string; title: string; en?: string; lead?: string }` |
| `PixelBadge` | `{ text: string; tone?: 'accent' \| 'muted' }` |
| `LabSection` | `{ title: string; badge?: string; badgeTone?: 'accent' \| 'muted'; caption?: string }`（内容走 slot） |
| `TagCloud` | `{ tags: TagWeight[]; max?: number }` |
| `TOC` | `{ headings: TocHeading[]; minDepth?: 2; maxDepth?: 3 }` |
| `PostMeta` | `{ post: PostSummary }` |
| `Pagination` | `{ current: number; total: number; basePath: string }` |
| `Timeline` | `{ groups: ArchiveGroup[] }` |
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
export interface ThemeOption {
  key: string;           // 与 tokens.css data-theme 键一致
  label: string;
  mode: 'dark' | 'light';
  dot: string;           // 主题切换器色点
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

### 7.1 首页（个人画廊 · Bento 不对称网格）

| 区块 | 内容 | 栅格 |
| --- | --- | --- |
| Hero | kicker pill + 站点名 `h1`（`--fs-h1`，逐字显现；v2.6 起不再用巨型排印）+ lead + KPI + 终端彩蛋 | `.card card-lg`，KPI 4 列 + 终端 2 列 |
| 精选文章 | 1 个 `feature` 大卡 + 4 个 `standard` 卡 | Bento 6 列：feature 3×2，standard 3×1 |
| 实验区 Lab | 蓝图网格背景；像素徽章 / 终端彩蛋 | 整幅（section 级） |
| 最新文章 | `compact` 列表 + 「全部文章 →」（`btn-secondary`） | 单列 |
| 社交区 | 社交卡片：头像（`public/socials/<key>.*` 自动探测 → 否则首字渐变）+ `@ID` + 站点名，整卡点击 `_blank` 外跳（`rel="noopener noreferrer"`） | `auto-fill minmax(200px,1fr)` |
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
- **对比度自动审计（v3.1）**：`npm run contrast:check`（已并入 `npm run check`）从 `tokens.css` 解析四套主题的 token，按 WCAG 2.1 公式计算 40 项断言——正文/次级/弱化文字对 `--bg` 与 `--surface`（玻璃面板会提亮或压暗背景，故两者都要过）、强调色、交互描边。任何一套主题退化都会立刻失败，不依赖浏览器与人工肉眼。
  - 实测：`text/bg` 14.58~16.8:1 · `text-secondary` 6.26~7.95:1 · `text-muted` **4.61~5.09:1** · `accent` 4.55~8.3:1。

### 7.6 作品集（v3.0 新增）

**首页「作品」区**：`getFeaturedWorks(4)`，首件跨两列（bento 层次）；标题右侧「全部作品 →」。

**`/works/`**：全部作品 + 分类筛选（客户端无刷新，单行 chip，不做侧边栏多级筛选）。

**`/works/<key>/`（每件一个静态路由）**：参数条（年份 / 分类 / 软件栈 / 分工，等宽小字右对齐）→ 大图（`object-fit: contain`，**详情页不裁构图**）→ 视频类给「在原站观看」按钮 → 上一个/下一个翻页。**可分享、可被索引**——这是灯箱做不到的（灯箱丢失 URL）。

**卡片**：

| 元素 | 规格 |
| --- | --- |
| 结构 | 封面（`<a>`）+ 标题（`<a href=详情>`）两个平级链接，**不嵌套 `<a>`** |
| 封面 | 图片作品 → 本地图（自动探测 `public/works/<key>.*`）→ 缓存/直推封面 → 主题渐变占位（带 `COVER PENDING` 角标，永不裂图）。**渐变兜底层常驻在 `<img>` 下方（v3.2）**：远端封面 404/被墙时露出的是主题渐变，而不是纯黑空块 |
| 比例 | 列表卡：图片 16/9、竖屏视频 **4/5**（9/16 会让单卡高达 560px，同排参差）；详情页仍按原比例 `contain` 展示，不裁构图 |
| 角标 | 平台徽标**左上**、时长**右下**，`backdrop-filter` 玻璃底，避开封面主体（安全区内缩） |
| 悬停 | 封面 `scale(1.02)` 600ms + 播放圆环淡入 + `translateY(-2px)` + 描边提亮；**不自动播放** |
| 跨列 | **只有首页首件整行宽幅**（`.work-slot-wide`，`grid-column: 1 / -1`），其余一律单列。v3.2 修正：原先给「横屏视频」也加 `span 2`，3 列网格下多张跨列卡互相挤压、留下填不满的空洞（实测首页 4 张卡里 3 张跨列 → 网格是破的）；层次感改由封面比例与首件整行承载 |

**筛选联动**：悬停某张卡时同组其它卡 `opacity: .52` + 降饱和（纯 CSS `:has()`，零 JS）。

> 数据源与操作步骤见 **`docs/WORKS.md`**；封面抓取见 §8.4 与 `scripts/fetch-covers.mjs`。

### 7.7 首屏与社媒作品流（v3.3 新增，v3.4 改版）

**首屏是「身份条 + 平行双栏」**，删掉了原来的 KPI 数字行（篇文章 / 标签 / 分类 / 平均阅读 / 主题数）。理由：KPI 是**站点的自我统计**，第一眼看它等于什么都没看到。

```
┌─ 身份条（横贯整幅）────────────────────────────────────┐
│  pill 标签 → 站名（逐字显现，--fs-h1）→ 导语 → 主入口按钮  │
└──────────────────────────────────────────────────────┘
┌─ 01 社媒作品流（左，1fr）──────────┬─ 最新动态（右 280–340px）─┐
│  5 个账号 × 每号 4 条横向排布        │  文章 / 作品 / 社媒 混排   │
│  头像 + 账号名 + UID + 主页 →        │  最近作品缩略图（1 件）    │
│  缩略图（贴链接自动来封面）           │  终端小卡                  │
└───────────────────────────────────┴──────────────────────────┘
```

| 区域 | 规格 |
| --- | --- |
| 身份条 | v3.4 从「左栏」提为横贯整幅的一行：pill → 站名 → 导语 → 主入口（主按钮带磁吸）。**不再有 KPI 行** |
| 下半左栏 | **社媒作品流**（`SocialWorks.astro`），`minmax(0, 1fr)`；1440 下实测 768px |
| 下半右栏 | **最新动态** + 最近作品缩略图 + 终端小卡，**固定 280–340px**（1440 实测 340px）；动态是文章 / 作品 / 社媒三类混排，最多 3 条 |
| 断点 | **≤1140px 收成单栏**，右栏落到作品流下方——目的是保住「每个账号 4 条横排」不被压瘪（1024 下若强行双栏，缩略图只有约 135px） |

**社媒作品流（`SocialWorks.astro` + `src/config/accounts.ts`）**：

- **5 个账号 × 每个账号 4 条作品，行内横向排布**（桌面 `repeat(4, 1fr)`；≤900px 转 2 列）。账号行头部 = 头像 + 账号名 + 标识（UID / 抖音号）+ 说明 + 「主页 →」。
- **缩略图零手工**：完全复用作品集的封面管线（§7.6 / §8.4.1）——贴一个视频链接，封面由 `scripts/fetch-covers.mjs` 抓取或直推；抓不到时露主题渐变（`cv-N` 常驻底层，v3.2 起的规则）。
- **空坑位显式占位**：数据源里 `work: null` 的坑位渲染成虚线「待填」块（序号 + 提示），**不假装有内容**。5 个账号的版式因此可以立刻看到效果，你只要把真实链接贴进 `src/config/accounts.ts` 就替换掉了。
- **头像自动探测**：`public/socials/<key>.jpg|png|webp|avif|svg` 存在即用（构建期 `existsSync`），否则用主题渐变 + 首字兜底；放文件无需改代码。
- **原「社交链接」卡片区从首页移除**（同一批账号不再出现两次）；`/about/` 仍保留 `SocialGrid` 卡片墙。
- 悬停语言与作品区一致：封面 `scale(1.02)` + `translateY(-2px)` + 同组其它条目轻微退让（`:has()`，零 JS）。

---

## 8. 交互与动效规范（v2.1：大胆加码，铁律 6 解除）

> 允许：滚动显现（强显现）、页面过渡、hover 微交互、Hero 逐字显现、**无限循环**（扫光/跑马灯/环境光球/呼吸灯）。
> 仍禁止：与语义无关的弹跳抖动；所有动效时长/缓动只从 token 取（统一性红线）。

### 8.1 动效清单（唯一）

| 动效 | 技术 | 规格 |
| --- | --- | --- |
| Hero 逐字显现 | 构建期拆字 + CSS stagger（`--char-delay`，40ms 步进，封顶 620ms） | 零 JS、不阻塞 LCP；强调段走渐变扫光（装置 1） |
| 滚动显现（装置 8） | `.js [data-reveal]` + IntersectionObserver | 位移 30px + scale(.985) + `blur(10px)` → 归零，`--dur-reveal` 900ms `--ease-out`；无 JS 直接可见 |
| 页面过渡 | Astro `<ClientRouter />` + View Transitions CSS | `--dur-base`，`--ease-in-out`/`--ease-out`；顶部导航 `transition:persist` |
| 扫光（装置 1） | `.txt-grad` / `.btn-primary` / 品牌字 背景位置往返 | `--dur-sweep` 9s 无限交替 |
| 环境光球（装置 2） | `body::before/::after` | `blur(110px)`，`--dur-ambient` 30s 无限交替 |
| 跑马灯（装置 5） | `.ticker` | `--dur-ticker` 36s 线性无限，hover 暂停 |
| hover 微交互 | 纯 CSS | 卡片：`translateY(-2px)` + 描边提亮 + 光晕强化；链接/标签变色 |

> **v3.0 修订（调研结论）**：hover 位移从 4px 收紧到 **-2px**、缓动统一用 `--ease-ui: cubic-bezier(.2,.8,.2,1)`、**禁止 overshoot/spring**（`--ease-spring` 已删除未使用）；交互时长锁 120–300ms。缩放仅用于封面（最大 `scale(1.02)`，600ms）——不做卡片整体放大/晃动。

### 8.2 View Transitions

- 渐进增强：`<ClientRouter />` 在浏览器支持 View Transitions API 时生效，不支持时**直接普通导航**，内容不依赖过渡渲染。
- 过渡期间禁止布局跳动（图片必须有宽高）。
- `prefers-reduced-motion: reduce`：过渡动画归零，页面瞬时切换。
- **换页不重播首屏（v3.0）**：`astro:after-swap` 时给 `<html>` 打 `data-nav`，`initReveal()` 对首屏（`top < innerHeight`）元素直接定稿 `is-in`；`html[data-nav] .side-card/.char` 关闭入场动画。这消除了「每次点导航都重新演一遍」的廉价感，是性价比最高的一条。
- **持久元素**：跑马灯 `Ticker` 带 `transition:persist="ticker"`，跨页不重启滚动；环境光球是 `body::before/::after`（非 DOM），本就不重启。

### 8.3 GSAP（不引入，v2.0 决策）

- 上述四种动效全部以原生 CSS + 内联脚本实现（合计 < 2KB gzip），**不引入 gsap**，守住首页 JS ≤ 20KB 预算。
- 若阶段 4 评审后需要更复杂的滚动叙事，再按 §8.3（旧）约束按需引入：~60KB 只能按需加载、不阻塞 LCP、ScrollTrigger `once` 语义。

### 8.4 微交互规范

| 交互 | 规格 |
| --- | --- |
| 卡片 hover | `translateY(-2px)` + 背景 `--surface → --surface-raised` + 边框 `--border → --border-strong`，`--dur-fast`（`--ease-ui`） |
| 按钮 hover | 主：`--accent → --accent-strong`；次：加 `--accent-soft` 底，`--dur-fast` |
| 链接 | 下划线色 `--accent-2` → hover `--accent-strong`，`--dur-fast` |
| 主题切换 | 点击即时切换 + localStorage，无动画 |
| **spotlight（v3.0）** | 指向卡片时跟随鼠标的径向高光：JS 逐卡绑定 `pointermove` → rAF 合并 → 写 `--mx/--my`；仅 `(hover: hover) and (pointer: fine)` 且非 reduced-motion 启用；矩形在 `pointerenter` 缓存，避免反复 layout |
| **磁吸按钮（v3.0）** | `[data-magnet]`：指针跟随，位移**上限 10px**（乘数 0.3），rAF + lerp(0.16) 插值；**跟随期间 `transition: none`**（否则二次延迟），离开后 420ms `cubic-bezier(.22,1,.36,1)` 缓回；`will-change` 进入时加、离开 320ms 后移除；仅精确指针且非 reduced-motion |
| **共享元素过渡（v3.0）** | 作品封面 `transition:name="cover-<key>"` 在卡片与详情页同名 → 点进详情时封面平滑形变（View Transitions 原生能力，零 JS） |
| **图片淡入（v3.0）** | `.js img[data-fade]` 初始 `opacity: 0`，`load`/`error` 后加 `is-loaded` 淡入 `--dur-base`；**无 JS 时始终可见**（不会白屏） |
| **封面兜底（v3.0）** | ① YouTube `maxresdefault` 缺失时**返回 HTTP 200 的 120×90 灰图而非 404** → 用 `naturalWidth <= 120` 判定换 `hqdefault`；② `error` 事件兜底；③ 再失败加 `is-broken` 隐藏裂图露出容器底色 |
| **筛选重排（v3.0）** | 客户端按 `data-cat` 切 `hidden`，重新出现的卡片加 `is-pop` 播 480ms `work-in`，560ms 后由 JS 摘除 |

### 8.4.1 视频封面管线（v3.0）

- **构建零网络**：`astro build` 只读 `src/data/video-covers.json`；抓取由 `npm run covers` 独立预热 —— 可离线构建、可复现、不受第三方站点抽风影响。
- **本地化下载**：抓到后**下载进 `public/covers/<key>.<ext>`**（缓存值写本地路径），彻底摆脱防盗链与 CDN 抖动；下载失败自动退回远端直链并提示。
- **YouTube 零请求直推**：解析 ID → `i.ytimg.com/vi/<id>/maxresdefault.jpg`，缺失时用 `naturalWidth <= 120` 判定换 `hqdefault`。
- **哔哩哔哩**：`api.bilibili.com/x/web-interface/view`（**必须带浏览器 UA**，否则可能 `-412`）→ `data.pic` **先剥掉任意 `@…` 后缀**再加 `@672w_378h_1c.webp`；展示时 `referrerpolicy="no-referrer"`。
- **抖音 / 其它**：跟随跳转抓 `og:image`（抖音需真实 Cookie + 签名，**不足以做默认方案**，失败即兜底；最稳是手动填 `cover`）。
- **兜底**：主题渐变封面 + `COVER PENDING` 角标，**永不裂图、绝不阻塞构建**。操作见 `docs/WORKS.md`。

### 8.5 无障碍与降级

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .js [data-reveal], .js .char { opacity: 1 !important; transform: none !important; animation: none !important; transition: none !important; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
  ::view-transition-old(root), ::view-transition-new(root) { animation: none !important; }
}
```

- `prefers-reduced-motion: reduce` 下：显现/逐字/过渡全部退化为瞬时；无 JS 时内容直接可见（`data-reveal` 初始不隐藏）。
- 键盘：`Ctrl/Cmd+K` 搜索（阶段 6）、`Esc` 关闭弹层、`Tab` 顺序与视觉顺序一致、弹层需焦点陷阱。

---

## 9. 第三方集成契约

### 9.0 RSS / SEO（v2.4 已落地）

- **RSS 2.0**：`src/pages/rss.xml.ts`（@astrojs/rss）——`/rss.xml`，含 title/description/language/分类标签/发布时间；`SITE.url` 未替换前 link 指向占位域（部署时随 `SITE.url` 一并修正）。页脚「RSS」入口已接。
- **Sitemap**：@astrojs/sitemap（`/sitemap-index.xml`），随 `site` 配置生成。
- **canonical / OG / Twitter Card**：BaseLayout 统一输出（`og:type/article|website`、`og:url`、`og:site_name`、`og:locale`、`twitter:card`）。
- **JSON-LD**：`WebSite` + `Person`（作者）@graph，全站注入。
- **robots**：`noindex` 时输出 `noindex, nofollow`（404 页）。

### 9.1 Pagefind 搜索

- 构建钩子：`astro build` 后执行 `pagefind --site dist`（`package.json` 的 `build` 脚本串联）。
- UI（v2.3 裁决）：**自绘 UI**（`SearchModal` 组件，token-only），动态 `import('/pagefind/pagefind.js')` 调 Pagefind JS API；**弃用 `@pagefind/default-ui`**——第三方 CSS 违反铁律 10（组件单一来源）与 token-only 纪律。触发：导航「⌕ 搜索」按钮 + `Ctrl/Cmd+K`；↑↓ 选择、Enter 打开、Esc 关闭。
- 索引：仅索引正文与标题；`data-pagefind-ignore` 标记导航/页脚/评论区。
- 中文：`pagefind` 自带 WASM 分词（zh-cn 无词干化，命中不受影响），构建后验证中文片段入索引（DoD 项，已验证）。

### 9.2 Giscus 评论（鉴权说明）

| 项 | 值 |
| --- | --- |
| 仓库（Q10 已提供） | `LIIINHIGH/my-blog`（https://github.com/LIIINHIGH/my-blog · public + Discussions 已开启） |
| 前置条件 | 仓库 **public** + 开启 **Discussions** + 安装 **giscus GitHub App**（App 授权在首次有人访问评论区时由浏览器引导，无需手动装） |
| 配置来源 | `src/config/site.ts` 的 `GISCUS`：`repo / repoId / category / categoryId`；**ID 非密钥**，可入库 |
| ⚠️ 待补齐 | `repoId` / `categoryId` 需 GitHub API 生成（本开发环境无法访问 api.github.com）：打开 giscus.app 填仓库选分类复制即可，或见 site.ts 注释中的 curl 命令 |
| 渲染 | `Giscus.astro`：`GISCUS_READY`（ID 未补前整块不渲染，避免控制台报错）；滚动接近评论区才注入 client.js（IntersectionObserver，不阻塞首屏） |
| 映射 | `mapping="pathname"`（文章 URL 即 discussion 标题） |
| 鉴权 | 读者用 **GitHub 账号**登录后评论；站点不需要任何 token/secret，浏览器端不携带凭据 |
| 数据归属 | 评论存于仓库 Discussions，可导出、可迁移 |
| 加载 | 滚动接近评论区（IntersectionObserver rootMargin 400px）才注入 client.js，避免阻塞首屏 |
| 主题 | 通过 `postMessage` 跟随站点 `data-theme` 切换（暗 `dark_dimmed` / 亮 `light`） |
| 待办 | `repoId` / `categoryId` 补齐（giscus.app 或 site.ts 注释中的 curl 命令） |

### 9.3 Umami 分析

- 脚本：`<script defer data-website-id="..." src="https://<umami-host>/script.js">`。
- 隐私：无 Cookie、不采集个人数据 → **不需要 Cookie 弹窗**。
- 加载：`defer`，且仅在 `import.meta.env.PROD` 注入，开发环境不上报。
- **落地（v2.5）**：BaseLayout 中 `{import.meta.env.PROD && ANALYTICS_READY && <script is:inline defer src=... data-website-id=...>}`；`ANALYTICS_READY`（`src/config/site.ts`）在 websiteId/host 未填时**完全不注入**，控制台零报错；填入即上线（步骤见 docs/DEPLOY.md §4）。

### 9.4 字体加载策略（v2.4.2 裁决：v1 字体对 + 自托管 Latin 子集）

**v2.4 曾按「得意黑 + MiSans + JetBrains Mono 全部自托管子集化」落地；v2.4.2 人类评审结论：「字体换回一开始那套，以前那版比较好」→ 恢复 v1 字体对。**

**当前方案（v2.4.2）**：
- 字体对：标题 `Fraunces`（衬线显示体，可变 standard 轴 = wght + opsz，大字号自动光学尺寸）· 正文 `Inter`（可变 wght）· 代码 `JetBrains Mono`（可变 wght）。
- 自托管范围：**Latin 三款**走 `scripts/prepare-fonts.mjs` 从 `@fontsource-variable/*` 官方包复制 latin 子集到 `public/fonts/`，`src/styles/fonts.css` 声明 `@font-face`（`font-display: swap`，`font-weight: 100 900` 覆盖区间 → 600/800 用真字重不做合成加粗）。**合计 ≈152 KB**。
- 中文：**不设 webfont**，回到 v1 系统栈 —— 标题 `Noto Serif SC → Songti SC → serif`（中文自动落到系统衬线，即 v1 观感），正文 `Noto Sans SC → PingFang SC → Microsoft YaHei`。零额外下载，跨平台观感随系统（与 v1 一致）。
- 构建钩子：`npm run build` 首步执行 `node scripts/prepare-fonts.mjs`（幂等复制）。
- 禁则：**任何 @import / `<link>` 不得指向 fonts.googleapis.com / fonts.gstatic.com / 任何第三方字体 CDN**。
- **可选升级（未采纳，留档）**：若希望中文也跨设备一致，可加自托管中文 webfont —— 装 `subset-font`（devDep）+ 完整中文字体源（如 `@fontpkg/mi-sans` 全量 otf），在 `prepare-fonts.mjs` 的 JOBS 里加一条 subset 任务（构建期按站点实际用字产出 woff2，历史实现见 commit `6b09f6d`）；代价是每个中文 webfont ≈100–250 KB。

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
- **保底纪律**：每次切片前先 commit 当前可运行状态；出问题可回滚。

### 10.4 CI/CD（Cloudflare Pages）

| 项 | 值 |
| --- | --- |
| 构建命令 | `npm run build` = `prepare-fonts`（自托管字体装配）→ `astro build` → `pagefind --site dist`（中文搜索索引） |
| 输出目录 | `dist`（`wrangler.toml` 已声明 `pages_build_output_dir`） |
| Node 版本 | 22+（`.nvmrc` = 22；Cloudflare Pages 读 `.nvmrc` 或 `NODE_VERSION` 环境变量） |
| 触发 | `main` 推送 → 生产；PR → 预览部署 |
| 环境变量 | 无需密钥；`NODE_VERSION` = `22`（可选） |
| 域名 | ✅ `my-blog-8j6.pages.dev`（真实，已替换占位；sitemap/RSS/canonical/robots 自动跟随）|
| 回滚 | Cloudflare Pages 的 deployment 回滚 + Git revert 双保险 |
| 操作手册 | **docs/DEPLOY.md**（Git 集成步骤、Giscus/Umami 补齐、部署后自检清单） |

### 10.5 本机环境事实（实测，2026-09-10）

| 项 | 值 / 结论 |
| --- | --- |
| Node | `v26.4.0` |
| npm 版本 | 11.17.0（脚本 `npm.ps1` 被执行策略拦截） |
| **调用方式** | 必须用 **`npm.cmd`**，不能直接写 `npm`（PowerShell `Set-ExecutionPolicy` 未放开） |
| npm 缓存 | 默认使用本机 npm 缓存；受限环境可重定向到工作区临时目录 |
| 工作区 | 工程根目录；开发工具文件权限需 ≥ Workspace Write |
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
| 4 | 样式与动效 | 玻璃拟态面板 / View Transitions / 滚动显现 / hover 微交互统一 / Hero 逐字显现（原生实现，§8.3） | 1–2 人天 |
| 5 | 内容系统 | 内容集合全量页面（列表/详情/分类/标签/归档/关于）+ TOC + Pagefind | 1 人天 |
| 6 | 增强功能 | Giscus / Umami / RSS / sitemap / OG / JSON-LD / 字体子集化决策 | 1 人天 |
| 7 | 部署验收 | Cloudflare Pages 上线 + Lighthouse + E2E 断言 + 回滚演练 | 0.5–1 人天 |

总量 ≈ 6–9 人天；视觉迭代占 50% 以上。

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
| P3-1 | `BaseLayout`（双变体 + 四主题初始化 + 噪点层） + 全局样式装配 | 阶段 2 |
| P3-2 | `Nav`（顶部玻璃栏，唯一一套）+ `ThemeSwitcher`（4 选 1） | P3-1 |
| P3-3 | `SectionHeading` + `Kpi` + `TerminalCard` + `PixelBadge` + `LabSection` | P3-1 |
| P3-4 | `Hero`（`--fs-display` + 构建期逐字显现 + Bento） | P3-3 |
| P3-5 | `PostCard`（三态，基于 `.card`）+ `PostList`（Bento/列表）+ `SocialGrid` + `TagCloud` | P3-1 |
| P3-6 | 首页接真实内容集合数据（含社交区、标签云） | P3-4、P3-5 |
| P4-1 | View Transitions 全站接入（ClientRouter + CSS + `transition:persist`） | 阶段 3 |
| P4-2 | 滚动显现（data-reveal + IO）+ Hero 逐字显现（构建期拆字） | P4-1 |
| P4-3 | 微交互统一验收 + `prefers-reduced-motion` 降级核对 | P4-2 |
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
| Q7 | **字体策略** | ~~阶段 6 决定~~ → **v2.4 已裁决**：得意黑标题 + MiSans 正文 + JetBrains Mono 代码，**自托管并子集化，禁 Google Fonts** | ① 第三方 CDN（否）② 恒用系统栈（否） | §9.4、§10.6 性能预算 |
| Q8 | **动效强度** | v2.0 生效：三类克制动效 + Hero 逐字显现（原生实现，不引 gsap，§8） | ① 只保留 CSS 微交互（最轻） ② 评审后需要更复杂滚动叙事再按 §8.3 引入 gsap | §8、P4-* |
| Q9 | **站点身份信息** | ✅ **已提供（2026-09-10）**：站点名 **「GuGuの个人站」（v3.4 由「这人谁啊」更名）**、作者「谷天骁」、域名 = **`my-blog-8j6.pages.dev`**（真实，已替换占位）；**社交账号（v2.6）**：哔哩哔哩「吉吉国民道理」+ 抖音「紫色尖刺（啵啵骇灾）」「喵酱（特效团）」「哈夫克小虫」——抖音主页链接与头像待人类补（见 v2.6 行） | — | `src/config/site.ts`、SEO、RSS、`public/socials/` |
| Q10 | **Giscus 仓库** | ✅ **已提供（2026-09-10）**：`LIIINHIGH/my-blog`（public + Discussions 已开启）；**仅剩 repoId/categoryId 待补齐**（需 GitHub API，见 §9.2 / site.ts 注释） | — | §9.2、P6-* |
| Q11 | **分析服务** | ✅ **已裁决（2026-09-10）**：Umami，**先放占位符，统计脚本后补**（上线后提供 Tracking ID 即注入） | ① Plausible 云 ② 暂不接 | §9.3、P6-* |
| Q12 | **部署目标** | Cloudflare Pages | ① GitHub Pages（最省事） ② VPS 自托管 | §10.4、P7-* |
| Q13 | **内容语言** | 简中单语 | ① 中英双语（+i18n 路由，工作量 +1 人天） | §4、§5.2 |
| Q14 | **分类体系** | 先用 `随笔 / 工程 / 设计 / 读书` 四类 | 人类自定义 | §5.2 默认值、导航 |

---

## 13. 风险与对策（本项目具体化）

| 风险 | 等级 | 本项目对策 |
| --- | --- | --- |
| 开发工具破坏性变更 | 高 | 锁定依赖版本（不用 `@latest`）；每阶段 tag；升级前先分支验证 |
| 第三方插件质量参差 | 中 | 一次只装一个，装完验证再启用；先审源码；优先维护活跃的工具 |
| 视觉判断偏差 | 中 | 建立多视口截图闭环；审美最终由站点所有者裁决 |
| 长任务 token 成本 | 中 | 按 §11.3 切片（每轮 1–2 个组件）；规范驱动减少返工；长阶段分会话执行 |
| 玻璃拟态性能 | 低 | 模糊 ≤ 2 层、面积受限、移动端降级为实色（§3.4） |
| View Transitions 兼容 | 低 | 渐进增强，检测 API 后降级为普通导航（§8.2） |
| Tailwind v4 CSS-first 心智 | 低 | token 只在 `tokens.css` 定义一次，组件用变量；不写 `tailwind.config.js` |
| TypeScript 7 与工具链兼容 | 低 | **已解决**（2026-09-10）：`@astrojs/check` peer 要求 ^5\|\|^6，锁定 typescript **6.0.3**；schema 改用 `astro/zod` 消除弃用 hint |

---

## 14. 参考

- 技术设计文档：架构、选型与七阶段路线图
- 技术栈选型数据（框架/样式/动效/内容/部署/增强）：`个人博客技术栈选型调研报告（补充）.html`
- 工具可行性：插件清单、工作流与风险
- **设计系统（权威输入，v2.0 依据）**：`docs/design-system-reference.md`
- 上游官方：Astro / Tailwind CSS / Pagefind / Giscus / Umami / Cloudflare Pages 官方文档（链接见上述 HTML §9 / §sources）

---

**当前进度**：阶段 1–2 完成（tag `spec-v1`）→ 阶段 3 完成 + 设计系统 v2.0/v2.1/v2.2 落地（8 项装置 + 四主题：墨金/蓝染/纸与朱/酸柠电紫）→ 阶段 4 动效就绪（ClientRouter、强显现、逐字显现、无限循环装置、reduced-motion 降级）→ **阶段 5 内容系统全量路由完成**（列表/分页/文章详情 TOC+PostNav/分类/标签/归档/关于 + Pagefind 搜索；19 页零错误，`astro check` 0/0/0）→ **阶段 6 首轮完成（v2.4）**：站点身份（这人谁啊 · 谷天骁 · pages.dev 占位）、自托管子集化字体（得意黑/MiSans/JetBrains Mono）、RSS 2.0、canonical/OG/JSON-LD、Giscus 框架（待 repoId/categoryId）、Umami 占位（后补）→ 待人类补齐 Giscus 双 ID + 社交链接后收尾阶段 6，进入阶段 7（部署 + Lighthouse）。
