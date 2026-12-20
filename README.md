# Three Story Studio

Reusable Three.js low-poly storytelling renderer. The shared renderer and procedural 3D world live in this repository; episode-specific storyboards and narration live under `episodes/epNNN/`.

## Episode 001 — Kaggle workflow

Download/open [EP001_Kaggle.ipynb](episodes/ep001/EP001_Kaggle.ipynb) in Kaggle and run its three code cells in order:

1. Clone/pull this repository.
2. Run `python scripts/run_episode.py ep001` to prepare narration and render frames.
3. Use FFmpeg to package the frames and narration into `episodes/ep001/episode.mp4`.

The final MP4 is 1080×1920, H.264/AAC, 24 fps. The render process rejects narration shorter than 60 seconds and the packaging cell checks the finished MP4 duration again.

## Adding future episodes

Create `episodes/ep002/` with `story.json` and `narration.txt`, then create a copy of the episode notebook and change the episode ID in its render and packaging cells. The renderer loads the selected episode's JSON dynamically; it is not hard-wired to EP001.

## Runtime

The Kaggle runner installs Python dependencies from `requirements.txt`, Node dependencies from `package.json`, and Chromium for Playwright. It also installs FFmpeg if it is missing. The current narration fallback uses Edge TTS and produces word-boundary timing data for captions. A pre-generated `narration.mp3` in an episode folder is preserved and used instead.
