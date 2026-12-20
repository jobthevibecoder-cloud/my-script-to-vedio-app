# Three Story Studio

Reusable Three.js low-poly storytelling renderer. The shared renderer and procedural 3D sets live in this repository; episode-specific narration and storyboards live under `episodes/epNNN/`.

## EP001 — Kaggle workflow

Open [EP001_Kaggle.ipynb](episodes/ep001/EP001_Kaggle.ipynb) in Kaggle and run its three cells in order:

1. Clone or pull the studio.
2. Run `python scripts/run_episode.py ep001` to validate the narration source, create caption timings, and render the scene sequence.
3. Package the frames and narration into `episodes/ep001/episode.mp4`.

The final video is 1080×1920, H.264/AAC, 24 fps, and at least 60 seconds. The renderer uses software WebGL through Playwright/Chromium so it can run without a dedicated GPU.

## Visual direction\n\nSee [EP001 visual storyboard](episodes/ep001/storyboard.md) for the director's shot-by-shot picture plan, character blocking, screen geography, camera framing, and environment requirements. The storyboard is a visual production document only; it is never passed to text-to-speech.\n\n## Production rules

- `narration.txt` contains only the words intended to be spoken. Never put production directions, camera instructions, voice rules, sound cues, or stage directions in it.
- The voice file must match the exact narration text. The runner checks a SHA-256 source record and refreshes audio if the text changes.
- `story.json` controls sets, shot timing, camera positions, character blocking, and simple character actions. These instructions are visual only and are never sent to the narrator.
- Captions are formed from the narration words only. The current timings are approximate; word-level alignment can be added when available.
- Each environment is built as its own set: school grounds, corridor, gym, food shop, office, and home.

## Adding future episodes

Create `episodes/ep002/` with `story.json` and `narration.txt`, then copy the episode notebook and change the episode ID in its render and packaging cells. The renderer loads the selected episode's JSON dynamically.

## Runtime

Python dependencies are listed in `requirements.txt`; Node dependencies are in `package.json`. Kaggle installs Chromium for Playwright and FFmpeg when needed.
