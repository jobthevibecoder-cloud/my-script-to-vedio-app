import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const server=spawn('npm',['run','dev','--','--host','127.0.0.1'],{stdio:'ignore'});
let browser;
const errors=[];
try {
  let ready=false;
  for(let i=0;i<60;i++){
    try{const r=await fetch('http://127.0.0.1:5173');if(r.ok){ready=true;break;}}catch{}
    await new Promise(r=>setTimeout(r,1000));
  }
  if(!ready)throw new Error('Vite server failed to start');
  browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader']});
  const page=await browser.newPage({viewport:{width:540,height:960},deviceScaleFactor:1});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const response=await page.goto('http://127.0.0.1:5173/?episode=ep001',{waitUntil:'networkidle'});
  if(!response?.ok())throw new Error('Episode page did not load');
  await page.waitForFunction(()=>typeof window.renderAt==='function'&&window.storyDuration>60);
  const times=[5,15,25,34,43,52,60,69,78,87,96,105,113,121,130,139];
  for(const t of times){
    await page.evaluate(t=>window.renderAt(t,'Visual smoke test'),t);
    const png=await page.locator('#stage').screenshot();
    if(png.length<12000)throw new Error('Suspiciously empty render at '+t+'s ('+png.length+' bytes)');
  }
  if(errors.length)throw new Error('Browser errors:\n'+errors.join('\n'));
  console.log('PASS: episode loads and 16 representative scene frames render without browser errors.');
} finally {
  if(browser)await browser.close();
  server.kill('SIGTERM');
}
