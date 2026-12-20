import asyncio,json,subprocess,sys
from pathlib import Path
import edge_tts
folder=Path(sys.argv[1] if len(sys.argv)>1 else 'episodes/ep001')
text=(folder/'narration.txt').read_text(encoding='utf-8')
async def main():
    communicate=edge_tts.Communicate(text,'en-US-GuyNeural',rate='+0%',volume='+0%')
    words=[]
    with open(folder/'narration.mp3','wb') as audio:
        async for chunk in communicate.stream():
            if chunk['type']=='audio':audio.write(chunk['data'])
            elif chunk['type']=='WordBoundary':words.append({'text':chunk['text'],'start':chunk['offset']/10_000_000,'end':(chunk['offset']+chunk['duration'])/10_000_000})
    (folder/'words.json').write_text(json.dumps(words,indent=2),encoding='utf-8')
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(folder/'narration.mp3')],text=True).strip())
    sp=folder/'story.json';story=json.loads(sp.read_text());scale=d/story['duration']
    for shot in story['shots']:shot['start']=round(shot['start']*scale,3);shot['end']=round(shot['end']*scale,3)
    story['duration']=round(d,3);sp.write_text(json.dumps(story,indent=2))
    print(f'Narration {d:.2f}s; word boundaries {len(words)}')
asyncio.run(main())
