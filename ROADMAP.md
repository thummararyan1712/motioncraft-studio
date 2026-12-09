# Roadmap

This roadmap separates implemented behavior from planned work. A checkbox is marked complete only when the feature exists in the repository.

## Editor foundations
- [x] Multiple text, image and shape layers
- [x] Layer visibility, selection, duplication and deletion
- [x] Position, scale, rotation and opacity keyframes
- [x] Playhead, playback and timeline navigation
- [x] JSON project save/open
- [x] PNG still export
- [x] Browser-native video recording when supported
- [x] Select and drag individual keyframes to retime them
- [x] Undo and redo history
- [x] Embed image and audio data in saved JSON project files
- [ ] Better text wrapping and font loading controls

## Motion and compositing
- [x] Per-keyframe easing selection (linear, ease-in, ease-out, ease-in-out)
- [ ] Graph editor
- [ ] Anchor point controls
- [ ] Masks and clipping paths
- [ ] More blend modes with consistent cross-browser output
- [ ] Effects stack and color adjustments

## Production workflow
- [x] Basic audio layers and playback synchronization
- [ ] Audio waveform display and per-clip trim controls
- [x] Include audio tracks in browser MediaRecorder exports
- [ ] Render queue with progress, cancel and recovery
- [ ] Export presets and quality controls
- [ ] Automated browser tests and performance benchmarks
- [ ] Accessibility and keyboard navigation audit

## Community
- [ ] Publish reproducible browser compatibility notes
- [ ] Add starter projects created by contributors
- [ ] Review feature requests with users before expanding scope
