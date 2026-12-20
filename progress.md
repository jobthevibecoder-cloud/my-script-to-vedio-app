# Project Progress — Three Story Studio

## Current phase
EP001 V2 visual rebuild and render validation.

## Baseline review
- Reviewed the user-provided `episode.mp4`: 1080×1920, 24 fps, approximately 143.08 seconds.
- The previous render used a single generic outdoor environment for every storyboard label.
- Characters were static, face details were oriented away from the primary camera, and subtitles displayed oversized single words.
- The narration source file itself contains only the story text; however, the existing audio has not yet been re-generated and verified against that exact text.

## Completed in V2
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
1. Generate a fresh ElevenLabs audio file from the exact narration text only. Estimate is 1,664 credits; generation has not been run pending explicit confirmation.
2. Update the episode's signed audio URL and source metadata after generation.
3. Run JavaScript syntax checks, Python compile checks, storyboard validation, and a local/browser render test where dependencies permit.
4. Run all three Kaggle notebook cells and inspect the resulting MP4 at multiple timestamps.
5. Fix any rendering or scene-composition issues found in the actual V2 output.

## Verification status
- Video baseline inspected.
- Repository files and prior implementation inspected.
- Source changes committed to GitHub.
- Full V2 render: NOT YET VERIFIED.
- Final MP4: NOT YET GENERATED.
- No claim of completion until the output video is inspected.
