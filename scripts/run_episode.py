import json, os, pathlib, subprocess, sys, time, socket, shutil, urllib.request, hashlib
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

# Use the pre-generated ElevenLabs narration. Never silently fall back to Edge TTS.
audio_path = EP / "narration.mp3"
narration_path = EP / "narration.txt"
meta_path = EP / "narration.meta.json"
source_hash = hashlib.sha256(narration_path.read_bytes()).hexdigest()
url_file = EP / "narration_url.txt"
audio_url = os.environ.get("ELEVENLABS_AUDIO_URL", "").strip()
if not audio_url and url_file.exists():
    audio_url = url_file.read_text(encoding="utf-8").strip()

def probe_audio(path):
    """Return duration when ffprobe recognizes a complete audio file, else None."""
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        text=True, capture_output=True
    )
    if result.returncode != 0:
        return None
    try:
        value = float(result.stdout.strip())
        return value if value > 0 else None
    except (TypeError, ValueError):
        return None

duration = probe_audio(audio_path) if audio_path.exists() else None
if duration is not None:
    try:
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        if meta.get("narration_sha256") != source_hash:
            print("Narration text changed; refreshing the audio to match it exactly.")
            duration = None
    except Exception:
        print("Narration has no matching source record; refreshing it from the approved text.")
        duration = None
if duration is None:
    if audio_path.exists():
        print("Existing narration.mp3 is invalid or incomplete; replacing it.")
        audio_path.unlink()
    if not audio_url:
        raise SystemExit(
            "Missing valid ElevenLabs narration. Add a fresh download URL to "
            "episodes/<episode>/narration_url.txt, or provide ELEVENLABS_AUDIO_URL."
        )
    print("Downloading the approved ElevenLabs narration...")
    temp_audio = audio_path.with_suffix(".mp3.download")
    temp_audio.unlink(missing_ok=True)
    try:
        request = urllib.request.Request(audio_url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(request, timeout=90) as response, temp_audio.open("wb") as out:
            shutil.copyfileobj(response, out)
        if temp_audio.stat().st_size < 10_000:
            raise ValueError(f"download is only {temp_audio.stat().st_size} bytes")
        duration = probe_audio(temp_audio)
        if duration is None:
            sample = temp_audio.read_bytes()[:160].decode("utf-8", errors="replace")
            raise ValueError("download is not a readable audio file; response begins: " + repr(sample))
        temp_audio.replace(audio_path)
        meta_path.write_text(json.dumps({"narration_sha256": source_hash, "duration": round(duration, 3)}, indent=2), encoding="utf-8")
    except Exception as exc:
        temp_audio.unlink(missing_ok=True)
        audio_path.unlink(missing_ok=True)
        raise SystemExit(
            "ElevenLabs narration download failed validation. The signed link may have expired "
            "or returned an error page. Replace narration_url.txt with a fresh audio download URL. "
            f"Details: {exc}"
        )

if duration < 60:
    raise SystemExit(f"STOP: narration is {duration:.1f}s. Minimum episode duration is 60 seconds.")

# Scale scene timings to the actual narration length.
story_path = EP / "story.json"
story = json.loads(story_path.read_text(encoding="utf-8"))
old_duration = float(story["duration"])
if abs(duration - old_duration) > 0.05:
    scale = duration / old_duration
    for shot in story["shots"]:
        shot["start"] = round(float(shot["start"]) * scale, 3)
        shot["end"] = round(float(shot["end"]) * scale, 3)
    story["duration"] = round(duration, 3)
    story_path.write_text(json.dumps(story, indent=2), encoding="utf-8")

# Use exact word-boundary data if supplied; otherwise create approximate word captions.
words_file = EP / "words.json"
if True:
    tokens = narration_path.read_text(encoding="utf-8").split()
    weights = [max(1, len(token.strip(".,!?;:\\\"'()"))) for token in tokens]
    total_weight = sum(weights) or 1
    cursor = 0.0
    aligned = []
    for token, weight in zip(tokens, weights):
        start = duration * cursor / total_weight
        cursor += weight
        end = duration * cursor / total_weight
        aligned.append({"text": token, "start": round(start, 3), "end": round(end, 3)})
    words_file.write_text(json.dumps(aligned, indent=2), encoding="utf-8")
    print(f"Created approximate word captions: {len(aligned)} words")

print(f"ElevenLabs narration ready: {duration:.1f}s")
print("Running browser smoke tests on representative scene frames...")
run(["node", "scripts/smoke_render.mjs"])
server = subprocess.Popen(["npm", "run", "dev", "--", "--host", "127.0.0.1"], cwd=ROOT,
                          stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT)
try:
    ready = False
    for _ in range(60):
        try:
            with socket.create_connection(("127.0.0.1", 5173), timeout=1):
                ready = True
                break
        except OSError:
            time.sleep(1)
    if not ready:
        raise RuntimeError("Vite server did not start on port 5173")
    run(["node", "scripts/render.mjs", str(EP / "story.json")])
finally:
    server.terminate()
    try:
        server.wait(timeout=10)
    except subprocess.TimeoutExpired:
        server.kill()
print(f"Render complete. Next run the notebook's packaging cell for {EP/'episode.mp4'}.")
