# Project Progress — Three Story Studio

## Current phase
EP001 V2 visual rebuild and render validation.

## Baseline review
- Reviewed the user-provided `episode.mp4`: 1080×1920, 24 fps, approximately 143.08 seconds.
- The previous render used a single generic outdoor environment for every storyboard label.
- Characters were static, face details were oriented away from the primary camera, and subtitles displayed oversized single words.
- The narration source file itself contains only the story text; however, the existing audio has not yet been re-generated and verified against that exact text.

## Completed in V2
- Added `episodes/ep001/storyboard.md`: an 18-beat visual director's brief specifying composition, screen geography, character performance, camera and environment.
- Replaced static walk bobbing with shot-progress-based character translation, walk cycles, partner-facing for dialogue/kiss actions, and distinct reject/work/phone/shock/faint gestures.
- Removed scene-label text from the top overlay so it cannot be mistaken for spoken narration; captions remain sourced only from narration words.
- Verified the existing narration source contains only story/dialogue text. Started a fresh ElevenLabs generation using exactly that text and the existing Jake voice; generation is in progress.
- Rebuilt `src/main.js` with distinct procedural environments: school, corridor, gym, food shop, office, and home.
- Added face details oriented toward the camera, character limb groups, and basic walk/talk/shock/reject/work/phone/leave/faint poses.
- Rebuilt EP001 as 16 storyboard shots with environment-specific blocking, camera framing, and actions.
- Added a visible payment-card notification prop for the linked-card scene.
- Added geometry disposal when changing sets to avoid accumulating scene resources during long renders.
- Changed captions to short word-synchronized phrases and reduced their size for vertical video readability.
- Added narration source-hash validation. Existing audio without a matching metadata record is refreshed from the approved ElevenLabs URL.
- Regenerate caption timing data from the exact narration source on each run.
- Fixed the shutdown exception name in `scripts/run_episode.py`.
- Updated README production rules to explicitly separate narration text from visual directions.

## Current source-of-truth rules
- `episodes/ep001/narration.txt`: spoken story only. No production instructions or visual directions.
- `episodes/ep001/story.json`: scene timing, environment, character positions/actions, and camera directions only.
- Captions are derived exclusively from `narration.txt`.
- Audio must pass FFprobe validation and match the SHA-256 of the narration text through `narration.meta.json`.

## Remaining work
1. Finish the exact-text ElevenLabs generation (1,664 credits; generation started) and attach its fresh audio URL/source metadata.
2. Complete scene-by-scene camera framing, detailed environmental dressing, and additional action choreography against the director storyboard.
3. Run JavaScript syntax checks, Python compile checks, storyboard validation, and a browser render test. The current container could not reach GitHub to clone the repo, so these checks remain pending.
4. Run all three Kaggle notebook cells and inspect the resulting MP4 at multiple timestamps.
5. Fix any rendering or scene-composition issues found in the actual V2 output.

## Verification status
- Video baseline inspected.
- Repository files and prior implementation inspected.
- Source changes committed to GitHub (director storyboard and character-action updates).
- Syntax/build tests: NOT YET VERIFIED (container network could not reach GitHub).
- Full V2 render: NOT YET VERIFIED.
- Final MP4: NOT YET GENERATED.
- No claim of completion until the output video is inspected.
