/**
 * 过渡诊断（开发期工具，**不进 check 产物**）：一次跑完三件事——
 *   ① ClientRouter 是否真的接管了站内点击（监听器数量 / 软导航 vs 硬跳转）
 *   ② 换页期间有没有「异常亮帧」（闪白）：PNG 无损采样，和前后稳态比
 *   ③ 主题底色是否落在 html 上（闪白的结构性前提）
 *
 * 为什么需要它：`--dump-dom` 在 Edge 154 已失效，且模型看不了图；用 CDP +
 * Node 内置 WebSocket 把「帧亮度」变成可读数字，才能对「闪白」这类视觉问题
 * 给出可验证的结论，而不是靠猜。像素在**浏览器里**用 canvas 解码（Node 无解码器）。
 *
 * 用法：
 *   npm.cmd run dev          # 另开终端
 *   node scripts/probe-transition.mjs [目标路径] [主题]
 *   PROBE_REDUCE=1 node scripts/probe-transition.mjs    # 模拟系统「减少动效」
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';

const BROWSER = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((p) => existsSync(p));

if (!BROWSER) {
  console.error('未找到 Edge/Chrome，跳过');
  process.exit(0);
}

const BASE = process.env.AUDIT_BASE || 'http://127.0.0.1:4321';
const PORT = 9339;
const TARGET = process.argv[2] || '/works/';
const THEME = process.argv[3] || 'noir-brass';
const REDUCE = Boolean(process.env.PROBE_REDUCE);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const proc = spawn(
  BROWSER,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${process.env.TEMP}\\edge-probe-transition`,
    '--window-size=1440,900',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

async function waitForDevTools() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return await r.json();
    } catch {}
    await sleep(250);
  }
  throw new Error('DevTools 未就绪');
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const pending = new Map();
    let seq = 0;
    ws.addEventListener('open', () =>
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
            }, 25000);
          });
        },
        close: () => ws.close(),
      }),
    );
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const { res, rej } = pending.get(m.id);
        pending.delete(m.id);
        if (m.error) rej(new Error(m.error.message));
        else res(m.result);
      }
    });
    ws.addEventListener('error', () => reject(new Error('WS 失败')));
  });
}

/** 在页面里解码一帧截图，返回亮度与最亮像素 */
const DECODE = `(async () => {
  const img = new Image();
  img.src = 'data:image/png;base64,' + window.__frame;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = img.width; c.height = img.height;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, c.width, c.height).data;
  let sum = 0, n = 0, peak = -1, brightest = [0, 0, 0];
  for (let i = 0; i < d.length; i += 4 * 17) {
    const l = (d[i] + d[i + 1] + d[i + 2]) / 3;
    sum += l; n++;
    if (l > peak) { peak = l; brightest = [d[i], d[i + 1], d[i + 2]]; }
  }
  return JSON.stringify({ avg: +(sum / n).toFixed(1), brightest });
})()`;

const evalJson = async (cdp, expr) => {
  const r = await cdp.send('Runtime.evaluate', { expression: expr, returnByValue: true });
  return r.result.value;
};

try {
  await waitForDevTools();
  const t = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
  const cdp = await connect(t.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: REDUCE ? 'reduce' : 'no-preference' }],
  });

  await cdp.send('Page.navigate', { url: `${BASE}/` });
  await sleep(2500);
  await cdp.send('Runtime.evaluate', { expression: `localStorage.setItem('theme', ${JSON.stringify(THEME)})` });
  await cdp.send('Page.navigate', { url: `${BASE}/` });
  await sleep(2500);

  console.log(`用例：${THEME} 首页 → ${TARGET}｜${REDUCE ? '模拟系统「减少动效」' : '正常'}`);

  // ① html 底色 / ClientRouter 接线
  const doc = await cdp.send('Runtime.evaluate', { expression: 'document' });
  const ls = await cdp.send('DOMDebugger.getEventListeners', { objectId: doc.result.objectId, depth: 1 });
  const clicks = ls.listeners.filter((l) => l.type === 'click').length;
  const env = await evalJson(
    cdp,
    `JSON.stringify({ htmlBg: getComputedStyle(document.documentElement).backgroundColor, bodyBg: getComputedStyle(document.body).backgroundColor, vt: typeof document.startViewTransition })`,
  );
  console.log(`  ① html 底色/接线: ${env}`);
  console.log(`     document 上 click 监听器 = ${clicks}（2 个内联 + 1 个 ClientRouter = 3 才接管）`);

  // ② 采样：切页前 → 点击 → 逐帧
  const shot = async () => {
    const s = await cdp.send('Page.captureScreenshot', { format: 'png' });
    await cdp.send('Runtime.evaluate', { expression: `window.__frame = ${JSON.stringify(s.data)}` });
    const r = await cdp.send('Runtime.evaluate', { expression: DECODE, awaitPromise: true, returnByValue: true });
    return JSON.parse(r.result.value);
  };

  const before = await shot();
  await evalJson(cdp, `window.__alive='yes'`);
  await evalJson(cdp, `document.querySelector('a[href="${TARGET}"]').click()`);
  const frames = [];
  for (let i = 0; i < 14; i++) frames.push(await shot());
  await sleep(1400);
  const after = await shot();
  const alive = await evalJson(cdp, `String(window.__alive)`);

  const steadyMax = Math.max(before.avg, after.avg);
  const steadyMin = Math.min(before.avg, after.avg);
  const peak = frames.reduce((a, b) => (b.avg > a.avg ? b : a), frames[0]);
  console.log(`  ② 导航类型: ${alive === 'yes' ? 'ClientRouter 软导航 ✓' : '整页硬跳转（window 被销毁）'}`);
  console.log(`     稳态 ${steadyMin}~${steadyMax} · 切页期峰值 ${peak.avg}（最亮像素 rgb(${peak.brightest})）`);
  console.log(`     帧序列: ${frames.map((f) => f.avg.toFixed(0)).join(' → ')}`);
  const suspect = frames.filter((f) => f.avg > steadyMax + 12);
  console.log(
    `  ③ 闪白判定: ${suspect.length ? `✗ ${suspect.length} 帧明显亮于两端 → 疑似闪白` : '✓ 无异常亮帧（峰值未超出两端稳态 12 以上）'}`,
  );

  cdp.close();
} finally {
  proc.kill();
}
