# Project Progress — Three Story Studio

## Current phase
EP001 V2 visual rebuild and render validation.

## Baseline review
- Reviewed the user-provided `episode.mp4`: 1080×1920, 24 fps, approximately 143.08 seconds.
- The previous render used a single generic outdoor environment for every storyboard label.
- Characters were static, face details were oriented away from the primary camera, and subtitles displayed oversized single words.
- The narration source file contains only the story text. A fresh ElevenLabs generation was produced from that exact text and confirmed in the generation record.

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

## Final environment and blocking pass
- Reviewed the user's latest MP4 (1080×1920, 24 fps, 109.58 seconds) using representative frames. Identified under-detailed gym, house and indoor relationship scenes; first kiss did not read clearly enough; repeated wide framing and visible shot labels weakened the cinematic result.
- Rebuilt the gym as an enclosed training studio with windows, mirrors, wall panels, timber floor lanes, dumbbell rack, squat rack/barbell, benches, treadmills, wall clock and ceiling lights.
- Rebuilt the house exterior with a pitched roof, framed windows, porch columns, door, steps, yard path, fence, garden beds, shrubs, trees and path lights.
- Added a separate furnished living-room environment for the payment notification, Mike confrontation/departure and blocked-account scenes; those shots no longer reuse the exterior house set.
- Tightened the kiss blocking by bringing Jane and Mike closer and adding head lean; widened the gym and house establishing camera views; removed the non-spoken shot-title overlay.

## Remaining work
1. Run the new browser smoke test and production build on a network-enabled runner; the current working container cannot resolve GitHub, and GitHub Actions has not yet reported a run.
2. Run all three Kaggle notebook cells to download and validate the signed audio, render every frame, and package the MP4.
3. Inspect the resulting MP4 at multiple timestamps and correct any visual defects found.

## Verification status
- Latest user-provided MP4 baseline inspected (109.58 seconds, 1080×1920, 24 fps); the new environment pass is source-committed but not yet rendered.
- Repository files and prior implementation inspected.
- Source changes committed to GitHub, including director storyboard, updated character actions/props, exact narration URL, smoke test and CI workflow.
- ElevenLabs generation: COMPLETE; prompt is exactly the story narration, duration 109.6s.
- Browser smoke test: IMPLEMENTED and integrated into the Kaggle runner; NOT YET EXECUTED.
- GitHub Actions workflow is enabled, but no run has been reported for connector-authored commits yet.
- Production build/Python compile: NOT YET VERIFIED.
- Full V2 render: NOT YET VERIFIED.
- Final MP4: NOT YET GENERATED.
- No claim of completion until the output video is inspected.


## 2026-12-20 — Final visual polish pass
- Reviewed the user-uploaded MP4 (1080×1920, 24 fps, 109.6s). Key issues: sparse-looking gym/house in the actual camera composition, opening kiss too small to read, and house shots framed too narrowly around the doorway.
- Expanded gym set dressing: dumbbell rack with individual plates, adjustable benches, squat/power cage, barbell plates, two treadmills, locker bank, water station, broad mirrors, windows, ceiling beams and overhead lights.
- Expanded home exterior: chimney, window flower boxes, glass side light, porch canopy and bench, wall lights, mailbox, gate, stone path, street edge, garden beds, flowering shrubs and additional trees.
- Added per-shot camera FOV support; widened the gym and house establishing shots and retuned door/collapse framing. Tightened the Jane/Mike kiss blocking in the opening shots.
- Source changes are being committed; new render is still required. The uploaded MP4 is the baseline and is not the final polished output.
