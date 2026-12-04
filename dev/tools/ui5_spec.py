# V5 (4 Dec): Pix's window designs (matchmaking search, opponent found, battle intro, who goes first).
# Coordinates are in the 1199×1312 mock-up pixels. T = text areas to erase (live text goes there), P = portrait holes (cx,cy,r,cut_y),
# S = parts cut out as separate sprites (ring, dice boxes, roll button), C = crown icons (replaced by the game's rank badge).
SPEC={
 'search':{'T':{'title':(372,250,832,322),'msg':(308,688,902,748),'timer':(548,772,652,818),'cancel':(512,902,688,962)},
           'ring':(598.5,585.5,66,113)},
 'found':{'T':{'title':(312,255,888,335),'nl':(262,730,492,776),'nr':(708,730,948,776),'rl':(330,800,505,838),'rr':(782,800,952,838),'msg':(442,918,778,990)},
          'P':{'l':(370,609.5,110,719),'r':(829.5,608,112,719)},'C':{'l':(283,818,40),'r':(733,818,40)}},
 'intro':{'T':{'title':(366,232,836,305),'nl':(295,712,470,762),'nr':(742,712,915,762),'msg':(298,878,902,932)},
          'P':{'l':(378,587.5,109,700),'r':(823,583,105,700)}},
 'roll':{'T':{'title':(352,245,862,322),'sub':(288,390,914,434),'nl':(305,672,435,720),'nr':(772,672,922,720),'wait':(722,922,972,972)},
         'P':{'l':(371,606,101,665),'r':(836.5,598.5,98.5,662)},
         'S':{'dl':(276,736,454,892),'dr':(758,736,934,896),'btn':(208,892,528,996)}},
}
