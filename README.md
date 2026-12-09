# MotionCraft Studio\n\n**Created by Aryan.**

A small, browser-first motion graphics workspace for making animated compositions.

MotionCraft Studio is an independent open-source experiment built around a simple idea: make a useful motion-design canvas that opens in a browser, keeps project files in the user's hands, and does not require a heavyweight desktop install.

## Current features

- 1920 × 1080 composition preview.
- Text layers with automatic wrapping, adjustable line height, font family, weight, size and color; image, rectangle, ellipse and audio layers.
- Searchable preset browser with 120 procedural visual-effect looks and 100 motion/transition variations, built from the editor’s supported Canvas filter and transform primitives.\n- Text animation presets: fade, slide-up, slide-left, slide-right, rise, pop, bounce, zoom, rotate-in, spin, drift and typewriter.
- Glassmorphism shape presets: frosted glass, neon glass and glass pill.
- Per-layer visual effects: blur, brightness, contrast, saturation, grayscale, sepia, hue rotation and shadow, plus 14 one-click color/style looks.
- Playback speed-ramp modes: accelerate, decelerate, speed-up cut and slow motion.
- Multiple layers with visibility, selection, duplication and deletion.
- Position, scale, rotation and opacity keyframes.
- Per-keyframe linear, ease-in, ease-out and ease-in-out easing controls.
- Timeline playhead, playback, duration and frame-rate controls.
- Audio clip start offsets, trim-in/trim-out and volume controls.
- Drag keyframes along the timeline to retime them.
- Undo and redo for layer, property and timeline edits.
- Directly drag layers in the composition preview.
- Save and reopen portable .motioncraft.json project files with embedded image and audio data.
- Export a still frame as PNG.
- Record a video through the browser MediaRecorder API.

## Video export compatibility

The editor asks the browser which recording formats it supports. It exports MP4 only when the browser exposes a compatible MP4 MediaRecorder codec; otherwise it exports WebM. Video export is therefore browser- and device-dependent. A recent desktop Chrome or Edge browser is recommended for the most predictable experience. This project does not bundle a software MP4 encoder.

## Publish with GitHub Pages

The deployment workflow is included at `.github/workflows/pages.yml`. First open **Settings → Pages** and enable GitHub Pages with **GitHub Actions** as the build and deployment source. Then open **Actions → Deploy to GitHub Pages → Run workflow** to deploy manually. After Pages is enabled, changes to the site's HTML, CSS, JavaScript, assets or deployment workflow on `main` will also trigger deployment automatically. The workflow's build and artifact-upload steps can succeed before Pages is enabled, but the deploy step will fail until the Pages setting is configured. The first successful deployment may take a few minutes.

## Install as an app

When served over HTTPS, MotionCraft Studio provides a web app manifest and an offline app shell. Use your browser's install or Add to Home Screen command. The editor remains browser-local; this does not sync projects between devices.

## Run locally

There is no build step and no package installation.

1. Clone or download this repository.
2. Open index.html in a modern browser.
3. For best results, serve the folder from localhost or HTTPS and use a current desktop Chrome or Edge browser.

Some mobile browsers restrict canvas recording, memory use or file downloads. Large source images may also exceed the memory available on lower-end devices.

## Starter project

Open `examples/kinetic-title.motioncraft.json` with the **Open** button to explore an editable multi-layer composition with staggered title and accent animations.

## Project files

Projects are saved as JSON with the .motioncraft.json extension. Imported images are embedded as PNG data and imported audio is stored as data URLs, making saved project files portable. Keep in mind that large media files create large project files and may use significant browser memory.

## Shortcuts

| Shortcut | Action |
| --- | --- |
| Space | Play / pause |
| Ctrl/Cmd + S | Save project |
| Delete | Delete selected layer |

## Honest project status

MotionCraft Studio is an early-stage prototype, not a replacement for a mature desktop compositor. Masks, keyframed effect parameters, advanced compositing, collaboration, a graph editor, a render queue and a guaranteed MP4 encoder are not implemented yet. The 220-item preset browser is a set of procedural variations using the supported Canvas filter and transform primitives; it is not a collection of proprietary After Effects, After Motion Z+ or CapCut plugins. True layer masks, keyframed effect parameters, complex transition compositing and GPU-accelerated effects remain future work. Audio layers, basic playback synchronization and audio-inclusive browser video export are implemented. Output still depends on browser MediaRecorder and AudioContext support. Undo/redo, draggable keyframe retiming and embedded image data in project saves are implemented, but need broader browser/device testing. See ROADMAP.md.

## Release verification checklist

Before describing a build as production-ready, verify it in a real browser:

- [ ] Create, rename, hide, duplicate and delete text, image and shape layers.
- [ ] Add multiple keyframes, change easing, retime keys and test undo/redo.
- [ ] Save a project, reload the page, reopen it and confirm imported images remain visible.
- [ ] Import an audio file, preview playback, change its volume and save/reopen the project.
- [ ] Record a short video and verify audio/video synchronization in the exported file.
- [ ] Confirm the actual output container and codec; browser recording may produce WebM rather than MP4.
- [ ] Test the editor on a narrow mobile screen and on a desktop browser.
- [ ] Check the browser console for errors and test offline reload after the first successful online visit.

These are manual acceptance checks, not claims that every device/browser combination has already been tested. Do not use large or private media in public issue reports.

## Contributing

Bug reports, thoughtful feature requests, documentation improvements and code contributions are welcome. Please include the browser/device used and clear reproduction steps. Read CONTRIBUTING.md before opening a pull request.

## License

MIT. See LICENSE.
