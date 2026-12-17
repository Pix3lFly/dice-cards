Dice Cards - Unreal look test
=============================
What's inside
  DiceCards_Board.glb    the board, island, bases, portals and tile items, exactly as placed in the game
  DiceCards_knight.glb   the Knight, rigged, with its animations (Idle, attack, hit, walk, win, die, cast)
  DiceCards_vampire.glb  the Vampire, same
  DiceCards_LookTest.py  sets everything up for you
  game_view.png          the same scene in the web game, to compare

Steps (Unreal Engine 5.3 or newer)
  1. Unzip this folder anywhere (keep the files together).
  2. Open Unreal, create a new project: Games > Blank, Blueprint, no starter content.
  3. In the editor: File > New Level > Basic  (gives a sky + sun), then save it.
  4. Check Edit > Plugins: "Python Editor Script Plugin" is on (restart if you turn it on).
  5. Tools > Execute Python Script... > pick DiceCards_LookTest.py.
     It takes a minute or two. A message says when it's done.
  6. The view jumps to the game's camera angle. Press Simulate (Alt+S) to see the heroes move.
     Look around with right mouse + WASD.

Nothing in the web game changes. Everything Unreal adds is in Content/DiceCards
and in the 'DiceCards' folder of the Outliner. Running the script again replaces it.
