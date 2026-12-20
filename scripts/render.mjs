import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const storyPath=process.argv[2];
if(!storyPath) throw new Error('Usage: node scripts/render.mjs episodes/ep001/story.json');
const story=JSON.parse(fs.readFileSync(storyPath,'utf8'));
const folder=path.dirname(storyPath),wp=path.join(folder,'words.json'),words=fs.existsSync(wp)?JSON.parse(fs.readFileSync(wp,'utf8')):[];
const out=path.join(folder,'frames');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader']});
const page=await browser.newPage({viewport:{width:540,height:960},deviceScaleFactor:1});
const episodeId=path.basename(folder);
await page.goto(`http://127.0.0.1:5173/?episode=${episodeId}`,{waitUntil:'networkidle'});
await page.waitForFunction(()=>typeof window.renderAt==='function');
const fps=story.fps||24,total=Math.ceil(story.duration*fps);
for(let i=0;i<total;i++){
 const t=i/fps,s=story.shots.find(x=>t>=x.start&&t<x.end)||story.shots.at(-1),wi=words.findIndex(x=>t>=x.start&&t<x.end),w=wi>=0?words[wi]:null;
 let caption=''; if(w){const parts=[];let j=wi;while(j<words.length&&parts.length<4&&words[j].start<t+1.55){parts.push(words[j].text);j++;}caption=parts.join(' ');} await page.evaluate(({t,c})=>window.renderAt(t,c),{t,c:caption});
 await page.screenshot({path:path.join(out,String(i).padStart(6,'0')+'.jpg'),type:'jpeg',quality:88});
 if(i%120===0)console.log('Rendered',i,'/',total);
}
await browser.close();
console.log(`Frames ready: ${total} at ${fps} fps; duration ${story.duration}s; output ${out}`);
