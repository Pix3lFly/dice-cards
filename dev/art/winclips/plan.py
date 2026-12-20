import json
M={'v':['6115e444-417b-43da-8a09-d0774d2802c0','852c63cb-252d-4e4a-bc9a-adb155d92bbf','2cda41fc-f4ae-4df1-ad79-aa39598707d6'],
's':['27a35893-3f14-4888-a580-ae4271c47b5c','f3d7ebb1-ecd8-4a59-8e30-85d0e08689f0','8e19df8e-4725-4b6a-8f59-e35475d765ab'],
'f':['ae0ceb02-38a7-43c5-b5a4-068723ac6d07','acefc97b-cbb8-42d4-b102-2d69906ca36a','a12dbe56-e584-431f-b70d-6684858ab857'],
'i':['a9a61d2e-9759-46aa-9944-e4d8966b4e17','acd7cb03-71be-4347-86c5-b0d7f5b8a9a5','196dae48-0fb2-4e73-90c7-2b1d94574821'],
'h':['c80d3bc4-a916-4b4a-ac6f-e49e32c01fb2','82705d7c-ec32-47eb-a064-b2e1a27c3c9f','9d237bc6-47ec-4ef3-87f9-d091cd475386']}
SC={'v':'a dark gothic castle with tall spires under a purple twilight sky with a big glowing red moon and a few bats, dead trees and red roses around the pedestal',
's':'misty enchanted ruins with old stone arches and floating glowing blue lanterns and wisps under a teal-blue dusk sky, glowing blue flowers around the pedestal',
'f':'a volcanic landscape with glowing lava falls and a smoking volcano under a warm orange sunset sky, ember sparks in the air, cracked glowing rocks around the pedestal',
'i':'a sparkling ice palace with crystal towers in a snowy land under a pale blue sky with a soft aurora, gently falling snow, ice crystals around the pedestal',
'h':'a lush magical forest glade with giant old trees, warm sunbeams through the leaves and floating leaves, ferns and flowers around the pedestal'}
DS={'v':['a pale vampire count with slick dark hair, red eyes and pointed ears, black suit and a high-collared black-and-red cape',
 'the Champion vampire skin: white-and-dark hair, ornate red-and-gold long coat with gold trim, white fur collar, high red collar',
 'the Legendary vampire skin: dark armour with gold and red trim, huge tattered red-and-black cape, holding a red fireball of blood magic, little bats around him'],
's':['a cute glowing cyan hooded ghost spirit with glowing eyes and a wispy tail instead of legs',
 'the Champion spectre skin: a cyan hooded ghost with an ice-crystal crown and ornate blue robes, holding two glowing lanterns',
 'the Legendary spectre skin: a dark-blue hooded ghost with a gold crown, ornate gold-trimmed robes and a flowing teal ghostly body'],
'f':['a young fire mage girl with red hair in a ponytail, red-and-gold robe with flame patterns, holding a flaming torch staff',
 'the Champion fire mage skin: red hair with a gold crown, ornate red-and-gold flame robe with fiery wings of flame, holding a blazing staff',
 'the Legendary fire mage skin: wild flaming red hair, gold crown, layered flame robe in red, orange and gold, holding a huge blazing staff'],
'i':['a young ice mage girl with long silver hair, blue hooded winter coat with white fur and snowflakes, holding an ice-crystal staff',
 'the Champion ice mage skin: silver hair with an ice-crystal crown, white-and-blue snowflake robe with fur, holding a snowflake staff',
 'the Legendary ice mage skin: long silver hair, big ice crown, white-and-lilac crystal gown with fur, holding a large snowflake staff'],
'h':['a young elf huntress with auburn hair, green hood and cloak, brown leather outfit, wooden bow and quiver of arrows',
 'the Champion huntress skin: auburn hair, green hood with leaves, green-and-gold cloak, leather armour, ornate golden bow and quiver',
 'the Legendary huntress skin: red braided hair under a wolf-head hood, cloak of big green leaves, leather armour, golden bow and quiver']}
ACT={'v':'raises one hand with a sly proud grin, his cape sweeps open dramatically like bat wings, a swirl of little bats bursts around him and he takes an elegant bow, then strikes a grand pose',
's':'spins happily in the air with a giggle, its glowing body swirls, blue wisps and sparkles burst around it, then it floats up and throws its arms wide in triumph',
'f':'twirls her blazing staff and thrusts it into the sky, a burst of fire shoots upward and explodes into fiery sparkles, her robe and hair flutter in the heat, then she strikes a confident pose with a big smile',
'i':'twirls her snowflake staff and lifts it high, a burst of snowflakes and ice sparkles swirls around her, her hair and cape flutter, then she strikes a graceful pose with a big smile',
'h':'draws her bow and shoots a glowing arrow into the sky that bursts into green sparkles and leaves, then spins her bow and strikes a confident pose with a big smile, her cloak fluttering'}
KS='d0c4401f-fc3c-454f-9ed3-f23e8f180fe7'
SK=['Basic','Champion','Legendary']
imgs=[];vids={}
n=0
for h in 'vsfih':
 for j in range(3):
  n+=1;key=h+str(j)
  imgs.append({'index':n,'key':key,'params':{'model':'nano_banana_3','aspect_ratio':'1:1','use_case':'characters','medias':[{'value':M[h][j],'role':'image'},{'value':KS,'role':'image'}],
   'prompt':'Use the second image only for the framing, camera, lighting quality and painted cartoon game-art style: a chibi hero standing full body, centred, on a round stone pedestal, seen slightly from above, square image. Put the character from the first image on the pedestal, keeping their design, outfit, colours and proportions exactly: '+DS[h][j]+'. Background: '+SC[h]+'. Bright, colourful, cheerful mobile-game art. Standing proud, facing the viewer. No text, no knight.'}})
  vids[key]='Victory celebration of the chibi hero on the stone pedestal. The hero '+ACT[h]+'. Golden confetti and sparkles fall around them, the background stays the same with gentle motion. Camera slowly pushes in. Same painted cartoon game-art style, keep the character design exactly, smooth animation, no text.'
json.dump({'imgs':imgs,'vids':vids},open('/home/claude/t/wc/plan.json','w'),indent=1)
print(len(imgs))
