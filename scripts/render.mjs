import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs';import path from 'node:path';
const storyPath=process.argv[2]||'episodes/ep001/story.json',story=JSON.parse(fs.readFileSync(storyPath,'utf8'));
const folder=path.dirname(storyPath),wp=path.join(folder,'words.json'),words=fs.existsSync(wp)?JSON.parse(fs.readFileSync(wp,'utf8')):[];
const out=path.resolve(folder,'frames');fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:540,height:960},deviceScaleFactor:1});
await page.goto('http://127.0.0.1:5173',{waitUntil:'networkidle'});await page.waitForFunction(()=>typeof window.renderAt==='function');
const fps=story.fps||24,total=Math.ceil(story.duration*fps);
for(let i=0;i<total;i++){const t=i/fps,s=story.shots.find(x=>t>=x.start&&t<x.end)||story.shots.at(-1),w=words.find(x=>t>=x.start&&t<x.end);await page.evaluate(({t,c})=>window.renderAt(t,c),{t,c:w?w.text:(s.label||'')});await page.screenshot({path:path.join(out,String(i).padStart(6,'0')+'.jpg'),type:'jpeg',quality:88});if(i%120===0)console.log('Rendered',i,'/',total);}
await browser.close();const audio=path.join(folder,'narration.mp3'),video=path.join(folder,'episode.mp4');
if(!fs.existsSync(audio)){console.log('Frames ready; narration.mp3 is missing.');process.exit(0);}
const ff=spawn('ffmpeg',['-y','-framerate',String(fps),'-i',path.join(out,'%06d.jpg'),'-i',audio,'-vf','scale=1080:1920:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','20','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',video],{stdio:'inherit'});ff.on('exit',c=>process.exit(c||0));
