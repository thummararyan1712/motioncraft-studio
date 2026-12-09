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
- [x] Automatic text wrapping, adjustable wrap width and line height
- [x] Font family, weight, size and color controls (system fonts; custom font uploads are not included)

## Motion and compositing
- [x] Per-keyframe easing selection (linear, ease-in, ease-out, ease-in-out)
- [x] Graph editor value-curve preview (tangent manipulation remains planned)
- [x] Text motion presets: fade, slide-up, slide-left, slide-right, rise, pop, bounce, zoom, rotate-in, spin, drift and typewriter
- [x] Playback speed-ramp modes: accelerate, decelerate, speed-up cut and slow motion
- [x] Anchor point controls and direct vector point editing
- [x] Rectangular and elliptical alpha masks with add/union, intersect, subtract, disabled modes, opacity and feathering
- [x] Full Canvas-supported blend mode selection and normalization (browser support varies)
- [x] Per-layer effects stack: blur, brightness, contrast, saturation, grayscale, sepia, hue and shadow
- [x] 14 one-click color/style looks: cinematic, dream, mono, vintage, neon, soft glow, warm, cool, crisp, noir, retro, vivid, teal/orange and faded film
- [x] Glassmorphism shape presets (frosted, neon and pill)
- [ ] Advanced effects stack with keyframed effect parameters and GPU acceleration
- [ ] Node-based custom effect/transition graph and keyframed effect parameters
- [x] Searchable library of 480 procedural visual-effect variations, 120 color-correction looks and 120 motion/transition variations (built from supported Canvas filters and motion primitives)
- [x] Save and reapply up to 60 custom effect/CC looks in the browser
- [x] Text animation scope controls for whole block, line, word and letter, with adjustable stagger and strength

## Modular engine systems\n- [x] Safe allow-listed expression evaluator with math, interpolation and vector helpers\n- [x] Cubic Bezier graph sampling and keyframe ease/reverse utilities\n- [x] 2D parent transform composition integrated into layer rendering, anchor controls and basic perspective projection helpers\n- [x] CPU ImageData effects: exposure, levels, posterize, threshold, tint and vignette integrated into per-layer offscreen rendering\n- [x] Cancellable render queue scheduler (renderer/output integration planned)\n\n## Production workflow
- [x] Basic audio layers and playback synchronization
- [x] Audio waveform peak extraction and timeline display (mono peak overview; stereo channel separation remains planned)
- [x] Per-clip start time and trim-in/trim-out controls
- [x] Include audio tracks in browser MediaRecorder exports
- [x] Cancellable frame-by-frame video render queue with progress and cancel control (browser MediaRecorder output; crash recovery remains planned)
- [ ] Export presets and quality controls
- [ ] Automated browser tests and performance benchmarks
- [x] Fix timeline playhead positioning by anchoring it to the timeline inner canvas
- [ ] Accessibility and keyboard navigation audit

## Community
- [ ] Publish reproducible browser compatibility notes
- [ ] Add starter projects created by contributors
- [ ] Review feature requests with users before expanding scope

## After Motion-inspired mobile workflow
- [x] Full-screen effect browser with usage shelves, search, favorites and category navigation
- [x] Add-effect stack with enable/disable, reorder and remove controls
- [x] Mobile add dock for Shape, Media, Audio, Object/Element, Template, Freehand, Vector and Text entry points
- [x] Inspector quick actions for Color & Fill, Border & Shadow, Blending & Opacity, Move & Transform, Edit Group, AMZ Tools and Effects
- [x] Freehand canvas strokes and point-based vector path creation (open/closed paths, stroke/fill controls; direct point-handle editing remains planned)
- [x] Parent/child layer transforms with parent visibility propagation (nested parenting; dedicated group container UI remains planned)
- [x] Category actions for animated warp, 2.5D depth-style motion, repeat copies, ellipse masks, opacity expressions, drift transforms and text reveals
- [ ] Real GPU shader effects, full 3D scene renderer, keyframeable effect parameters and advanced procedural geometry
