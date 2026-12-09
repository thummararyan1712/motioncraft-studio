# Contributing to MotionCraft Studio

Thanks for taking the time to improve this project. Clear bug reports and documentation are as welcome as code contributions.

## Before opening an issue

- Search existing issues to avoid duplicates.
- Include your browser name/version, operating system and device class.
- Describe what you expected and what happened instead.
- For visual bugs, attach a screenshot or a small project file with private content removed.

## Development

The current application uses dependency-free HTML, CSS and JavaScript.

1. Fork the repository and create a focused branch.
2. Make the smallest coherent change that addresses the issue.
3. Run the app from a local HTTP server and test in a current Chromium browser.
4. Check desktop and mobile viewport widths.
5. Verify project save/open and PNG/video export if your change touches those paths.
6. Open a pull request with a summary, testing notes and screenshots where useful.

## Code guidelines

- Keep the app usable without a build system.
- Prefer small functions and descriptive names.
- Do not add analytics, trackers, credentials or remote asset dependencies without discussion.
- Do not claim browser support that has not been tested.
- Keep documentation aligned with shipped behavior.
- Respect user privacy: project contents should remain local unless a feature explicitly explains otherwise.

## Project scope

MotionCraft Studio is an early-stage project. Please discuss large architectural changes before investing significant work. See ROADMAP.md for planned work.
