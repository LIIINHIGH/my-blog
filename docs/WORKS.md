# 作品集使用手册（/works/）

作品的**唯一数据源**是 `src/config/works.ts`。加一件作品 = 加一条数据（+ 可选的一张图）。

> 另有 **首页「社媒作品流」**（v3.3）：按**账号**组织，见本文 §6。

## 1. 加图片作品（最简单的路径）

1. 把图片放进 `public/works/`，**文件名 = 这条作品的 `key`**：

```
public/works/rainy-street-lumen.jpg     ← key: 'rainy-street-lumen'
```

2. 在 `src/config/works.ts` 里加一条：

```ts
{
  key: 'rainy-street-lumen',        // 必须与文件名一致（自动探测靠它）
  title: '雨夜街景 · Lumen 全动态光照',
  kind: 'image',
  desc: '一句话说明（列表卡显示 2 行，详情页全文）',
  year: 2026,
  category: '场景',                  // 分类 = 筛选按钮
  tools: ['Unreal Engine 5', 'Blender'],
  role: '独立完成（场景 / 灯光 / 后期）',
  ratio: '16/9',                    // 可选：16/9 · 4/3 · 1/1 · 9/16 · 21/9
}
```

支持的扩展名：`.jpg` `.jpeg` `.png` `.webp` `.avif` `.svg`（按这个顺序探测，命中即用）。
另外也支持 `<key>-cover.jpg`（专门给卡片用的裁切版）。

> 图片不存在时**不会裂图**：卡片和详情页显示主题渐变占位 + 提示该放哪个文件。所以你可以先写数据、后补图。

**建议规格**：列表卡按 16:9 或 4:3 裁切显示；详情页用 `object-fit: contain` **不裁构图**，长边 1600–2560px、单文件 < 800KB 即可（详情页大图不压缩）。

## 2. 加视频作品（自动抓封面）

```ts
{
  key: 'niagara-burst',
  title: 'Niagara 特效 · 能量爆裂循环',
  kind: 'video',
  desc: '……',
  year: 2026,
  category: '特效',
  tools: ['Unreal Engine 5', 'Niagara'],
  video: 'https://www.bilibili.com/video/BV1CCy7YkEvm',   // 粘链接就行
  duration: '0:42',        // 可选，右下角时长徽标
  vertical: true,          // 抖音竖屏才写；横屏省略
}
```

然后抓封面：

```powershell
npm run covers            # 只补缺失的
npm run covers -- --force # 全部重抓
npm run covers -- --dry   # 只看会抓什么
```

结果写进 `src/data/video-covers.json`（**提交进仓库**，构建时零网络请求）。

### 封面是怎么来的

| 平台 | 方式 | 说明 |
| --- | --- | --- |
| **YouTube** | **零请求直推** | 从链接解析 ID → `i.ytimg.com/vi/<id>/maxresdefault.jpg`；**该尺寸缺失时 YouTube 返回的是 HTTP 200 的 120×90 灰图（不是 404）**，组件按 `naturalWidth <= 120` 判定并自动换 `hqdefault` |
| **哔哩哔哩** | 抓 API | `api.bilibili.com/x/web-interface/view?bvid=…`（**必须带浏览器 UA**，否则可能 `-412`）→ `data.pic` 先剥掉旧 `@…` 后缀再加 `@672w_378h_1c.webp` 拿压缩 WebP；展示时带 `referrerpolicy="no-referrer"` 绕过防盗链 |
| **抖音** | 抓 og:image | 短链跟随跳转后解析 `og:image`；**抖音风控需真实 Cookie + 签名，不足以做默认方案**——最稳是手动填 `cover` |
| **其它** | 抓 og:image | 通用兜底 |
| **抓不到** | 主题渐变封面 | 显示「COVER PENDING」角标，**不影响构建**，永不裂图 |

**本地化**：抓到后脚本会把图片**下载进 `public/covers/<key>.<ext>`**，缓存里写本地路径——彻底摆脱防盗链与 CDN 抖动，页面也不再有第三方运行时请求。下载失败会自动退回远端直链。

想完全掌控：直接写 `cover: '/works/xxx.jpg'`（本地）或远端 URL，优先级最高。

> 构建（`npm run build`）**从不发网络请求**——封面只读缓存文件。所以构建可离线、可复现、不会因为第三方站点抽风而失败。

## 3. 首页与详情页

- 首页「作品」区：取 `featured: true` 优先，共 4 件（`getFeaturedWorks(4)`）；首件跨两列。
- `/works/`：全部作品 + 分类筛选（客户端，无刷新）。
- `/works/<key>/`：详情页——参数条（年份 / 分类 / 软件栈 / 分工）、大图（不裁）、原站观看按钮、上一个/下一个翻页。**每件作品一个可分享、可被搜索引擎索引的 URL**。

## 4. 版式规则（照做就不廉价）

- 卡片：1px 描边 + 12px 圆角，**不用阴影堆叠**；悬停只做 `translateY(-2px)` + 描边提亮 + 封面 1.02 倍慢速放大。
- 角标：平台标左上、时长右下，都带 `backdrop-filter` 玻璃底，自动避开封面主体。
- 视频卡**不自动播放**：多个静音预览同屏 = 灾难。
- **跨列只在首页首件**（整行宽幅）；其余一律单列。原先给横屏视频也加跨列，3 列网格下会互相挤压留出空洞（v3.2 实测修掉）。
- 悬停一张卡时同组其它卡降透明度（纯 CSS `:has()`），这是「联动」而不是「花哨」。

## 6. 首页「社媒作品流」（按账号，v3.3）

数据源是 **`src/config/accounts.ts`**——5 个账号，每个账号**固定 4 个坑位**，行内横向排布。

```ts
{
  key: 'bilibili-jiji',                          // 同时是头像文件名
  platform: 'bilibili',
  displayName: '吉吉国民道理',
  handle: 'UID 75797102',
  url: 'https://space.bilibili.com/75797102',    // 账号主页
  gradient: 'linear-gradient(...)',              // 无头像文件时的兜底渐变
  note: '哔哩哔哩主频道 · 长视频与特效拆解',
  slots: [
    { work: { key: 'niagara-burst', title: '…', kind: 'video', year: 2026,
              duration: '3:24', video: 'https://www.bilibili.com/video/BV…',
              platform: 'bilibili' } },          // 有 work → 自动出缩略图
    { work: null, hint: '贴 B 站链接' },          // 没 work → 虚线「待填」块
  ],
}
```

- **贴链接就来封面**：只要能解析出平台 + 视频 ID（B站 `BV…`、YouTube `v=`、抖音链接），
  跑 `npm.cmd run covers` 就会缓存/下载缩略图；抓不到时露主题渐变（不会裂图、不会黑块）。
- **头像**：丢进 `public/socials/<key>.jpg`（png / webp / avif / svg 同样认），构建期自动探测，**不用改代码**。
- **空坑位是有意的**：`work: null` 渲染成虚线占位块 + 提示文字，比拿假数据撑满更诚实，也让你一眼看到还差几条。
- 加第 6 个账号：往 `ACCOUNTS` 里追加一项，版式自适应（桌面 4 列，≤900px 转 2 列）。
