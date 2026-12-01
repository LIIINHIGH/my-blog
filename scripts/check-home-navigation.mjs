import {spawn} from 'node:child_process';
import {existsSync,mkdtempSync,mkdirSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const browser=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
if(!browser)throw new Error('没有可用的本地测试浏览器');
const base=process.env.AUDIT_BASE||'http://127.0.0.1:4321',port=9346;
const proc=spawn(browser,[...(process.env.AUDIT_NO_SANDBOX==='1'?['--no-sandbox']:[]),'--headless=new','--disable-gpu','--no-first-run','--disable-extensions',`--remote-debugging-port=${port}`,`--user-data-dir=${mkdtempSync(path.join(tmpdir(),'gugu-tabs-'))}`,'about:blank'],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try{
  for(let i=0;i<80;i++){try{if((await fetch(`http://127.0.0.1:${port}/json/version`)).ok)break;}catch{}await sleep(100);}
  const target=await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json();
  ws=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true});ws.addEventListener('error',j,{once:true});});
  let seq=0;const pending=new Map();
  ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(!pending.has(m.id))return;const p=pending.get(m.id);clearTimeout(p.timer);pending.delete(m.id);m.error?p.reject(new Error(m.error.message)):p.resolve(m.result);});
  const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;const timer=setTimeout(()=>{pending.delete(id);reject(new Error(method+' timeout'));},15000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params}));});
  const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
  const until=async expression=>{for(let i=0;i<80;i++){if(await evaluate(expression))return;await sleep(100);}throw new Error('等待失败：'+expression);};
  const navigate=async route=>{await send('Page.navigate',{url:base+route});await until(`location.href.startsWith(${JSON.stringify(base+route)})&&document.readyState==='complete'`);await sleep(250);};
  await send('Page.enable');await send('Runtime.enable');await send('Network.enable');await send('Network.setCacheDisabled',{cacheDisabled:true});
  await navigate('/');
  await until("customElements.get('home-tabs') && document.querySelector('[data-tab=home]').getAttribute('aria-selected')==='true'");
  assert.equal(await evaluate("document.querySelector('#panel-accounts').hidden"),true);
  assert.equal(await evaluate("document.querySelectorAll('home-tabs [role=tab]').length"),4);
  await navigate('/?section=accounts');await until(`!!customElements.get('home-tabs')`);
  assert.equal(await evaluate(`document.querySelector('[role=tab][aria-selected=true]').dataset.tab`),'accounts');
  assert.equal(await evaluate(`!!document.querySelector('#featured')`),false);
  await evaluate(`document.querySelector('[data-tab=skills]').click()`);
  assert.equal(await evaluate(`document.querySelector('#panel-skills').hidden`),false);
  await evaluate(`document.querySelector('#panel-skills [data-filter=computing]').click()`);
  assert.equal(await evaluate(`document.querySelectorAll('#panel-skills .topic-card:not([hidden])').length`),2);
  await evaluate(`document.querySelector('[data-tab=skills]').dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true}))`);
  assert.equal(await evaluate(`document.querySelector('[role=tab][aria-selected=true]').dataset.tab`),'portfolio');
  await evaluate(`history.back()`);await until(`document.querySelector('[role=tab][aria-selected=true]')?.dataset.tab==='skills'`);
  await evaluate(`document.querySelector('#panel-skills [data-filter=all]').click()`);
  mkdirSync('tmp',{recursive:true});
  for(const width of [1440,1024,768,390,320]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<700});
    for(const section of ['home','accounts','skills','portfolio']){
      await evaluate(`document.querySelector('[data-tab=${section}]').click()`);
      await sleep(120);
      assert.equal(await evaluate(`document.documentElement.scrollWidth>innerWidth+1`),false,`${width}/${section} 横向溢出`);
      assert.equal(await evaluate(`Array.from(document.querySelectorAll('home-tabs>[role=tabpanel]')).filter(p=>!p.hidden).length`),1);
      if(section==='skills'&&[1440,390].includes(width)){
        await evaluate(`window.scrollTo(0,0);document.querySelectorAll('[data-reveal],.char').forEach(e=>{e.style.opacity='1';e.style.transform='none'})`);
        await sleep(250);const shot=await send('Page.captureScreenshot',{format:'png'});writeFileSync(`tmp/home-skills-${width}.png`,Buffer.from(shot.data,'base64'));
      }
    }
  }
  await navigate('/practice/printing/');await until(`!!customElements.get('filter-list')`);
  await evaluate(`document.querySelector('[data-filter="打印实物"]').click()`);
  if(process.env.AUDIT_FIXTURE==='1'){
    assert.equal(await evaluate(`document.querySelectorAll('.journal-row:not([hidden])').length`),1);
    await navigate('/journal/qa-pipeline/');
    assert.equal(await evaluate(`document.querySelector('.photo-journal img')?.getAttribute('src')`),'/favicon.svg');
    assert.equal(await evaluate(`document.querySelector('.prose').textContent.includes('测试正文')`),true);
    await navigate('/portfolio/three-d/');assert.equal(await evaluate(`document.querySelectorAll('.journal-row').length`),1);
  }
  await navigate('/?section=skills');await until(`!!customElements.get('home-tabs')`);
  assert.equal(await evaluate(`document.querySelector('#panel-skills').hidden`),false);
  await evaluate(`document.querySelector('#panel-skills a[href="/practice/printing/"]').click()`);
  await until(`location.pathname==='/practice/printing/'`);
  await evaluate(`document.querySelector('a[href="/?section=skills"]').click()`);
  await until(`!!document.querySelector('home-tabs')&&!document.querySelector('#panel-skills').hidden`);
  for(const width of [1440,390]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<700});
    for(const route of ['/posts/','/posts/2026-09-10-building-a-personal-site/','/practice/printing/','/portfolio/three-d/','/works/','/about/','/archive/','/tags/','/categories/']){
      await navigate(route);
      assert.equal(await evaluate(`document.documentElement.scrollWidth>innerWidth+1`),false,`${width}${route} 横向溢出`);
      if(['/posts/','/practice/printing/'].includes(route)){
        await evaluate(`document.querySelectorAll('[data-reveal]').forEach(e=>e.classList.add('is-in'))`);
        await sleep(750);
        const shot=await send('Page.captureScreenshot',{format:'png'});
        writeFileSync(`tmp/style-${route.split('/').filter(Boolean).join('-')}-${width}.png`,Buffer.from(shot.data,'base64'));
      }
    }
  }
  console.log('PASS: 四栏目切换、键盘、后退、领域筛选、子页往返、5种宽度无溢出；9类页面桌面与手机布局'+(process.env.AUDIT_FIXTURE==='1'?'、照片日志与作品集数据链路':''));
}finally{ws?.close();proc.kill();}


