import os, pathlib, subprocess, sys, time, socket, shutil
ROOT = pathlib.Path(__file__).resolve().parents[1]
episode_id = sys.argv[1] if len(sys.argv) > 1 else "ep001"
EP = ROOT / "episodes" / episode_id
if not (EP / "story.json").exists():
    raise SystemExit(f"Episode not found: {EP}")
os.chdir(ROOT)

def run(cmd):
    print("+", " ".join(map(str, cmd)), flush=True)
    subprocess.run(cmd, check=True)

# Install the lightweight runtime in the Kaggle session.
run([sys.executable, "-m", "pip", "install", "-q", "-r", "requirements.txt"])
run(["npm", "install", "--no-audit", "--no-fund"])
run(["npx", "playwright", "install", "--with-deps", "chromium"])
if not shutil.which("ffmpeg"):
    run(["apt-get", "update", "-qq"])
    run(["apt-get", "install", "-y", "-qq", "ffmpeg"])

# Generate narration and word-boundary captions if this episode has no audio yet.
generated_narration = not (EP / "narration.mp3").exists()
if generated_narration:
    run([sys.executable, "scripts/make_narration.py", str(EP)])
else:
    print("Using existing narration.mp3")

import json, subprocess as sp
words_file = EP / "words.json"
if not words_file.exists():
    # Fallback alignment for externally generated narration: distribute words
    # proportionally across the audio so captions remain word-by-word.
    tokens = (EP / "narration.txt").read_text(encoding="utf-8").split()
    audio_len = float(sp.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",str(EP/"narration.mp3")], text=True).strip())
    weights = [max(1, len(token.strip(".,!?;:\"'()"))) for token in tokens]
    total_weight = sum(weights) or 1
    cursor = 0.0
    aligned = []
    for token, weight in zip(tokens, weights):
        start = audio_len * cursor / total_weight
        cursor += weight
        end = audio_len * cursor / total_weight
        aligned.append({"text": token, "start": round(start, 3), "end": round(end, 3)})
    words_file.write_text(json.dumps(aligned, indent=2), encoding="utf-8")
    print(f"Created approximate word captions: {len(aligned)} words")


story_path = EP / "story.json"
story = json.loads(story_path.read_text(encoding="utf-8"))
duration = float(sp.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",str(EP/"narration.mp3")], text=True).strip())
if not generated_narration:
    old_duration = float(story["duration"])
    scale = duration / old_duration
    for shot in story["shots"]:
        shot["start"] = round(float(shot["start"]) * scale, 3)
        shot["end"] = round(float(shot["end"]) * scale, 3)
    story["duration"] = round(duration, 3)
    story_path.write_text(json.dumps(story, indent=2), encoding="utf-8")
if duration < 60:
    raise SystemExit(f"STOP: narration is {duration:.1f}s. Minimum episode duration is 60 seconds.")
print(f"Duration check passed: {duration:.1f}s")

server = subprocess.Popen(["npm","run","dev","--","--host","127.0.0.1"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
try:
    ready = False
    for _ in range(60):
        try:
            with socket.create_connection(("127.0.0.1",5173), timeout=1):
                ready = True
                break
        except OSError:
            time.sleep(1)
    if not ready:
        raise RuntimeError("Vite server did not start on port 5173")
    run(["node","scripts/render.mjs",str(EP/"story.json")])
finally:
    server.terminate()
    try: server.wait(timeout=10)
    except sp.TimeoutExpired: server.kill()
print(f"Render complete. Next run the notebook's packaging cell for {EP/'episode.mp4'}.")
