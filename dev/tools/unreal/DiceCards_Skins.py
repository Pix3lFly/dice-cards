# Dice Cards - Legendary skins in Unreal
# Run AFTER DiceCards_LookTest.py, in the same level: Tools > Execute Python Script... > pick this file.
# Puts the Legendary Knight where the Knight stands and the Legendary Huntress where the Vampire stands
# (those two are hidden, not deleted). Run it again any time; it replaces its own copies.
import os, unreal

HERE = os.path.dirname(os.path.abspath(__file__))
DEST = "/Game/DiceCards/Skins"
SKINS = [("DiceCards_Knight_Legendary.glb", "Knight_Legendary", "DC_Knight"),
         ("DiceCards_Huntress_Legendary.glb", "Huntress_Legendary", "DC_Vampire")]

actors = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
tools = unreal.AssetToolsHelpers.get_asset_tools()

for a in actors.get_all_level_actors():
    if str(a.get_folder_path() or "").startswith("DiceCards/Skins"):
        actors.destroy_actor(a)
level = {a.get_actor_label(): a for a in actors.get_all_level_actors()}

for fn, sub, replace in SKINS:
    t = unreal.AssetImportTask()
    t.set_editor_property("filename", os.path.join(HERE, fn))
    t.set_editor_property("destination_path", DEST + "/" + sub)
    t.set_editor_property("automated", True)
    t.set_editor_property("replace_existing", True)
    t.set_editor_property("save", True)
    tools.import_asset_tasks([t])
    sms = [unreal.EditorAssetLibrary.load_asset(p) for p in unreal.EditorAssetLibrary.list_assets(DEST + "/" + sub, recursive=True, include_folder=False)]
    sms = [x for x in sms if isinstance(x, unreal.StaticMesh)]
    if not sms:
        unreal.log_warning("Nothing imported from " + fn); continue
    a = actors.spawn_actor_from_object(sms[0], unreal.Vector(0, 0, 0))
    a.set_folder_path("DiceCards/Skins")
    a.set_actor_label("DC_" + sub)
    old = level.get(replace)
    if old:
        o, e = old.get_actor_bounds(False)          # where the game hero stands
        feet = unreal.Vector(o.x, o.y, o.z - e.z)
        o2, e2 = a.get_actor_bounds(False)
        a.add_actor_world_offset(feet - unreal.Vector(o2.x, o2.y, o2.z - e2.z), False, False)
        old.set_is_temporarily_hidden_in_editor(True)
        old.set_actor_hidden_in_game(True)
    else:
        a.add_actor_world_offset(unreal.Vector(0, 300 if "Huntress" in sub else -300, 0), False, False)

unreal.EditorDialog.show_message("Dice Cards skins",
    "Done. Legendary Knight and Legendary Huntress are in the level (Outliner folder DiceCards/Skins).\n"
    "The plain Knight and Vampire are only hidden: select them in the Outliner and press H / Ctrl+H to bring them back.",
    unreal.AppMsgType.OK)
