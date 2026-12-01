/**
 * 开发期布局审计（**不进产物、不进 check**）：用系统自带 Edge/Chrome 的 CDP 接口，
 * 在真实渲染引擎 + 真实视口下读取布局事实，补齐「模型无法看图」的验证缺口。
 *
 * 覆盖：横向滚动条（SPEC §7.5 红线）、Hero 双栏断点、作品网格列数与宽幅、
 *       封面渐变兜底层是否常驻、图片加载/裂图、超视口元素定位。
 *
 * 用法：
 *   npm.cmd run dev            # 另开一个终端，必须先在跑
 *   node scripts/audit-layout.mjs
 *
 * 依赖：仅 Node 内置 fetch + WebSocket（Node ≥ 22）；浏览器用系统 Edge/Chrome。
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';

const BROWSER = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].find((p) => existsSync(p));

if (!BROWSER) {
  console.error('未找到 Edge/Chrome，跳过布局审计');
  process.exit(0);
}

const BASE = process.env.AUDIT_BASE || 'http://127.0.0.1:4321';
const PORT = 9333;

const CASES = [
  { label: '首页 1440 · noir-brass', theme: 'noir-brass', to: '/', w: 1440, h: 900 },
  { label: '首页 1440 · paper-vermilion（亮）', theme: 'paper-vermilion', to: '/', w: 1440, h: 900 },
  { label: '首页 1024 · noir-brass', theme: 'noir-brass', to: '/', w: 1024, h: 900 },
  { label: '首页 860（Hero 断点）· noir-brass', theme: 'noir-brass', to: '/', w: 860, h: 900 },
  { label: '首页 390 · noir-brass', theme: 'noir-brass', to: '/', w: 390, h: 844 },
  { label: '首页 390 · paper-vermilion（亮）', theme: 'paper-vermilion', to: '/', w: 390, h: 844 },
  { label: '作品页 1440 · noir-brass', theme: 'noir-brass', to: '/works/', w: 1440, h: 900 },
  { label: '作品页 390 · noir-brass', theme: 'noir-brass', to: '/works/', w: 390, h: 844 },
  { label: '详情页 1440 · violet-acid', theme: 'violet-acid', to: '/works/reel-2026/', w: 1440, h: 900 },
  { label: '详情页 390 · violet-acid', theme: 'violet-acid', to: '/works/reel-2026/', w: 390, h: 844 },
  { label: '文章页 1440 · indigo-sumi', theme: 'indigo-sumi', to: '/posts/', w: 1440, h: 900 },
  { label: '文章页 390 · indigo-sumi', theme: 'indigo-sumi', to: '/posts/', w: 390, h: 844 },
];

/** 在目标页里跑的测量表达式（返回 JSON 字符串） */
const MEASURE = `(() => {
  const root = document.documentElement;
  const cs = (el) => (el ? getComputedStyle(el) : null);
  const out = { theme: root.getAttribute('data-theme'), viewport: innerWidth + 'x' + innerHeight };
  out.overflow = {
    scrollWidth: root.scrollWidth,
    clientWidth: root.clientWidth,
    horizontal: root.scrollWidth > root.clientWidth + 1,
  };
  const hero = document.querySelector('.hero-body') || document.querySelector('.hero');
  const brand = document.querySelector('.brand-mark');
  const navLinks = document.querySelector('.rail-link') ? document.querySelector('.rail-link').parentElement : null;
  out.hero = {
    columns: cs(hero) ? cs(hero).gridTemplateColumns : null,
    sideCards: document.querySelectorAll('.hero-side .side-card').length,
    streamRows: document.querySelectorAll('.hero-stream .acc').length,
    h1: document.querySelector('h1') ? document.querySelector('h1').textContent : null,
    h1Size: cs(document.querySelector('h1')) ? cs(document.querySelector('h1')).fontSize : null,
    minis: document.querySelectorAll('.mini').length,
    workPreview: !!document.querySelector('.sw-cover'),
    brand: brand ? brand.textContent : null,
    brandWidth: brand ? Math.round(brand.getBoundingClientRect().width) : 0,
    navWidth: navLinks ? Math.round(navLinks.getBoundingClientRect().width) : 0,
  };
  const works = document.querySelector('.works');
  out.works = {
    columns: cs(works) ? cs(works).gridTemplateColumns : null,
    cards: document.querySelectorAll('.wcard').length,
    wide: document.querySelectorAll('.work-slot-wide').length,
    gradients: document.querySelectorAll('.wc-fallback').length,
    chips: document.querySelectorAll('[data-filter]').length,
  };
  const accList = document.querySelector('.acc-list');
  const firstRow = document.querySelector('.acc-works');
  out.accounts = {
    rows: document.querySelectorAll('.acc').length,
    perRow: firstRow ? firstRow.children.length : 0,
    rowColumns: firstRow ? cs(firstRow).gridTemplateColumns : null,
    thumbs: document.querySelectorAll('.slot-cover').length,
    todos: document.querySelectorAll('.slot-todo').length,
    avatars: document.querySelectorAll('.acc-avatar-img').length,
    gradientUnderThumb: document.querySelectorAll('.slot-cover.cv-0, .slot-cover.cv-1, .slot-cover.cv-2, .slot-cover.cv-3').length,
    sectionCols: accList ? cs(accList).gridTemplateColumns : null,
    portraitRatio: (() => { const el = document.querySelector('.acc-portrait .slot-cover'); return el ? (el.getBoundingClientRect().width / el.getBoundingClientRect().height).toFixed(2) : null; })(),
    landscapeRatio: (() => { const el = document.querySelector('.acc:not(.acc-portrait) .slot-cover'); return el ? (el.getBoundingClientRect().width / el.getBoundingClientRect().height).toFixed(2) : null; })(),
    titlePosition: cs(document.querySelector('.slot-title'))?.position ?? null,
    nameOverflows: [...document.querySelectorAll('.acc-name')].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.textContent),
    nameWraps: [...document.querySelectorAll('.acc-name')].filter(el => el.getBoundingClientRect().height > parseFloat(cs(el).lineHeight || '0') + 2).map(el => el.textContent),
    statOverflows: [...document.querySelectorAll('.acc-stats')].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.textContent),
  };
  const left = document.querySelector('.hero-left')?.getBoundingClientRect();
  const side = document.querySelector('.hero-side')?.getBoundingClientRect();
  const trace = document.querySelector('.trace-panel')?.getBoundingClientRect();
  out.heroAlignment = { leftBottom: left?.bottom, sideBottom: side?.bottom, traceBottom: trace?.bottom, traceDisplay: cs(document.querySelector('.trace-panel'))?.display };
  const imgs = [...document.querySelectorAll('img[data-fade]')];
  out.images = {
    total: imgs.length,
    loaded: imgs.filter((i) => i.naturalWidth > 0).length,
    broken: imgs.filter((i) => i.complete && !i.naturalWidth).length,
  };
  const wide = [...document.querySelectorAll('body *')]
    .filter((el) => el.getBoundingClientRect().width > innerWidth + 1)
    .map((el) => el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0]);
  out.wideElements = [...new Set(wide)].slice(0, 6);
  return JSON.stringify(out);
})()`;

const proc = spawn(
  BROWSER,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--disable-extensions',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${process.env.TEMP}\\edge-cdp-audit`,
    '--window-size=1600,1000',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForDevTools() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return await r.json();
    } catch {}
    await sleep(250);
  }
  throw new Error('DevTools 端口未就绪');
}

/** 极简 CDP 客户端：按 id 配对请求/响应 */
function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const pending = new Map();
    let seq = 0;
    const loaded = [];
    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}) {
          const id = ++seq;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
            setTimeout(() => {
              if (pending.has(id)) {
                pending.delete(id);
                rej(new Error(`${method} 超时`));
              }
            }, 20000);
          });
        },
        waitForLoad(timeoutMs = 20000) {
          return new Promise((res) => {
            if (loaded.length) return res();
            const t = setTimeout(res, timeoutMs);
            ws.addEventListener('message', function onMsg(ev) {
              const m = JSON.parse(ev.data);
              if (m.method === 'Page.loadEventFired') {
                clearTimeout(t);
                loaded.push(1);
                ws.removeEventListener('message', onMsg);
                res();
              }
            });
          });
        },
        close: () => ws.close(),
      });
    });
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const { res, rej } = pending.get(m.id);
        pending.delete(m.id);
        if (m.error) rej(new Error(m.error.message));
        else res(m.result);
      }
    });
    ws.addEventListener('error', () => reject(new Error('WebSocket 连接失败')));
  });
}

const results = [];
try {
  await waitForDevTools();
  const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
  const cdp = await connect(t.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });

  for (const c of CASES) {
    try {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: c.w,
        height: c.h,
        deviceScaleFactor: 1,
        mobile: c.w < 700,
      });
      // 先落到同源首页写入主题，再导航到目标路径
      await cdp.send('Page.navigate', { url: `${BASE}/?audit=${Date.now()}` });
      await cdp.waitForLoad();
      await cdp.send('Runtime.evaluate', {
        expression: `localStorage.setItem('theme', ${JSON.stringify(c.theme)})`,
      });
      await cdp.send('Page.navigate', { url: `${BASE}${c.to}?audit=${Date.now()}` });
      await cdp.waitForLoad();
      await sleep(1400); // 等 ClientRouter/IO/字体稳定
      // 关掉动画让测量确定化（同时不影响布局事实）
      await cdp.send('Runtime.evaluate', {
        expression: `(() => { const s = document.createElement('style'); s.textContent = '*,*::before,*::after{animation:none!important;transition:none!important}[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}.char{opacity:1!important;transform:none!important}img[data-fade]{opacity:1!important}'; document.head.appendChild(s); })()`,
      });
      const r = await cdp.send('Runtime.evaluate', { expression: MEASURE, returnByValue: true });
      const res = JSON.parse(r.result.value);
      results.push({ ...c, ...res });
      console.log(`\n【${c.label}】`);
      console.log(
        `  横向滚动条: ${res.overflow.horizontal ? `✗ 有（${res.overflow.scrollWidth} > ${res.overflow.clientWidth}）` : '✓ 无'}`,
      );
      console.log(`  主题生效: ${res.theme} · 视口 ${res.viewport}`);
      console.log(
        `  Hero: 双栏列=${res.hero.columns} · 侧卡=${res.hero.sideCards} · 作品流账号行=${res.hero.streamRows} · h1=${res.hero.h1}(${res.hero.h1Size}) · 动态条=${res.hero.minis}`,
      );
      console.log(
        `  导航: 品牌「${res.hero.brand}」宽 ${res.hero.brandWidth}px · 链接组宽 ${res.hero.navWidth}px`,
      );
      console.log(
        `  作品区: 列=${res.works.columns} · 卡=${res.works.cards} · 整行宽幅=${res.works.wide} · 渐变层=${res.works.gradients} · 筛选=${res.works.chips}`,
      );
      if (res.accounts.rows) {
        console.log(
          `  社媒流: 账号行=${res.accounts.rows} · 每行=${res.accounts.perRow} 条（列=${res.accounts.rowColumns}） · 缩略图=${res.accounts.thumbs} · 待填=${res.accounts.todos} · 头像=${res.accounts.avatars}`,
        );
        console.log(`  封面宽高比: 抖音=${res.accounts.portraitRatio} · B站=${res.accounts.landscapeRatio} · 标题定位=${res.accounts.titlePosition}`);
        console.log(`  名称换行/溢出: ${res.accounts.nameWraps.length}/${res.accounts.nameOverflows.length}${res.accounts.nameOverflows.length ? ' · ' + res.accounts.nameOverflows.join('、') : ''}`);
        console.log(`  账号数据溢出: ${res.accounts.statOverflows.length}`);
        console.log(`  双栏底线: 左=${res.heroAlignment.leftBottom?.toFixed(1)} · 右=${res.heroAlignment.sideBottom?.toFixed(1)} · 轨迹=${res.heroAlignment.traceBottom?.toFixed(1)} (${res.heroAlignment.traceDisplay})`);
      }
      console.log(`  图片: ${res.images.loaded}/${res.images.total} 加载 · 裂图 ${res.images.broken}`);
      const noise = (res.wideElements || []).filter((s) => !s.startsWith('div.ticker') && !s.startsWith('span.ticker'));
      if (noise.length) console.log(`  ⚠ 非跑马灯的超视口元素: ${noise.join(' | ')}`);
    } catch (e) {
      console.log(`\n【${c.label}】读取失败：${e.message}`);
    }
  }
  cdp.close();
} finally {
  proc.kill();
}

const bad = results.filter((r) => r.overflow?.horizontal);
console.log(
  `\n—— 汇总 ——\n  用例 ${results.length}/${CASES.length} · 横向溢出 ${bad.length}${bad.length ? '（' + bad.map((b) => b.label).join('、') + '）' : ''}`,
);
process.exit(bad.length === 0 && results.length === CASES.length ? 0 : 1);
