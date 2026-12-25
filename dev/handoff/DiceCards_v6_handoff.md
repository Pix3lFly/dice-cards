# Dice Cards — Version 6 (started 21 Dec 2026)

Read `claude/DiceCards_v5_handoff.md` first (and v4–v4f for older systems). Version 5 is locked: artifact `bca19dbb-5106-4abc-8aaf-78ec1bef4d53` (do not edit), repo branch `v5-locked`.

V6 work goes into the working game artifact `0c297988-53e6-4740-b0aa-40ecdb2eb1bc` and repo `Pix3lFly/dice-cards` main. Same editing method as V5 (repo `index.html` minus the `dev/sync.py` app bits = artifact `index.html`; `dev/patches.py`; add-ons in `dev/add/` inserted as `<script id="v4_…">`). A copy of this doc lives at `dev/handoff/DiceCards_v6_handoff.md`.

Sandbox test setup used in V6: Chrome at `/usr/bin/google-chrome` (playwright `executable_path`; `playwright install` doesn't work here), `python3 -m http.server 8799` in the repo, Lilita One from `google/fonts` `ofl/lilitaone/LilitaOne-Regular.ttf`. `/home/claude/t/ks.py` = start-screen screenshots (portrait / landscape).

## Carried over from the V5 lock
- Firebase Hosting storage quota: suggest release retention (keep ~3) and a workflow `paths-ignore` for `dev/**` — no answer yet.
- Firestore rules still to publish: v13 (chat log), v14 (report/alert caps), v15 (spectate).
- Higgsfield Plus trial until 18 Jan 2027 (no audio on the trial; Pix downloads results).
- 30 s anime short made; use undecided.
- Release reminders: notifications, money costs (Blaze), Legendary skins real money or gems, real ads, real-money payments.

## Changes
- **21 Dec — Kickstarter on the start screen** (Pix launched the campaign 21 Dec: https://www.kickstarter.com/projects/dicecards/dice-cards-1v1-board-rpg-fantasy-dice-and-card-battles/, 29 days). `dev/add/E9_kick.js` (script `v4_E9_kick`, right after E8_splash16): its own framed bubble (brown + gold rim like the login panel) holding a green "Back Dice Cards on KICKSTARTER" pill, placed UNDER the whole login panel in both views (Pix: "under the whole window, in a bubble of its own… under the login in both views"). Positions in % of the splash picture (`.s16w`): portrait x 15% y 88.4% w 70% h 5.9%; landscape x 61.2% y 85% w 33% h 9.6%. Tap opens the campaign (`window.open`, falls back to `location.href`), doesn't start the game. Arabic label when `lang=ar`. Removes itself after 21 Jan 2027 (`END`); `window.__kick=0` hides it.
  - 21:30 (Pix): the letter K became the Kickstarter K mark (white rounded tile, green `#05ce78` K, inline SVG in `.kk`), text bigger (`--kf` portrait 2.05cqh, landscape 3.4cqh) with a thick dark-green outline (`-webkit-text-stroke` + `paint-order`) so it reads clearly. 
  - 21:31 (Pix sent the official logo, dark tile + green K): `.kk` now shows his picture (`dev/art/kick/ks_logo_src.png`, 2400² → 128 px webp data URI inside E9_kick.js). Artifact version `1797881442-ec3a`.
  - **22 Dec 09:02 (Pix): Kickstarter button removed from the game for now.** E9 stays in the page but is off by default (`off = window.__kick!==1 || after END`); to bring it back, change that line to `window.__kick===0` (or set `window.__kick=1` to preview). Artifact version `1797923025-056c`.
  - Test note: in `ks.py` the `__f.ttf` route must be checked BEFORE the `fonts.googleapis` one (the CSS's relative font url resolves on that host), otherwise screenshots use a fallback font.
- **25 Dec — Choose Your Hero window restyled** (Pix sent a reference picture, `dev/art/herowin6_ref.png`: "can the select hero window have this kind of style (ignore any hero model/text/size changes)"; he **might reverse it**). `dev/add/EA_herowin.js` (script `v4_EA_herowin`, after E9): CSS only, scoped to `#mb .b4p:has(.b4c[onclick^="m3h"])` (the hero panel; the base panel is untouched). Royal-blue panel (radial `#3a6ad0 → #0f1f52`) with a bevelled gold rim (inset layers `#fff1b8 / #d9961f / #5a3408` + soft gold glow); hero icons are rounded squares (radius 13 px) with gold frames, the picked one glows gold and gets a gold ✔ badge (`.b4c.on::after`); name pills, class/stats pills, the picture+info area (`.b4s`), hero picture window (`.b4st`, gold rim + blue glow) and the skills box (`.b4k`) are navy with gold edges. No size/layout/text changes. **Undo: `window.__hw6=0`** (adds `html.nohw6`) or remove the script tag. Checked portrait 390×844 and landscape 891×411 (`dev/tests/t_play6.py <tag> "m3h('k')"`, opens the Play page offline). Artifact version `1798162328-7e99`.
