# 博客设计系统与配色主题参考（给 dsh 的规范输入）

> 用途：作为 dsh 建站时的设计规范参考。dsh 应严格按本文件实现，风格统一是最高优先级——**一套设计语言、四套配色主题，切换主题只换颜色 token，绝不改动结构**。

---

## 一、设计风格声明（唯一风格，禁止杂糅）

**风格：暗色编辑风 · Editorial Glass（玻璃拟态 × 杂志排版 × 克制动效）**

三根支柱，缺一不可：

1. **玻璃拟态**：卡片 = 半透明玻璃底 + 1px 半透明描边 + 弱投影 + 背景微模糊。禁止拟物、禁止纯扁平、禁止粗野主义元素。
2. **编辑排版**：标题用衬线体（Serif），正文用无衬线体（Sans），超大标题（80–120px 区间）作为首页主视觉；内容向印刷杂志看齐。
3. **克制动效**：全站只允许三种动效（滚动显现、页面过渡、hover 微交互）。禁止旋转、弹跳、漂浮、无限循环等装饰性动画。

---

## 二、风格统一铁律（10 条，违反任何一条即返工）

| # | 铁律 | 禁止事项 |
|---|------|---------|
| 1 | 唯一设计语言：玻璃拟态 + 编辑排版 | 禁止混入拟物、粗野主义、纯扁平、新拟态 |
| 2 | 字体对唯一：衬线标题 + 无衬线正文 + 等宽代码 | 禁止第三种正文/标题字体；标题字重只允许 600 / 800 |
| 3 | 布局唯一：Bento 不对称网格 | 禁止出现第二套卡片布局体系 |
| 4 | 圆角唯一：16 / 12 / 8 三级 | 禁止其他圆角值（0 圆角、20px 等） |
| 5 | 阴影唯一：玻璃弱投影 + 1px 半透明描边 | 禁止硬投影、多层投影、彩色投影 |
| 6 | 动效克制：只允许滚动显现 / 页面过渡 / hover 微交互 | 禁止旋转、弹跳、漂浮、无限循环 |
| 7 | 配色纪律：accent 使用面积 ≤ 全页 5% | 正文永远用 --text 色，禁止彩色正文 |
| 8 | 质感统一：全站同一层 3% 噪点纹理 | 禁止局部加深/取消噪点 |
| 9 | 密度分层：首页=个人画廊，文章页=安静阅读（阅读栏 max-width 68ch） | 禁止文章页用画廊式大卡片堆叠 |
| 10 | 组件单一来源：按钮/标签/卡片/导航各只有一套定义 | 禁止在页面内另写样式覆盖全局组件 |

---

## 三、结构设计 Token（四套主题共用，禁止修改）

```css
:root {
  /* ===== 字体 ===== */
  --font-serif: "Fraunces", "Noto Serif SC", "Songti SC", serif;
  --font-sans: "Inter", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif;
  --font-mono: "JetBrains Mono", "SFMono-Regular", Consolas, monospace;

  /* ===== 字号阶梯 ===== */
  --fs-display: clamp(2.75rem, 7vw, 5.5rem);  /* 首页 hero 标题 */
  --fs-h1: clamp(2rem, 4vw, 2.75rem);
  --fs-h2: 1.75rem;
  --fs-h3: 1.375rem;
  --fs-body: 1.0625rem;      /* 正文，行高 1.75 */
  --fs-body-lg: 1.1875rem;
  --fs-small: 0.875rem;
  --fs-caption: 0.75rem;
  --fs-code: 0.9rem;

  /* ===== 间距 ===== */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px; --space-9: 96px;

  /* ===== 圆角（唯一三级） ===== */
  --radius-lg: 16px;   /* 大卡片、弹层 */
  --radius-md: 12px;   /* 常规卡片、输入框 */
  --radius-sm: 8px;    /* 按钮、标签、小元素 */

  /* ===== 动效（三种，统一时长与缓动） ===== */
  --dur-fast: 150ms;
  --dur-base: 300ms;
  --dur-slow: 600ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);       /* 出场/显现 */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);   /* 页面过渡 */

  /* ===== 排版参数 ===== */
  --leading-body: 1.75;
  --leading-heading: 1.15;
  --tracking-tight: -0.02em;   /* 仅大标题使用 */
  --reading-width: 68ch;       /* 文章阅读栏最大宽 */

  /* ===== 质感 ===== */
  --noise-opacity: 0.03;       /* 全站统一噪点强度，SVG feTurbulence 实现 */
}
```

---

## 四、四套配色主题（主题切换只改颜色，不改结构）

切换机制：`<html data-theme="amber-dusk">`，CSS 变量覆盖；默认跟随系统 `prefers-color-scheme`，用户选择存 `localStorage`。

### 主题 1 · 琥珀暮色 Amber Dusk（主推荐 · 暗 · 温暖编辑感）

> 深蓝灰底 + 琥珀金点缀，像深夜台灯下的老杂志。默认主题。

```css
:root, :root[data-theme="amber-dusk"] {
  --bg: #0B1220;              /* 页面底 · 深蓝灰 */
  --bg-deep: #070C16;         /* 页脚/文章阅读区 · 更深的墨蓝 */
  --surface: rgba(255,255,255,0.04);    /* 玻璃卡片底 */
  --surface-raised: rgba(255,255,255,0.07); /* 悬浮/弹层 */
  --border: rgba(255,255,255,0.08);     /* 常规描边 */
  --border-strong: rgba(229,182,92,0.35); /* 强调描边（当前文章、聚焦） */
  --text: #E9EEF7;            /* 主文字 */
  --text-secondary: #93A6C4;  /* 次级文字 */
  --text-muted: #5E6F8F;      /* 弱化文字/元信息 */
  --accent: #E5B65C;          /* 琥珀金 · 主强调色 */
  --accent-strong: #F0C87E;   /* 高亮态/hover */
  --accent-soft: rgba(229,182,92,0.12); /* 强调色淡底（标签底） */
  --accent-2: #2DD4BF;        /* 青色 · 辅助强调（链接 hover 等，≤1% 面积） */
  --success: #34D399; --warning: #F59E0B; --danger: #F87171;
  --glass-bg: rgba(255,255,255,0.05);   /* 玻璃特效底色 */
  --glass-border: rgba(255,255,255,0.10);
  --glass-blur: 16px;
  --shadow-glass: 0 8px 32px rgba(0,0,0,0.25);
}
```

### 主题 2 · 玄青 Jade Ink（暗 · 冷静玉石青）

> 墨黑 + 青玉 + 一点古铜，克制、清冷、文人气。适合技术内容为主的博客。

```css
:root[data-theme="jade-ink"] {
  --bg: #0B1210;              /* 墨青黑 */
  --bg-deep: #070D0B;
  --surface: rgba(255,255,255,0.04);
  --surface-raised: rgba(255,255,255,0.07);
  --border: rgba(255,255,255,0.08);
  --border-strong: rgba(53,208,166,0.35);
  --text: #E7EFEB;
  --text-secondary: #8FA89E;
  --text-muted: #5C736A;
  --accent: #35D0A6;          /* 青玉 */
  --accent-strong: #6BE3C0;
  --accent-soft: rgba(53,208,166,0.12);
  --accent-2: #C9A86A;        /* 古铜 · 暖色平衡 */
  --success: #34D399; --warning: #F59E0B; --danger: #F87171;
  --glass-bg: rgba(255,255,255,0.05);
  --glass-border: rgba(255,255,255,0.10);
  --glass-blur: 16px;
  --shadow-glass: 0 8px 32px rgba(0,0,0,0.25);
}
```

### 主题 3 · 月白纸感 Paper Moon（亮 · 宣纸 + 墨 + 朱砂）

> 唯一的亮色主题：宣纸暖白底、墨色文字、朱砂红点缀，中式编辑感。注意亮色下玻璃底色改为不透明白、投影减淡。

```css
:root[data-theme="paper-moon"] {
  --bg: #F7F4EC;              /* 宣纸暖白 */
  --bg-deep: #EFEAE0;         /* 阅读区略深 */
  --surface: rgba(255,255,255,0.65);    /* 亮色玻璃 = 半透明白 */
  --surface-raised: rgba(255,255,255,0.92);
  --border: rgba(20,30,40,0.10);
  --border-strong: rgba(194,59,46,0.35); /* 朱砂描边 */
  --text: #1F2429;            /* 墨色 */
  --text-secondary: #5A636C;
  --text-muted: #9AA1A8;
  --accent: #C23B2E;          /* 朱砂红 */
  --accent-strong: #A93024;
  --accent-soft: rgba(194,59,46,0.08);
  --accent-2: #3A5A78;        /* 靛青 · 辅助 */
  --success: #3D9A6D; --warning: #D97706; --danger: #DC2626;
  --glass-bg: rgba(255,255,255,0.55);
  --glass-border: rgba(255,255,255,0.80);
  --glass-blur: 12px;
  --shadow-glass: 0 8px 24px rgba(30,40,60,0.10); /* 亮色投影必须减淡 */
}
```

### 主题 4 · 午夜霓虹 Midnight Neon（暗 · 实验位 · 电光紫）

> 实验主题：近黑底 + 电光紫蓝主强调 + 品红点缀。**仅用于首页 hero 或"关于"页展示个人风格，文章页保持主题 1/2**。结构 token 完全不变，只换色相。

```css
:root[data-theme="midnight-neon"] {
  --bg: #0A0A12;
  --bg-deep: #06060B;
  --surface: rgba(255,255,255,0.04);
  --surface-raised: rgba(255,255,255,0.07);
  --border: rgba(255,255,255,0.08);
  --border-strong: rgba(124,92,255,0.40);
  --text: #EDEDF5;
  --text-secondary: #9A9AB0;
  --text-muted: #5E5E78;
  --accent: #6C5CE7;          /* 电光紫蓝 */
  --accent-strong: #8B7BFF;
  --accent-soft: rgba(108,92,231,0.14);
  --accent-2: #F472B6;        /* 品红 · 点缀 */
  --success: #34D399; --warning: #F59E0B; --danger: #F87171;
  --glass-bg: rgba(255,255,255,0.05);
  --glass-border: rgba(255,255,255,0.10);
  --glass-blur: 16px;
  --shadow-glass: 0 8px 32px rgba(0,0,0,0.30);
}
```

---

## 五、组件规范（只允许这一套定义）

| 组件 | 规范 |
|------|------|
| **卡片** | `--surface` 玻璃底 + `--radius-md`(12px) + 1px `--border` 描边 + `--shadow-glass`；内边距 `--space-5`(24px)；hover 时 `--surface-raised` + 描边转 `--border-strong` |
| **按钮-主** | `--accent` 实底 + `--radius-sm`(8px) + 内边距 12px/20px；hover 转 `--accent-strong`；文字用深色（`#0B1220` 系）保证对比 |
| **按钮-次** | 透明底 + 1px `--border-strong` 描边 + 文字 `--text`；hover 加 `--accent-soft` 底 |
| **标签/分类 pill** | `--accent-soft` 底 + `--accent` 文字 + `--radius-sm` 全圆角 + `--fs-caption` |
| **导航** | 顶部玻璃栏（`--glass-bg` + blur + 1px 底部 `--border`）；激活项 `--accent` 文字 |
| **文章正文** | 阅读栏 `max-width: var(--reading-width)`；正文 `--fs-body`/`--leading-body`；代码块 `--font-mono` + `--bg-deep` 底 |
| **首页 hero** | `--fs-display` 衬线大标题 + 逐字显现动效（GSAP/SplitType）；右侧或下方 Bento 网格 |

---

## 六、给 dsh 的执行要求

1. **先做规范再写码**：按本文件先产出设计 token 与组件清单，确认后再实现（SDD）。
2. **主题切换实现**：`html[data-theme]` 属性切换 + 顶部主题按钮（4 选 1）+ `localStorage` 记忆 + 首次访问跟随系统 `prefers-color-scheme`（默认映射到琥珀暮色/月白纸感）。
3. **验收检查**：逐条对照"风格统一铁律"10 条自检；切换四套主题后截图核对无样式错乱、无硬编码颜色（组件中只允许使用 `var(--*)`）。
4. **噪点统一**：全站用一个 SVG feTurbulence 噪点图层，`opacity: var(--noise-opacity)`，覆盖 `position: fixed` 顶层，pointer-events: none。
#（注：内容由AI生成）
