# Three Story Studio

Reusable Three.js low-poly / Roblox-inspired storytelling renderer. Each episode is driven by JSON: narrator tells the full story, while reusable 3D environments, simple block characters, camera cuts and word-by-word captions illustrate it. No skeletal rigging is needed.

## Kaggle workflow
1. Clone this repository.
2. Open `kaggle_render.ipynb` in Kaggle and run top-to-bottom.
3. The notebook uses free Edge TTS by default, captures word boundaries, renders Three.js frames and encodes a vertical MP4.

## Episode 001
**The Day John Walked Away** — school betrayal, no-contact decision, ambition, financial cutoff and the final porch reveal.

ElevenLabs is optional. Its estimate for the first episode was 1,886 credits (about US$0.1886); no paid generation was started. Replace `narration.mp3` with an approved ElevenLabs voiceover if desired.

See `episodes/ep001/story.json` for the scene sequence and `episodes/ep001/narration.txt` for the narration.