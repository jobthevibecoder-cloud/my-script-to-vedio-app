# Three Story Studio

A reusable Three.js low-poly / Roblox-inspired storytelling renderer. Narration carries the story while one permanent 3D campus-and-street set, simple block characters, camera cuts and word-by-word captions illustrate it. The buildings and scenery remain fixed; character placement and camera framing change from shot to shot. No skeletal rigging is required.

## Kaggle
Open `kaggle_render.ipynb` and run top-to-bottom. Its first code cell clones this public repository into `/kaggle/working/three-story-studio`. It installs dependencies, creates free Edge TTS narration with word timings, renders Three.js frames and encodes a 1080x1920 H.264 MP4.

## Episode 001
**The Day John Walked Away** — school betrayal, no-contact decision, ambition, financial cutoff and the final porch reveal. Story data: `episodes/ep001/story.json`; narration: `episodes/ep001/narration.txt`.

ElevenLabs is optional. The first episode estimate was 1,886 credits (about US$0.1886); no paid generation was started. Free Edge TTS is the default.