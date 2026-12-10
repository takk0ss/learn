# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A self-hosted study app: a no-build vanilla-JS SPA that renders markdown lessons with runnable C++/JS/HTML blocks, graded challenges, quizzes and interactive widgets. Progress lives in the browser's `localStorage`. No `package.json`, no dependencies, no bundler. Bun is the runtime (Node also works for the server). Four courses: COMP 4537 (web development, modules `comp4537-l1` to `-l7` and `-midterm`), LIBS 7102 (ethics, `libs7102-l1` to `-l10`, `-midterm` and `-final`) and COMP 4736 (Operating Systems): modules `comp4736-p1` to `-p5`, `comp4736-midterm`, `comp4736-p6` (Parts 6 and 7, IPC 1, the first final-exam deck) `comp4736-p8` (Part 8, IPC 2) `comp4736-p9` (Part 9, Deadlocks) `comp4736-p10` (Part 10, Memory Management) and `comp4736-final` (the final: the previous paper word for word, the practice final, a last-hour summary). New COMP 4736 material is added as more modules under that course. COMP 4977 (Mobile Development with Swift and SwiftUI) has `comp4977-firebase` (Firebase Auth, Firestore, Storage), `comp4977-swiftui` (weeks 1-6 and 9: Swift, SwiftUI state and binding, lists, navigation, REST), `comp4977-adaptive-map` (adaptive UI, size classes, MapKit), `comp4977-newer-apis` (Foundation Models, testing, SwiftData, photos, charts, localization) and `comp4977-final` (the Fall 2025 midterm word for word, a cheat-sheet draft); its other topic modules are added under it.

## Commands

```
bun server.js                               # serve on http://localhost:4321 (PORT env overrides)
bun validate.js courses/<id>                # validate a whole module (server must be running)
bun validate.js courses/<id>/chapters/NN-slug.md   # one lesson
bun validate.js --no-compile <path>         # skip C++ compile and js-run execution (no server needed)
bun test                                    # all tests (bun:test, tests/*.test.js)
bun test tests/math.test.js                 # one test file
bun test -t "underbrace"                    # tests matching a name
```

- Bun is not installed on this Mac (Node 25 via nvm is). `node server.js` and `node validate.js` both work; only `bun test` and the `js run` checks inside `validate.js` (which start `bun`) need Bun installed.
- `validate.js` posts each `cpp run` / `challenge` block to `${LEARN_URL:-http://localhost:4321}/api/run` and runs DOM-free `js run` blocks under `tools/js-harness.js`, comparing against the following output block.
- `tests/validate-js.test.js` hardcodes `cwd: "D:/BCIT/learn"` (the original Windows checkout); it fails on any other machine until that path is changed.
- Lesson files must be LF; a CRLF file fails the front-matter check.

## Architecture

- `server.js`: static file server plus `POST /api/run` (compiles C++ with local g++/clang++, `-std=c++20`, 5 s limit, stdin supported; falls back to proxying wandbox.org if no compiler), `/api/health`, `/api/visitors`, and stateless teaching endpoints `/api/echo`, `/api/echo-nocors`, `/api/slow` used by COMP 4537 lessons.
- `index.html` + `app/main.js`: hash router. Navigation is course → module → lesson. `courses/index.json` lists courses, each with `modules[]`; every module is its own folder `courses/<module-id>/` with `course.json` (`lang`, title, `chapters[].lessons[] = {id, title, file}`), `chapters/NN-slug.md`, optional `glossary.json`, `sheet/` (printable cheat sheet HTML), `practice/`, and `_SOURCE-NOTES.md`. Module ids follow `<course>-<suffix>`; COMP 4736 uses `-p<N>` (Part N; the combined Parts 6 and 7 deck is `-p6`) and `-midterm`.
- `app/markdown.js` renders lessons; fenced blocks dispatch to `runner.js` (C++), `jsrunner.js`/`jsformat.js` (JS/HTML), `challenge.js`, `quiz.js` + the `q-*.js` question types (they self-register on import in `main.js`), `diagram.js`/`diagram-curve.js`, `playback.js`, and `widgets.js`. Math rendering is `app/math.js` (a hand-written LaTeX subset).
- `app/progress.js`: per-course progress and a review queue (missed quiz items re-asked until answered right twice), plus one-time `localStorage` migrations.
- Widgets: each `app/widgets-*.js` exports a `WIDGETS` map of name → mount function. **Adding a widget touches three places:** the `WIDGETS` export in its file, the import + spread into `REGISTRY` in `app/widgets.js`, and the hardcoded `WIDGETS` set at the top of `validate.js` (otherwise validation rejects the name). Document it in the AUTHORING.md widget catalogue.
- Animations are built on `app/playback.js` (`createPlayback({count, unit, stepMs, onFrame(pos), ...})`); `onFrame` draws a pure function of `pos`, no timers in the widget. Reference implementation: `line-code-play` in `app/widgets-net3.js`.
- `games/` and many `app/widgets-*.js` files were built for courses that have since been removed (their lessons are in git history). The widgets still work and can be reused.

## Hosting

The app is hosted on Render: a Docker web service defined in `render.yaml` (free plan, `PORT=8080`, health check `/api/health`) built from `Dockerfile` (`oven/bun` + `g++`, so `/api/run` compiles locally instead of using wandbox). The image copies only `server.js`, `index.html`, `app/` and `courses/`; anything a lesson needs at runtime must live under those paths.

## Adding a module

1. Create `courses/<id>/course.json` (copy a sibling module's).
2. Write `courses/<id>/chapters/*.md` per **AUTHORING.md**.
3. Register the module under its course in `courses/index.json` (add the course entry if new).
4. `bun validate.js courses/<id>` with the server running.
5. Add a line for it to the course list in `README.md`.

## AUTHORING.md is the contract

`AUTHORING.md` (large; read the section you need) defines lesson front matter, every fenced block type (`cpp run`, `cpp run pin`, `js run`, `html run`, `challenge`, `quiz`, `widget`, `diagram`), the widget catalogue with each widget's config, and binding content rules. The ones most often violated:

- Any C++ program reading `cin` needs a `// stdin:` line or validation times out.
- Money in prose is `\$2.50` (`\\$2.50` inside quiz JSON) so it is not parsed as math.
- Teaching lessons end with a `quiz` block; procedural lessons get a practice set before it with new numbers only.
- Processes that unfold in time get a `-play` animation built with the module.
- Prose: 500–800 words per teaching lesson, no emojis, no filler, no stage directions; headings state the fact, never the format ("Summary", "Try it"). Concrete example after every definition; label every substituted number with `\underbrace`.

## Repo notes

- The repo is public. `docs/` (design specs/plans) and `spec/` (COMP 4736 notes containing graded lab quiz transcriptions) are gitignored on purpose; never commit them.
- `.impeccable/config.json` records intentional design-lint exceptions (e.g. Arial and tight padding on printed exam cheat sheets, which follow instructor rules).
