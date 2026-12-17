# Dice Cards - Unreal look test
# Run inside the Unreal Editor: Tools > Execute Python Script... > pick this file.
# It imports the board + 2 heroes from the .glb files next to this script, places them like the game,
# adds nicer light/post-process and puts the viewport camera at the game's camera angle.
# Nothing outside the open level and /Game/DiceCards is touched.
import os, unreal

HERE = os.path.dirname(os.path.abspath(__file__))
DEST = "/Game/DiceCards"
FILES = {"Board": "DiceCards_Board.glb", "Knight": "DiceCards_knight.glb", "Vampire": "DiceCards_vampire.glb"}

actors = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
tools = unreal.AssetToolsHelpers.get_asset_tools()
log = unreal.log

# ---------- 1. import ----------
tasks = []
for sub, fn in FILES.items():
    path = os.path.join(HERE, fn)
    if not os.path.exists(path):
        unreal.log_error("Missing file: " + path); raise SystemExit
    t = unreal.AssetImportTask()
    t.set_editor_property("filename", path)
    t.set_editor_property("destination_path", DEST + "/" + sub)
    t.set_editor_property("automated", True)
    t.set_editor_property("replace_existing", True)
    t.set_editor_property("save", True)
    tasks.append(t)
with unreal.ScopedSlowTask(len(tasks), "Importing Dice Cards models...") as st:
    st.make_dialog(True)
    for t in tasks:
        st.enter_progress_frame(1)
        tools.import_asset_tasks([t])

def assets(sub, cls):
    out = []
    for p in unreal.EditorAssetLibrary.list_assets(DEST + "/" + sub, recursive=True, include_folder=False):
        a = unreal.EditorAssetLibrary.load_asset(p)
        if isinstance(a, cls):
            out.append(a)
    return out

# ---------- 2. remove what an earlier run placed ----------
for a in actors.get_all_level_actors():
    if a.get_folder_path() and str(a.get_folder_path()).startswith("DiceCards"):
        actors.destroy_actor(a)

# ---------- 3. board (every part was saved already in place, so all go at 0,0,0) ----------
markers = {}
for sm in assets("Board", unreal.StaticMesh):
    a = actors.spawn_actor_from_object(sm, unreal.Vector(0, 0, 0))
    if not a:
        continue
    name = sm.get_name()
    if "CAM_" in name or "HERO_" in name:
        o, e = a.get_actor_bounds(False)
        for key in ("CAM_POS", "CAM_TGT", "HERO_knight", "HERO_vampire"):
            if key in name:
                markers[key] = o
        actors.destroy_actor(a)
        continue
    a.set_folder_path("DiceCards/Board")
log("Markers found: %s" % list(markers.keys()))

# ---------- 4. heroes (skeletal, playing Idle) ----------
for sub, key in (("Knight", "HERO_knight"), ("Vampire", "HERO_vampire")):
    sk = assets(sub, unreal.SkeletalMesh)
    if not sk:
        unreal.log_warning("No skeletal mesh imported for " + sub); continue
    a = actors.spawn_actor_from_object(sk[0], unreal.Vector(0, 0, 0))
    a.set_folder_path("DiceCards/Heroes")
    a.set_actor_label("DC_" + sub)
    # put the hero exactly where the game has it
    if key in markers:
        o, e = a.get_actor_bounds(False)
        a.add_actor_world_offset(markers[key] - o, False, False)
    idle = [x for x in assets(sub, unreal.AnimSequence) if "idle" in x.get_name().lower()]
    if idle:
        comp = a.get_component_by_class(unreal.SkeletalMeshComponent)
        comp.set_editor_property("animation_mode", unreal.AnimationMode.ANIMATION_SINGLE_NODE)
        d = unreal.SingleAnimationPlayData()
        d.set_editor_property("anim_to_play", idle[0])
        d.set_editor_property("saved_looping", True)
        d.set_editor_property("saved_playing", True)
        comp.set_editor_property("animation_data", d)

# ---------- 5. light, sky and post process ----------
have = {type(a).__name__ for a in actors.get_all_level_actors()}
def add(cls, loc=unreal.Vector(0, 0, 0), rot=unreal.Rotator(0, 0, 0)):
    a = actors.spawn_actor_from_class(cls, loc, rot)
    a.set_folder_path("DiceCards/Light")
    return a
if "DirectionalLight" not in have:
    sun = add(unreal.DirectionalLight, unreal.Vector(0, 0, 2000), unreal.Rotator(0, -50, 35))
    sun.light_component.set_editor_property("intensity", 6.0)
    sun.light_component.set_editor_property("atmosphere_sun_light", True)
if "SkyLight" not in have:
    sky = add(unreal.SkyLight)
    sky.light_component.set_editor_property("real_time_capture", True)
    sky.light_component.set_editor_property("intensity", 1.2)
if "SkyAtmosphere" not in have:
    add(unreal.SkyAtmosphere)
if "ExponentialHeightFog" not in have:
    add(unreal.ExponentialHeightFog, unreal.Vector(0, 0, -800))

ppv = add(unreal.PostProcessVolume)
ppv.set_editor_property("unbound", True)
s = ppv.get_editor_property("settings")
for prop, val in (("bloom_intensity", 0.9), ("auto_exposure_min_brightness", 1.0), ("auto_exposure_max_brightness", 1.0),
                  ("color_saturation", unreal.Vector4(1.15, 1.15, 1.15, 1.0)), ("vignette_intensity", 0.35),
                  ("depth_of_field_focal_distance", 0.0)):
    try:
        s.set_editor_property("override_" + prop, True)
        s.set_editor_property(prop, val)
    except Exception as ex:
        unreal.log_warning("post process %s: %s" % (prop, ex))
ppv.set_editor_property("settings", s)

# ---------- 6. camera at the game's angle ----------
if "CAM_POS" in markers and "CAM_TGT" in markers:
    loc, tgt = markers["CAM_POS"], markers["CAM_TGT"]
    rot = unreal.MathLibrary.find_look_at_rotation(loc, tgt)
    cam = actors.spawn_actor_from_class(unreal.CineCameraActor, loc, rot)
    cam.set_folder_path("DiceCards/Camera")
    cam.set_actor_label("DC_GameCamera")
    try:
        cc = cam.get_cine_camera_component()
        cc.set_editor_property("current_focal_length", 30.0)
        fs = cc.get_editor_property("focus_settings")
        fs.set_editor_property("manual_focus_distance", (tgt - loc).length())
        cc.set_editor_property("focus_settings", fs)
        cc.set_editor_property("current_aperture", 4.0)
    except Exception as ex:
        unreal.log_warning("camera: %s" % ex)
    unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).set_level_viewport_camera_info(loc, rot)

unreal.EditorDialog.show_message("Dice Cards look test",
    "Done. The board and heroes are in the level (folder 'DiceCards' in the Outliner).\n"
    "The view is set to the game's camera angle. Press Simulate (Alt+S) to see the heroes' idle animation.",
    unreal.AppMsgType.OK)
