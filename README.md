# Dice Cards

A 1v1 dice-and-card board game (Version 5) that runs in the browser. It plays offline against the AI,
and online with Firebase (sign-in, friends, guilds, ranked league).

**`index.html` is the complete, finished game.** Nothing needs to be built. Every change goes
straight into this file.

## Run it on your computer

1. Open a terminal in this folder (the one with `index.html` and `m/`).
2. Run `python -m http.server 8000` (or `python3 …` on Mac/Linux).
3. Open <http://localhost:8000> in the browser.

Don't open `index.html` by double-clicking it. With `file://` the browser blocks the files in `m/`
(hero models, boards, pictures), so parts of the game won't load. Online play needs the page served
from an address Firebase allows (the live sites, or `localhost`).

## Live sites

Every push to the `main` branch updates both:
- https://dice-cards.web.app (Firebase Hosting, through `.github/workflows/firebase-hosting.yml`)
- https://pix3lfly.github.io/dice-cards (GitHub Pages)

## What's in this folder

| Path | What it is |
|---|---|
| `index.html` | The whole game: code, styles, most art (as data URIs) and the Arabic text, in one file. |
| `m/` | Bigger files loaded when needed: hero and skin models (`*.js` holding glb data), boards, bases, music, pictures. |
| `sw.js`, `manifest.json`, `icons/` | Lets phones install it as an app and keeps files cached. |
| `firebase.json` | Firebase Hosting settings. |
| `dev/` | Working files for changing the game (below). Not loaded by the game. |

## How changes are made (`dev/`)

- `dev/add/*.js` — the add-ons. Each one is also copied into `index.html` as
  `<script id="v4_<name>">…</script>` (the "v4_" prefix is historical). To change one, edit the file in
  `dev/add/`, then replace the matching `<script id="v4_<name>">` block in `index.html` with its new text.
  A new add-on gets a new `<script id="v4_<name>">` block, placed after the add-on it must run after.
- `dev/patches.py` — changes made inside the original game code, as `(name, old text, new text)`.
  They are already applied in `index.html`; the list is the record of what was changed.
- `dev/handoff/DiceCards_v5_handoff.md` — the full change log and notes. Read it first.
- `dev/art/` — Pix's designs and the art the game pictures were cut from.
- `dev/tools/` — scripts that made art and assets (cutting pictures out of designs, sprite sheets,
  the Unreal look-test export in `dev/tools/unreal/`).
- `dev/tests/` — headless Chrome tests (Playwright) with a fake Firebase.
- `dev/firestore_rules_v*.txt` — Firestore security rules; the highest number is the newest.
- `dev/arabic/` — the Arabic translation work.

### Old, not used any more

- `dev/build.py`, `dev/sync.py` — Version 4 build scripts. They point to folders on an old workspace
  (`/home/claude/v4/…`) and need a `base.html` that is not in this repo. **Don't run them**; `index.html`
  is already complete.
- `dev/README.md`, `dev/DiceCards_v4f_handoff.md`, `dev/mdl_old/` — Version 4 notes and old models.

## Rules worth knowing before changing anything

- The game text is translated to Arabic live by code that rewrites text on the page. Code that
  watches the page must never compare page text with its own string to decide whether to rewrite it:
  the translation changes that text, and the two keep rewriting each other until the game freezes.
  Keep your own copy of what you wrote instead.
- New pictures used by add-ons are built into the page as data URIs, not loaded from `m/` through CSS.
- Never put Firebase service-account keys in this repo. Deploys use the GitHub secret
  `FIREBASE_SERVICE_ACCOUNT`.
