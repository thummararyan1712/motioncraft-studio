# MotionCraft Studio

MotionCraft Studio is an early-stage, browser-based motion graphics editor prototype. It provides a canvas preview, text and image layers, a simple timeline, and editable position keyframes.

> **Project status:** Experimental prototype. It currently exports a PNG of the current preview frame. Video/MP4 rendering, audio, project saving, and a production-grade timeline are not implemented yet.

## Features

- Canvas-based 16:9 composition preview (960 × 540).
- Add text layers and upload image layers.
- Select layers and edit basic properties.
- Animate layer position with built-in sample keyframes.
- Add position keyframes at the playhead.
- Play, stop, and scrub a 10-second composition.
- Export the current preview frame as a PNG.
- Responsive layout for desktop and mobile screens.

## Run locally

No build tools or dependencies are required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.
3. For local development, you may also serve the folder with any static HTTP server.

## Current limitations

- PNG export only; there is no MP4/video export yet.
- Keyframes currently animate position only.
- Projects are not persisted between page reloads.
- Audio, multiple compositions, undo/redo, and advanced easing are not implemented.

## Roadmap

- [ ] Save and load projects as JSON.
- [ ] Add opacity, scale, and rotation keyframes.
- [ ] Add easing controls and keyframe editing.
- [ ] Implement video rendering/export.
- [ ] Add audio tracks and synchronization.
- [ ] Improve accessibility and automated tests.

## Contributing

Contributions and constructive feedback are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Report bugs and feature ideas through GitHub Issues.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Maintainer

Created and maintained by [thummararyan1712](https://github.com/thummararyan1712).
