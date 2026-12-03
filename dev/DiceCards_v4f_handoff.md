# Dice Cards — Version 4, part 6 (2 Dec – 3 Dec 2026)

Read `v4` to `v4e` first.

## Version 4 is locked (3 Dec 2026, 10:37 Cairo)
- **Locked copy of Version 4 (never edit):** https://claude.ai/artifact/Y96GvC8hZ4z8bFfe9B7Div
  - slug `fc2c7fc5-4dd2-419c-8f3e-51a186dbdfff`, version `1796287022-646b`, title "Dice Cards — Version 4 (locked)".
  - It is a byte-for-byte copy of all 55 files of the working game at version `1796285820-2b8e`; every sha256 matches.
- **Repo:** branch `v4-locked` = commit `c668834`. Pushing tags fails through the proxy, so a branch is used instead.
- The working game (`0c297988-…`) stays the place for later updates.
- Locked V3 stays as it was.

## Since the first v4f notes (3 Dec morning)
- **New Default board** = Pix's "Floating Island Board": `m/board4.js` (`__B4B64`, scene `board4`, `dc_board '4'`), built by `dev/tools/b4_build.py src.glb 262 b4.glb 4096 88 .204 .358`.
  - About 390k triangles; mid .645.
  - The dice is ×1.12 (`__dK4`) and lands at z −0.108·scale (`__dieZ`, `__dZ4`).
  - The top-right portal is raised +.08 (`__p6up4`).
- The diorama board (`'3'`) is now "Board 3" (owner only) and keeps its look pass and its tweaks.
- **Settings for owners:** Default `'4'`, Board 1 `'2'`, Board 2 `'1'`, Board 3 `'3'`.
- **Play page** re-fits when opened again, after a resize, or when it doesn't fit (`fit.fresh`), so it no longer stays zoomed in after a match.

## Latest
- Artifact `0c297988-53e6-4740-b0aa-40ecdb2eb1bc`, version `1796259336-a6a4` or later. Repo `Pix3lFly/dice-cards`.
- Pix published Firestore rules v11.
- **Pix's rules**
  - Every change goes on all boards unless he names one.
  - No Meshy work unless he asks. His main account renews 11 Dec; he has 300 credits on another account.
  - On hold:
    - automated full-match tests;
    - store package and trailer;
    - the Legendary skins money decision (ask before release).
  - Don't change the sudden-death sky.
- **Link preview picture:** `thumb.jpg` (1200×630, Knight, Fire Mage and Ice Mage in their Legendary skins under the logo). It is linked by `<link rel="artifact-thumbnail">` after `<title>`, a patch in `patches.py`. The picture is built by `/home/claude/th/make4.py`.

## Boards
Settings → Board style, `localStorage dc_board`.
- The option is shown to owner accounts only. Everyone else always plays the Default board.
- `window.__ownAcct()` checks the owner uid and caches the answer in `localStorage dc_own`, because login finishes after start-up.

| Name in Settings | `dc_board` | What it is |
|---|---|---|
| **Default** (the default) | `'3'` | Pix's FloatingIslandDiorama: `m/board3.js`, `window.__B3B64`, scene name `board3` |
| Board 1 | `'2'` | Pix's first whole-board model: `m/board2.js`, scene name `board2` |
| Board 2 | `'1'` | The old 3D island and the 20 island tiles |

**Loading and memory**
- Both whole-board models share one loader in `35d_island3d.js` (the `WB` table, plus `CUR`).
- Only the board in use stays loaded; the other is freed (geometry, textures and its script tag).
- A board file only starts downloading once the start screen is gone (`afterSplash`).
- `53_ctxlost.js`: if the phone drops WebGL in the background and it hasn't come back 4 s after return, a "Reload game" button appears.

**Default board (Board 3) details**
- Built by `dev/tools/b3_build.py src.glb 245 b3.glb 4096 88`, the same steps as `b2_build`. Pix's 97 MB source is not in the repo.
  - The tile centres were measured from the model's red rim rings.
  - It is warped so the tiles sit on the grid, cut to about 405k triangles, with tile tops at 0.311 and the centre top at 0.6489.
- Look shader `b3fx` (35d): more colour contrast (stronger on already-saturated colours), one shared light, and a dark band at each tile's top edge. `window.__b3fx=0` turns it off.
- The enemy base (tile 12) is 20% bigger (`__WBk12`); a castle as the enemy base is ×0.8 on top of that, on every board.
- The top-right portal (tile 6) is raised: +.16 on Default, +.12 on Board 1 (`20_portal.js`, `__p6up3` / `__p6up1`).
- On the whole-board models the board draws over the bases where they overlap: `20b_nb4.js` sets base renderOrder to −4.6.
- On Board 1, normal tiles near the bases cut a hole in the base (shader `uT`/`uOn`). This applies to `dc_board` `'2'` and `'3'`.

**Outlines (`50_ink.js`)**
- The outline shells use a lighter copy of each model (`lightGeo`, vertex clustering in 8 cm cells; `__inkCell`, `__inkFull`). This roughly halved triangles per frame on the island board.
- Board 2: thicker island outline (`isl1` .0076) and a ×1.5 rock underside below the water (`rock1`); thinner portal outline (`portal1`); tile rim .024.
- Board 1: board outline .006.
- Heroes:
  - outlines are pushed slightly back in depth (`VSH`);
  - the camera near plane is 0.6, which fixed the green see-through huntress on phones.

## Board props
- `52_props3d.js` makes only the sword (`atk`) and shop 3D: `m/pr4_atk.js` and `m/pr4_shop.js`, with shops facing the centre.
- The sword is 1.38 high; the outline is .0052 (`__pr4W`).
- All other props, and the monster duel, are back to the flat sprites. The other `m/pr4_*.js` files are still in the repo, unused.
- The 6 old orbit crystals around the centre are hidden (patch "no orbit crystals").

## Heroes on the board
- Champion skin: ×1.1 size and glow. Legendary skin: ×1.2 (`__skF(i)`). The jail cage follows the size (patch "cage fits hero").

## Hand cards (`34b_cardbig`)
- Cards are 20% bigger. With 5 or more they overlap so they fit on one row.
- The "Tap a card" hint is kept above the cards.
- While a card is picked, the 1 s turn timer updates only the clock text (patch "timer no rerender while card picked"). Before, it re-rendered the hand and board, so the picked card and its target glow jumped.

## Menus
- **Play page:**
  - `fitMenu` no longer zooms `#mb` on the Play page (patch "fitMenu not on play page", plus CSS in `19_battle`);
  - the page zoom is locked (`fit.s`).
- **Arsenal on PC (landscape):**
  - the Heroes page uses CSS (`zoom:.8; width:80%`) instead of a script that re-zoomed after every rebuild;
  - the Bases page's fit-zoom only gets smaller while you stay on it (`15_coll.js`, `lk`).
- **Hero upgrade shard costs** (`LV`): 2, 4, 8, 15, 30, 60, 120, 200, 300, 400. Maxing one stat takes 1139 shards. The owner panel can still override `LV`.

## Arabic
- About 70 new entries in `46a_ardict.js`, plus pattern rules in `46b_ar.js`. They cover the skin window, quests, settings, tutorial tips, the Sparky idle lines, social, mail, the shop strip, sudden death and the reload prompt.
- `window.__arMiss()` lists texts that still have no Arabic. Only names, guild names and the version text are left.
- In Arabic, the skin window title is upright with padding, so its first letter isn't cut off.

## Test tools (in `/home/claude/t`)
- `meas_b1x.py` = Board 2 (`'1'`), `meas_b2x.py` = Board 1 (`'2'`), `meas_b3x.py` = Default (`'3'`), `meas_def.py` = no saved board choice.
  - Board 1 uses a light stand-in (`b2t.js`).
- `msd.py`: the menu tester at PC size (1280×720).
- `msar.py` / `meas_ar.py`: Arabic versions of the menu and match testers.
