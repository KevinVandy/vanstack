---
name: launch-video
description: Plan, build, or revise a TanStack launch film, a HyperFrames video cut to music. Use for a new film, scene or timing changes, and before each render.
---

# Launch video

Each film lives in its own folder beside the TanStack repos, named `../<library>-<version>-video`, such as `../start-1-0-video`. The folder's `DESIGN.md` holds the scene table and its `MUSIC.md` the beat map. Those two files win over this skill for anything film-specific.

## Steps

1. Read `DESIGN.md` and `MUSIC.md` before any edit. For a new film, write both first. Map the song (BPM, beat formula, drops, section changes), then draft a scene table with one act per song section. Show the scene table to the user before building, and again before any large restructure.
2. Build or change the scenes.
3. Before each render, run the film's checks: `npm run check`, the on-screen code check (`verify/onscreen.cjs`), and the audit scrub (`tools/audit.mjs`, or a copy of the AI film's). The step is done when all three pass and the audit lists no text on screen under 1 s and no clipped text.
4. Render to a new versioned filename, such as `-v5.mp4`, and share that path. Reusing a filename makes the chat embed show the old render.

## Structure

- Open by saying what the product is.
- Group scenes by topic, one group per song section. When the film gets longer, re-plan the whole structure so each new scene sits next to related ones. Never add new scenes after everything else.
- The frameworks scene is always the last scene before the end card.
- The end card uses tanstack.com's moving palm-tree hero video, not a still.
- Cut scenes on measured beats from `MUSIC.md`. Swung drums drift off a rigid grid, so measure the hits.

## Read time

- Every piece of content stays on screen at least 1 s after it arrives, longer for more text. Check the last element of each scene before the cut.
- One idea per screen. When time is short, cut content instead of squeezing it.
- Type fast, then hold at least 0.5 s before animating out.
- No walls of text, and nothing changing every beat.

## Claims

- State features and problems as general user-facing behavior ("Different modifiers on Mac and Windows"), not narrow examples or implementation details. Keep an example only when it is the clearest way to say it.
- A demo scene lists about 4 items. A text-only checklist can carry 5 or 6 if it lands early and holds for about 8 s.
- Verify every claim against the library's current guides and source before each render; the libraries keep changing.
- Check on-screen code, sizes and types against the published npm release in `verify/`, not a local `dist`, which can carry uncommitted changes.
- Show React code first.
- No generative-AI footage.

## Visuals

- Headlines and act titles use title case ("Built-In Caching."), as video titles do. The sentence-case rule from `unslop` is for documentation, not title slides. Captions, checklist rows and cards are sentences and keep sentence case.
- Label chart segments on the segment itself, or on a short leader line beside it. A legend or a chip row elsewhere doesn't count.
- When a scene shows platform-specific UI, such as key labels or window chrome, show Windows in at least half the scenes and macOS in the rest. Take platform-specific text from the library's own formatting API, not by hand.

## Gotchas

- GSAP 3 has no className tweens. Use `attr: { class: '…' }`.
- A `drive()` callback must draw from time alone. Reading values other tweens set gives stale frames after a seek.
- A line hidden only when its entrance tween starts (`immediateRender: false` with no initial `gsap.set`) flashes for a frame or two.
- Don't edit composition files while a render runs.
