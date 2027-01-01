/* TEST (branch c3-pixel-test): the icons as pixel pictures, 24 px, all of them our own drawings. The list RU says what gets which picture; checked against RO's item texts. The one icon list for things (his wish, 2026-12-29, 20:06: "you lack consistency"). Every window asks here: C3I("Fire Arrow") gives the ready icon, C3I.of("Fire Arrow") its name and color. A new thing gets its icon HERE, never in a window. The icons are Tabler's (MIT), loaded by the chat; only the arrow is stored as a drawing, because he chose this one and older sets don't have it. Loaded before each window. */
(function(){
const C={amber:'#EF9F27',gold:'#C98A12',blue:'#378ADD',green:'#639922',red:'#E24B4A',purple:'#7F77DD',teal:'#1D9E75',coral:'#D85A30',pink:'#D4537E',gray:'#888780',brown:'#A0703C'};
/* all arrows have one shape (his choice, number 2), the color is the element */
const ARROW='<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-.125em"><g transform="rotate(180 12 12)"><path d="M14 7v3h3l3 -3h-3v-3l-3 3"/><path d="M14 10l-9 9"/><path d="M5 15v4h4"/></g></svg>';
const AC=[[/fire|flare|flame/,'coral'],[/crystal|frozen|ice|water|frost/,'blue'],[/wind|lightning/,'green'],[/stone|earth/,'gold'],[/rusty|poison|venom/,'purple'],[/silver|holy|steel|iron|oridecon/,'gray'],[/shadow|curse|counter evil|dark/,'pink'],[/immaterial|ghost|soul/,'teal']];
const KI=[['red herb','leaf','red'],['red blood','droplet','red'],['yellow herb','leaf','amber'],['white herb','leaf','gray'],['blue herb','leaf','blue'],['bullet|shell bullet|sphere pack','point','gray'],['weight','weight','gray'],['card$','cards','purple'],['fly wing|butterfly wing','feather','blue'],['orange potion','flask','coral'],['yellow potion','flask','amber'],['white potion','flask','gray'],['blue potion','flask','blue'],['green potion','flask','green'],['concentration potion','flask','teal'],['awakening potion','flask','purple'],['berserk potion','flask','pink'],['potion','flask','red'],['magnifier','search','blue'],['bottle|flask|tube|vial','bottle','teal'],['yggdrasil','leaf','green'],['herb|leaf|leaves|mint','leaf','green'],['clover','clover','green'],['flower|blossom|rose|petal|hinalle|aloe|illusion flower','flower','teal'],['mushroom|spore','mushroom','purple'],['seed|bud|cotton|sprout','seedling','green'],['root|stem|maneater|bark|cactus|moss|fern','plant','brown'],['trunk|wood|log|branch|bamboo|resin','wood','brown'],
['strawberry|grape|apple|fruit|berry|banana|orange|lemon|pumpkin|melon|sweet potato|carrot|potato|yam','apple','red'],['honey|jelly|candy|sweet|cake|chocolate|bread|cheese|ice cream','cookie','amber'],['milk','milk','gray'],['meat|monster.s feed|steak','meat','red'],['fish|fin$|scale|gill|shellfish|clam|conch|starfish|octopus|tentacle','fish','blue'],['egg','egg','amber'],['mucus|slime|blood|bitter|poison|oil|garlet|acid|liquid|tear|dew|sticky','droplet','green'],['jellopy|crystal|zargon|gem|gemstone|sapphire|ruby|opal|topaz|garnet|amethyst|aquamarine|zircon|sardonyx|emerald|pearl|diamond|jewel|jade','diamond','blue'],['ore|iron|steel|coal|phracon|emveretarcon|elunium|oridecon|stone|red blood|green live|mystic frozen|rough wind|brigan|metal|gold|silver|copper|cobaltblue','hexagon','gray'],
['bone|skull|skel|rib','bone','gray'],['tooth|fang|horn|claw|nail|beak|talon|hoof|spike|thorn|needle|stinger|mandible|snout|jaw|mouth','dental','gray'],['canine|nipper|sting|scythe|quill','dental','gray'],['peeling|shell|carapace|chitin|insect|feeler|worm|cocoon|spiderweb|cobweb|bug|antenna|leg$|legs$','bug','coral'],['feather|wing|plume','feather','blue'],['bat','dental','gray'],['skin|leather|fur|hide|pelt|wool|fluff|tail|mane|hair|moustache|beard|paw|foot','paw','brown'],['cloth|rag|robe|ribbon|bandage|patch|shirt|bandana|fabric|string|thread','shirt','brown'],
['voucher|scroll|book|page|paper|letter|cookbook|diary|note|slip|coupon|ticket|invitation','file-text','brown'],['box|chest|package|gift|present','gift','amber'],['zeny|coin','circle-letter-z','gold'],['clock|needle of alarm|hand$','clock','blue'],['key','key','gold'],['bell|music|whistle','bell','gold'],['doll|puppet|toy|pacifier|nursing','horse-toy','purple'],['eye|eyeball','eye','purple'],['heart','heart','red'],['cyfar|dust|powder|sand|star','sparkles','purple'],['level [0-9]','wand','purple'],['ice|wind of|great nature|flame heart|emperium|bradium|carnium|shadowdecon|zelunium|coral|glass|bead|rune','hexagon','teal'],['anodyne|panacea|detrimindexta|karvodailnirol|alcohol|ale|ment|ink|rouge','flask','red'],['mask|hat|circlet|stocking|skirt|panty|uniform|silk|lace|frill|protector','shirt','brown'],['necklace|amulet|armlet|ring|badge|manacles|handcuffs|horseshoe|izidor','medal','gold'],['tongue|gore|lips|canine|whiskers|cell|spawn|chrysalis|bacillus','paw','coral'],['nut|acorn|cacao|pineapple|pumpkin|twig|plant|grass|grit','seedling','green'],['noodle|bao|yuebing|cookie|cooking|chef|ladle|spoon','tools-kitchen-2','amber'],['bag','shopping-bag','brown'],['trap','target','red'],['lantern|flashlight|candle|firecracker','flame','amber'],['chart|statement|bill|union|foolishness|mind','file-text','brown'],['mud|lump|gas','cloud','gray'],['soul|memento|worn out|old|rust|broken|dull|decayed','hourglass','gray']].map(k=>[new RegExp('(^|[^a-z])('+k[0]+')','i'),k[1],k[2]]);
/* gear, by the word in brackets behind its name ("Falchion [4] (weapon · ATK 39)") or by its place */
const GK=[[/shoes/,'shoe','brown'],[/shield/,'shield','blue'],[/cloak|garment/,'jacket','teal'],[/accessory/,'diamond','teal'],[/head/,'crown','amber'],[/armor/,'shirt','blue'],[/weapon/,'sword','gray']];
const BOW=/\bbow\b|crossbow|arbalest/i;
const of=(t,place)=>{t=String(t==null?'':t);const m=t.match(/ \(([^()]*(?:\([^()]*\)[^()]*)*)\)$/),n=(m?t.slice(0,m.index):t).replace(/ \[\d\]$/,''),l=n.toLowerCase(),b=String(place||(m&&/^(weapon|armor|shield|head|shoes|cloak|accessory|garment)\b/.test(m[1])?m[1].split(' ')[0]:'')).toLowerCase();
if(!b&&/\barrow\b|\barrows\b|quiver/.test(l)){const q=AC.find(k=>k[0].test(l));return ['arrow',q?q[1]:'brown']}
if(!b&&/\bcard$/.test(l))return ['cards','purple'];
if(/weapon|^$/.test(b)&&BOW.test(l))return ['bow','brown'];
const g=b&&GK.find(k=>k[0].test(b));if(g)return [g[1],g[2]];
const k=KI.find(k=>k[0].test(n));return k?[k[1],k[2]]:['package','gray']};
/* first rules: what RO's picture shows, looked at one by one (435 goods). A picture here is always our own drawing */
const RU=`cacao$=pod:amber
silvervine fruit$=pod:green
blacksmith blessing$=blessing:pink
bottle grenade$=firebottle:red
acid bottle$=bottle:green
plant bottle$=bottle:brown
marine sphere bottle$=orb:black
glistening coat$=flask:gray
medicine bowl$=bowl:white
holy water$=bottle:gold
concentration potion$=bottle:coral
awakening potion$=bottle:green
berserk potion$=bottle:red
old blue box$=chest:blue
old purple box$=chest:purple
old card album$|level \d+ cookbook$=book:brown
memento$=chest:gray
dark bible$=book:purple
fire amulet$|ss charm f$=talisman:red
ice amulet$|ss charm w$=talisman:blue
wind amulet$|ss charm l$=talisman:green
earth amulet$|ss charm g$=talisman:brown
ss charm$=talisman:amber
^amulet$=talisman:amber
evil horn$=horn:black
nose ring$=ring:gray
reins$=ring:gold
old broom$=broom:brown
black ladle$|spoon stub$=ladle:gray
^ice cream$=icecream:pink
edible mushroom$=mushroom:brown
emperium$=crystal:gold
sardonyx$=diamond:pink
zircon$=diamond:green
pearl$=orb:white
^elunium$=ball:gray
jellopy$=shard:white
spawn$=point:purple
mushroom spore$|poison spore$=point:brown
powder of butterfly$=heap:white
chrysalis$|earthworm peeling$=worm:brown
insect feeler$=tail:pink
rotten bandage$|elixir bandages$=rope:cork
^fin$=batwing:red
immortal heart$|heart of mermaid$=heart:red
black hair$=hair:black
chivalry emblem$=emblem:red
^alcohol$=tube:gray
explosive powder$=heap:black
oil bottle$=bottle:black
cooking oil$=bottle:gold
cooking skewer$=spike:gray
makibishi$=shuriken:gray
sweet sauce$=bottle:pink
savory sauce$=bottle:amber
spicy sauce$=bottle:coral
flame stone$=orb:red
ice stone$=orb:blue
wind stone$=orb:green
^stone$=hexagon:brown
brigan$=hexagon:red
stone of sage$=hexagon:red
rusty iron$=ingot:gray
[a-z]+ cooking kit$=tools-kitchen-2:amber
combination kit$=pot:gray
witherless rose$=flower:red
bookclip|leaf bookmark=singleleaf:brown
jellyfish=dish:brown
sweet rice=riceball:white
core jelly=bead:teal
starfish=coral:blue
cookbook|book|bible|kafra legend|chef king|magicbook|album|logbooks=book:red
yggdrasil berry=bead:amber
dew laden moss=heap:green
cactus needle|bee sting|porcupine quill|quill=spike:paper
nose ring|manacles|handcuffs|tangled chains|heavy chain|chain|reins=chain:gray
cattle ring=chain:gray
swordman soul=ghost:red
cursed water|evil water=bottle:purple
^coal$|black charcoal=hexagon:black
live coal=hexagon:red
gauntlets=armor:gray
rib of jormungand=bone:gray
shield piece|piece of shield=shield:blue
piece of black cloth=shirt:black
worn cloth piece=shirt:white
^fragment$|metal fragment=gear:gray
fireworks|firecracker=flame:amber
^basil$=leaf:green
^punisher$=spike:brown
^rouge$=jar:red
iron maiden=chest:gray
tengu nose=mask:red
incubator|dehumidifiers=gear:gray
^repair [a-c]$=tube:green
sandpaper|sharp paper=file-text:brown
wheel of the unknown=gear:gray
moving black|coagulated=orb:black
blood beginner|blood thirst=orb:red
chills of death=orb:blue
warrior.s will|will master|courage|wind general=emblem:red
card$=cards:purple
^zeny$=circle-letter-z:gold
bill of birds=beak:amber
billow=orb:blue
izidor=flower:red
aloevera=jar:cork
jellopy|jejellopy=shard:blue
zargon=bead:green
garlet=bead:purple
scell|jubilee=shard:amber
cyfar=crystal:purple
^grit$|fine grit=crystal:gold
foolishness of the blind=singleleaf:gray
orcish voucher|orc warlord token|wootan.s token|megalithic token|valkyrie.s token|token of|symbol of a brave=emblem:gray
heroic emblem|emblem of|pharaoh emblem|badge|heart hunter.s seal|crest piece|ba gua|proof of|prize of|hero.s=emblem:red
chivalry emblem=bottle:red
rose quartz=diamond:pink
cat.s eye=bead:green
cat tread=paw:brown
stone heart=armor:gray
horseshoe=horseshoe:gray
sputum=flask:amber
^ripple$=flask:blue
sinew|tendon$=rope:red
spool=rope:brown
needle of alarm=clock:gold
lava essence=flask:coral
root of stone=root:gray
dragonball=orb:amber
goddess tear=bead:blue
piece of egg shell|tiny egg shell=egg:white
skeletal armor|armor|cuirass=armor:gray
wooden heart=heart:brown
immortal heart|heart of mermaid=heart:pink
glacial heart=heart:blue
boy.s pure heart=letter
black cat doll=horse-toy:purple
bell$=bell:gold
card album=book:purple
certificate|coupon|ticket$|research (chart|document)|payment statement|union of tribe|contract|recruitment|envelope=file-text:brown
key$|key of|key box=key:gold
wing of verdure=orb:gold
scroll|^level \\d|pentacle|music box|firework=wand:purple
letter|paper|page|bill|invitation|clue=file-text:brown
self-portrait|portrait|red frame|^frame=frame:red
box|chest|package|gift=@box
quiver=quiver:@el
arrow=arrow:@el
shuriken|^vane$=shuriken:gray
kunai|knife|dagger|bloody edge|blade lost|spear blade|sword|hilt|scimitar|weapon=@blade
cannon ball|ammunition|crude ammo|makibishi=ball:@el
grenade|detonator|bomb$|bottle grenade=ball:red
cartridge|bullet|shell bullet|bloody shell|jacket=point:@el
revolver|shotgun|launcher|slingshot|missile=gun:gray
chocolate|cacao|cocoa|buche|stolen cocoa=chocolate:red
rice cake|moon cake|mooncake|yuebing|plain rice=cookie:white
potato chips=gear:green
juice|soda|cocktail|cocoa$|rafflecino|sunset on=juice:@fruit
ale$|liquor|wine|alcohol$|bracer=bottle:amber
tea$|soup|stew|gravy|sauce|marinade|noodle|leche|sago|beans$|gulaman|jam$=noodles:amber
dyestuff|paint=bowl:@color
milk=milk:gray
nursing bottle=milk:gray
rice ball doll=horse-toy:amber
doll|puppet|pacifier=horse-toy:purple
rice ball=riceball:white
candy|jelly bean|peeps|marshmallow=candy:pink
ice cream=cake:blue
pudding|custard|tart|pie$|cake|pancake=cake:pink
cookie|bao$|^bun$=cookie:amber
bread|toast|sandwich=bread:brown
cheese=cheese:gold
honey|royal jelly|delicious jelly=jar:amber
banana=banana:gold
grape=grape:purple
carrot=carrot:coral
jack o|pumpkin lantern|pumpkin decoration=jack:coral
steamed|grilled|roast|fried|cooked|satay|kebob|feast|gratin|salad|skewer$|steak|beef|sausage|ribs|dish=dish:brown
pumpkin=pumpkin:coral
strawberry|berry|asai=strawberry:red
unripe apple=apple:green
apple$|jellop=apple:red
lemon=citrus:gold
orange$|mora mandar|kaong|langka|macapuno=citrus:coral
peach|fresh pear|melon|ripe watermelon|pineapple|coconut|prickly fruit|fruit|watermelon=@fruit2
potato|yam$=tuber:brown
shrimp|crab(?! shell)=shrimp:coral
squid$|octopus|tentacle|kraken|seafood=tentacle:pink
chile=carrot:red
spice=heap:@color
meat|feed$|clam flesh=meat:red
luxurious pet food|pet food|grain$|canned|bad canned|can2=shopping-bag:brown
fish tail|fish.s tail|fish(?!erm)=fish:blue
mushroom|spore=mushroom:red
egg yolk|egg$|immortality egg=egg:amber
clam shell|conch=clam:paper
syrup|raffle sap=flask:@color
red slim|slim red|condensed red=slim:red
yellow slim|slim yellow|condensed yellow=slim:amber
white slim|slim white|condensed white|enriched slim pot=slim:white
white potion=flask:gray
yellow potion|golden potion=flask:amber
blue potion|sp increase=flask:blue
green potion|poison bottle|poison kit=flask:green
orange potion=flask:coral
concentration=flask:teal
awakening|purple potion|violet potion=flask:purple
berserk=flask:pink
empty potion bottle=flask:glass
empty bottle|^bottle|oil bottle|throwing bottle|small bottle|pet bottle|suspicious bottle|cooking oil=bottle:gray
detrimindexta|incandescence=tube:coral
karvodailnirol=tube:blue
alcohol|test tube|glass tube=tube:gray
anodyne=bottle:blue
panacea|eye drops|holy water=bottle:teal
squid ink|sea ink|reagent|lubricant|fuel|cursed water|evil water|animal gore|blood of|monster blood|monster juice|spirit liquor|flexible tube=bottle:@color
potion=flask:red
magnifier=search:blue
mirror=mirror:gray
amulet|talisman|necklace|soa charm|ss charm|ornament|crown piece=medal:gold
ring$|bracelet|armlet|andvari=ring:blue
crown|circlet=crown:amber
helm|helmet=armor:gray
hammer|pestle|chisel=hammer:@metal
anvil=anvil:@metal
wrench|pick$|shovel|broom|farming|ladle|spoon|needle|screw|sewing=spike:gray
gear|cogwheel|engine|component|parts?$|device|core$|cube|kit$|converter=gear:gray
trap|ora ora=target:red
candle=candle:red
matchstick|firecracker|flame$=flame:amber
lantern|flashlight=lantern:gold
clock|watch=clock:blue
red herb=leaf:red
yellow herb=leaf:amber
white herb=leaf:gray
blue herb=leaf:blue
herb=leaf:green
four leaf clover|clover=clover:green
raccoon leaf|leaf|leaves|leaflet|ectoplasm$=singleleaf:green
hinalle|^aloe$|^ment$|flower|blossom|tulip|lotus|bouquet|rose$|^iris$|basil|amoena|pellet|snow flip|peony=flower:@flower
yggdrasil seed|sprout|^shoot$|plant$|soft plant|plant neutrient|seed|singing plant|blade of grass|young twig=seedling:green
yggdrasil dust=heap:green
acorn=acorn:brown
great nature=seedling:amber
bamboo=stem:green
vine|rope|elastic|tassel|string$|yarn=rope:cork
dead branch|branch|gnarl=plant:brown
root=root:brown
stem=stem:green
trunk|^log$|burnt tree|wood block|wooden block=wood:brown
resin|sap liquid|resin|sticky mucus|slimy|fluid|liquid|acid|venom$|poison$=droplet:green
dew|tear|water=droplet:blue
garment|manteau=jacket:teal
butterfly wing|butterfly hair=butterfly:coral
moth wing=butterfly:brown
fly wing|dragonfly|queen wing|fairy wing=wing:gray
evil wing=batwing:purple
wing of red bat|bat wing=batwing:red
bat cage|cage$=lantern:gray
feather=@feather
fluff|cotton|snowball|dustball=fluff:white
moustache|hair|mane|daenggie|wig$|whiskers=hair:@hair
tail|yoyo tail=tail:@tail
tongue=tongue:red
lips=tongue:pink
gill|^fin$=scale:red
turtle shell|broken shell|old shell=carapace:green
snail|round shell|shell of|spiral=shell:brown
crab shell|solid shell|scale shell|^shell$|deep sea shell=carapace:coral
rainbow shell|glitter shell|bug shell|husk|chrysalis|worm peeling|peeling|burning bug=bug:@bug
scale=scale:@scale
antennae|feeler=plant:coral
ant jaw|ant.s jaw|pincher|nipper|mandible|scorpion claw=jaw:brown
leg$|legs$|limb$|scythe=leg:green
webfoot|footskin|mitten|gauntlet|hand of god=paw:brown
worm|earthworm=worm:brown
cobweb=web:gray
horn=horn:paper
sharp scale=dental:gray
claw|talon=dental:gray
tooth|fang|canine|nail|denture|jawbone|spike|mouth|spine=dental:gray
skull|jormungand=skull:paper
bone=bone:gray
eye=eye:purple
head$|neck of=horse-toy:green
spawn|cell$=point:green
bacillus=fluff:pink
skin|leather|fur$|hide$|hatchling=fur:@fur
panty|frill=fur:amber
red blood=orb:red
crystal blue=orb:blue
wind of verdure=orb:gold
green live=orb:green
flame heart|burning heart|vital=heart:red
mystic frozen|snow crystal|ice|frozen|icicle|glacial=crystal:blue
rough wind=bolt:green
emperium=diamond:gold
elunium|oridecon|bradium|carnium|shadowdecon|zelunium=@ore
star crumb=sparkles:gold
star dust|stardust|witched starsand|sand$|dry sand|fine sand|sand clump|starlight=heap:gold
powder|dust=heap:@color
coral=coral:red
iron ore|ore$|dynite|phracon|emveretarcon|brigan|iron$|coal|stone fragment|^stone$|rock$|mud|lava$|stone 4th=hexagon:@stone
steel$|bullion|iron piece|iron plate|steel piece|special gold|metal=ingot:@metal
^gold$=ingot:gold
coin|gold coin=circle-letter-z:gold
topaz|amber$|citrin|yellow (gem|jewel|bijou)|bright shining=diamond:gold
red (gem|jewel|bijou)|ruby|garnet|flame gemstone|hot water|red flame=diamond:red
emerald|peridot|jade|green bijou|green land|turquoise=diamond:green
amethyst|dark crystal|crystal of darkness|cursed crystal=diamond:purple
opal|pearl|sardonyx|agate|muscovite|phlogopite|zircon|1carat|2carat|3carat|diamond=diamond:gray
biotite|pyroxene=hexagon:brown
crystal=crystal:blue
gemstone|jewel|bijou|sapphire|aquamarine|gem$|blue flame=diamond:blue
rune|billow|orb$|glass bead|moonlight|energy|granule|dusk glow|dawn essence|magic$|tempest|will of|darkness=orb:@orb
soul|spirit|ghost|ectoplasm|nightmare|whispers|grudge|agony|misery|despair|hatred|wrath|dream|cursed seal|evil mind|air$|cloud|gas|breath=ghost:@orb
stone|ore=hexagon:@stone
fragment|piece|shard|particle|point$|essence|odium|rindium|redium|purdium|whidium=shard:@color
spider web=web:gray
mask|masque=mask:red
shoes|sock|stocking|shorts=shirt:red
cloth|clothes|robe|kimono|uniform|shirt|fabric|silk|tuxedo|apron|muffler|scarf|bandage|frill|skirt|pinafore|belt|lace|ribbon|panty|protector|hat$|glasses|sandpaper|suit$=shirt:@color
bag$|bag of|backpack|basket=shopping-bag:brown
pot$|kettle|pan$|cookpot|porcelain|chung jah|jar$|flowerpot=pot:gray
china|plate=bowl:white
fan of|statue|tuned=emblem:gold
hourglass|memento|rusty|old |broken|worn=hourglass:gray
modification module|automatic module=gear:teal
sphere=ball:@el
sushi|mochi=riceball:white
tom yum|curry=bowl:gold
biscuit=cookie:amber
anchovy|bonito|marlin=fish:blue
burito|ration|pastry|bearfoot|bundle of food=bread:brown
bubble gum=candy:pink
ice pop|sograt|vermilion|tristan=juice:pink
synthesisbox|combination|bundle|pack$|cash$|special$=gift:purple
blueprint|report|document|file|permit|receipt|memo|autograph|study|certification|recipe|secret art|language|record|message|manual|guide|boarding|^pass$|license|archive|insurr?ance|data$|order$|ad$|spell$|adventure card|parchment|the sign|picture=letter
tablet=frame:gray
tonic|elixir|medicine|cure free|vitata|pilule|antidote|counteragent|solution|mixture|vigorgra|toxin|paralyze|leech end|oblivion|pyrexia|venom bleed|perfume|adhesive|daehwandan|coat$|sample|soapstone=flask:@color
effect=sparkles:purple
blessing$|dew$|symbol|opportunity|pontifex|lament|twinkle=sparkles:gold
etherium|elyumina=crystal:teal
etherdeocon|muspellium=crystal:purple
rough mineral|mineral|relic=hexagon:gray
token|medal|mark$|badge|button|brooch|thimble|honor|agimat|the cross|gleipnir=medal:gold
flute|megaphone|short=horn:brown
lamp$|lights$=lantern:gold
gunpowder=heap:black
embryo=egg:amber
weeds=seedling:green
toolbox|pencil case|small pocket|belongings|baggage|summer outfit=shopping-bag:brown
trophy|recipient|harness=chain:gray
pail|brush|hoe|scourer|picks|radar=hammer:brown
medusa=skull:gray
ancilla|[a-z .]*lv\\.? ?\\d+$|[a-z ]*\\+\\d+%?$|[a-z]+ ?\\d+$|[a-z]+ ?\\d ?lv\\.?$|goddess|hawkeye|wolf orb|power$|speed of light|muscle fool|lucky day|orb$=orb:teal
locket=medal:gold
shield of king=shield:blue
mine case=chest:brown
cat can=milk:gray
hydra ball=ball:gray
master.s blush=heart:pink
little headdress=hat:brown
handkerchief=shirt:white`.split("\n").map(x=>{const i=x.lastIndexOf("=");return [new RegExp("(?:^|[^a-z])(?:"+x.slice(0,i)+")"),x.slice(i+1)]});
const CN=[["red|scarlet|blood|crimson|burning|fire|flame|heat|hot|lava|blaz|gore","red"],["blue|water|ice|cold|frozen|freez|indigo|aqua|snow|glaci|crystal","blue"],["green|poison|toxic|slime|lime|leaf|wind|ventus","green"],["yellow|gold|sand|light|star|holy|sun|dawn|agni|honey|oil|bronze","gold"],["white|silver|gray|clean|smoke|mould|wax","white"],["black|dark|shadow|ink","black"],["evil|curse|witch|soul|violet|purple|moth","purple"],["earth|brown|wood|mud|fuel|oak|tera|rotten|dirty","brown"],["orange|chile|rusty","coral"],["pink|love|butterfly","pink"]].map(k=>[new RegExp("(?:^|[^a-z])(?:"+k[0]+")"),k[1]]);
const nm=(l,d)=>(CN.find(k=>k[0].test(l))||[0,d||'brown'])[1],h=(r,l)=>r.test(l);
const EL=l=>(([[/fire|flare|flame|blaz|heat|explos/,'coral'],[/crystal|frozen|ice|water|freez|cold/,'blue'],[/wind|lightning/,'green'],[/stone|earth/,'gold'],[/rusty|poison|venom/,'purple'],[/silver|holy|steel|iron|oridecon|purif/,'gray'],[/shadow|dark|curse|blind|evil/,'pink'],[/immaterial|ghost|soul|magic/,'teal']].find(k=>k[0].test(l))||[0,'brown'])[1]);
const pick=n=>{const l=n.toLowerCase(),r0=RU.find(k=>k[0].test(l));if(!r0)return;const r=r0[1],[s,c]=r.split(':');
if(r=='letter')return 'file-text:brown';
if(r=='@box')return h(/chest|treasure|old|ore|weapon|supply|trap/,l)?'chest:brown':'gift:'+(h(/blue/,l)?'blue':h(/purple|violet/,l)?'purple':'amber');
if(r=='@blade')return h(/kunai|knife|dagger/,l)?'knife:'+nm(l,'red'):'sword:gray';
if(r=='@fruit2')return 'citrus:'+(h(/peach/,l)?'pink':h(/melon|pear|prickly/,l)&&!h(/red/,l)?'green':h(/red/,l)?'red':h(/coco/,l)?'brown':h(/mastela/,l)?'purple':'gold');
if(r=='@feather')return 'feather:'+nm(l,'white');
if(r=='@ore')return (h(/rough|ore|small/,l)?'hexagon:':'crystal:')+(h(/shadow|oridecon/,l)?'purple':h(/bradium|elunium/,l)?'teal':h(/zelun/,l)?'gold':'blue');
if(!c||c[0]!='@')return r;
return s+':'+({el:()=>EL(l),color:()=>nm(l,s=='ghost'||s=='shard'?'purple':'brown'),fruit:()=>h(/apple/,l)?'red':h(/banana/,l)?'gold':h(/grape/,l)?'purple':h(/orange|carrot|sunset/,l)?'coral':'pink',flower:()=>h(/hinalle|ment|snow|illusion|aromatic/,l)?'white':nm(l,'pink'),hair:()=>h(/gold|pixie/,l)?'gold':h(/blue|dragon/,l)?'blue':h(/burn|horrend/,l)?'red':h(/whisk/,l)?'white':'brown',tail:()=>h(/dragon|petit/,l)?'green':h(/rat|steel/,l)?'gray':h(/nine/,l)?'gold':h(/scorp/,l)?'purple':'pink',bug:()=>h(/rainbow/,l)?'purple':h(/glitter/,l)?'gold':h(/burn/,l)?'red':'brown',scale:()=>h(/shin/,l)?'gold':h(/red|fire|snake/,l)?'red':h(/ice|fish/,l)?'blue':h(/stink/,l)?'purple':'green',fur:()=>h(/tiger|leopard/,l)?'amber':h(/black|hard|silver|otter/,l)?'gray':h(/dragon|anolian|toad|comodo/,l)?'green':'brown',metal:()=>h(/gold/,l)?'gold':h(/oridecon/,l)?'purple':h(/emperium/,l)?'teal':'gray',stone:()=>h(/iron|phracon|^stone$|fragment|rock/,l)?'gray':nm(l,h(/coal|brigan/,l)?'purple':'brown'),orb:()=>nm(l,'purple')})[c.slice(1)]()};
const PX={"acorn:brown":0,"anvil:gold":1,"anvil:gray":2,"anvil:purple":3,"anvil:teal":4,"apple:green":5,"apple:red":6,"armor:gray":7,"arrow:blue":8,"arrow:brown":9,"arrow:coral":10,"arrow:gold":11,"arrow:gray":12,"arrow:green":13,"arrow:pink":14,"arrow:purple":15,"arrow:teal":16,"axe:gray":17,"ball:blue":18,"ball:brown":19,"ball:coral":20,"ball:gold":21,"ball:gray":22,"ball:green":23,"ball:pink":24,"ball:purple":25,"ball:red":26,"ball:teal":27,"banana:gold":28,"batwing:purple":29,"batwing:red":30,"bead:amber":31,"bead:blue":32,"bead:green":33,"bead:purple":34,"bead:teal":35,"beak:amber":36,"bell:gold":37,"bolt:green":38,"bone:gray":39,"book:purple":40,"book:red":41,"bottle:amber":42,"bottle:black":43,"bottle:blue":44,"bottle:brown":45,"bottle:coral":46,"bottle:gold":47,"bottle:gray":48,"bottle:green":49,"bottle:pink":50,"bottle:purple":51,"bottle:red":52,"bottle:teal":53,"bottle:white":54,"bow:brown":55,"bowl:black":56,"bowl:blue":57,"bowl:brown":58,"bowl:coral":59,"bowl:gold":60,"bowl:green":61,"bowl:pink":62,"bowl:purple":63,"bowl:red":64,"bowl:white":65,"bread:brown":66,"bug:brown":67,"bug:coral":68,"bug:gold":69,"bug:purple":70,"bug:red":71,"butterfly:brown":72,"butterfly:coral":73,"cake:blue":74,"cake:pink":75,"candle:red":76,"candy:pink":77,"carapace:coral":78,"carapace:green":79,"cards:purple":80,"carrot:coral":81,"carrot:red":82,"chain:gray":83,"cheese:gold":84,"chest:brown":85,"chest:gray":86,"chocolate:red":87,"circle-letter-z:gold":88,"citrus:brown":89,"citrus:coral":90,"citrus:gold":91,"citrus:green":92,"citrus:pink":93,"citrus:purple":94,"citrus:red":95,"clam:paper":96,"clock:blue":97,"clock:gold":98,"cloud:gray":99,"clover:green":100,"cookie:amber":101,"cookie:white":102,"coral:blue":103,"coral:red":104,"crown:amber":105,"crystal:blue":106,"crystal:gold":107,"crystal:purple":108,"crystal:teal":109,"dagger:gray":110,"dental:gray":111,"diamond:blue":112,"diamond:gold":113,"diamond:gray":114,"diamond:green":115,"diamond:pink":116,"diamond:purple":117,"diamond:red":118,"diamond:teal":119,"dish:brown":120,"droplet:blue":121,"droplet:green":122,"droplet:red":123,"egg:amber":124,"egg:white":125,"emblem:gold":126,"emblem:gray":127,"emblem:red":128,"eye:purple":129,"feather:black":130,"feather:blue":131,"feather:brown":132,"feather:coral":133,"feather:gold":134,"feather:green":135,"feather:pink":136,"feather:purple":137,"feather:red":138,"feather:white":139,"file-text:brown":140,"fish:blue":141,"flame:amber":142,"flask:amber":143,"flask:black":144,"flask:blue":145,"flask:brown":146,"flask:coral":147,"flask:glass":148,"flask:gold":149,"flask:gray":150,"flask:green":151,"flask:pink":152,"flask:purple":153,"flask:red":154,"flask:teal":155,"flask:white":156,"flower:blue":157,"flower:gold":158,"flower:pink":159,"flower:red":160,"flower:teal":161,"flower:white":162,"fluff:pink":163,"fluff:white":164,"frame:gray":165,"frame:red":166,"fur:amber":167,"fur:black":168,"fur:blue":169,"fur:brown":170,"fur:coral":171,"fur:gold":172,"fur:gray":173,"fur:green":174,"fur:pink":175,"fur:purple":176,"fur:red":177,"fur:white":178,"gatling:gray":179,"gear:gray":180,"gear:green":181,"gear:teal":182,"ghost:black":183,"ghost:blue":184,"ghost:brown":185,"ghost:coral":186,"ghost:gold":187,"ghost:green":188,"ghost:pink":189,"ghost:purple":190,"ghost:red":191,"ghost:white":192,"gift:amber":193,"gift:blue":194,"gift:purple":195,"grape:purple":196,"greataxe:gray":197,"greatsword:gray":198,"gun:gray":199,"hair:black":200,"hair:blue":201,"hair:brown":202,"hair:coral":203,"hair:gold":204,"hair:green":205,"hair:pink":206,"hair:purple":207,"hair:red":208,"hair:white":209,"hammer:brown":210,"hammer:gold":211,"hammer:gray":212,"hammer:purple":213,"hat:brown":214,"heap:black":215,"heap:blue":216,"heap:brown":217,"heap:coral":218,"heap:gold":219,"heap:green":220,"heap:pink":221,"heap:purple":222,"heap:red":223,"heap:white":224,"heart:blue":225,"heart:brown":226,"heart:pink":227,"heart:red":228,"hexagon:black":229,"hexagon:blue":230,"hexagon:brown":231,"hexagon:coral":232,"hexagon:gold":233,"hexagon:gray":234,"hexagon:green":235,"hexagon:pink":236,"hexagon:purple":237,"hexagon:red":238,"hexagon:teal":239,"hexagon:white":240,"horn:brown":241,"horn:paper":242,"horse-toy:amber":243,"horse-toy:green":244,"horse-toy:purple":245,"horseshoe:gray":246,"hourglass:gray":247,"huuma:red":248,"ingot:gold":249,"ingot:gray":250,"jack:coral":251,"jacket:teal":252,"jar:amber":253,"jar:cork":254,"jar:red":255,"jaw:brown":256,"juice:coral":257,"juice:gold":258,"juice:pink":259,"juice:purple":260,"juice:red":261,"katar:gray":262,"key:gold":263,"knife:black":264,"knife:blue":265,"knife:brown":266,"knife:coral":267,"knife:gold":268,"knife:green":269,"knife:pink":270,"knife:purple":271,"knife:red":272,"knife:white":273,"knuckle:gray":274,"lance:gray":275,"lantern:gold":276,"lantern:gray":277,"launcher:gray":278,"leaf:amber":279,"leaf:blue":280,"leaf:gray":281,"leaf:green":282,"leaf:red":283,"leg:green":284,"mace:gray":285,"mask:red":286,"meat:red":287,"medal:gold":288,"milk:gray":289,"mirror:gray":290,"mushroom:purple":291,"mushroom:red":292,"noodles:amber":293,"orb:amber":294,"orb:black":295,"orb:blue":296,"orb:brown":297,"orb:coral":298,"orb:gold":299,"orb:green":300,"orb:pink":301,"orb:purple":302,"orb:red":303,"orb:teal":304,"orb:white":305,"package:gray":306,"paw:brown":307,"paw:coral":308,"plant:brown":309,"plant:coral":310,"point:blue":311,"point:brown":312,"point:coral":313,"point:gold":314,"point:gray":315,"point:green":316,"point:pink":317,"point:purple":318,"point:teal":319,"pot:gray":320,"pumpkin:coral":321,"quiver:blue":322,"quiver:brown":323,"quiver:coral":324,"quiver:gold":325,"quiver:gray":326,"quiver:green":327,"quiver:pink":328,"quiver:purple":329,"quiver:teal":330,"riceball:white":331,"rifle:gray":332,"ring:blue":333,"root:brown":334,"root:gray":335,"rope:brown":336,"rope:cork":337,"rope:red":338,"scale:black":339,"scale:blue":340,"scale:brown":341,"scale:coral":342,"scale:gold":343,"scale:green":344,"scale:pink":345,"scale:purple":346,"scale:red":347,"scale:white":348,"search:blue":349,"seedling:amber":350,"seedling:green":351,"shard:amber":352,"shard:black":353,"shard:blue":354,"shard:brown":355,"shard:coral":356,"shard:gold":357,"shard:green":358,"shard:pink":359,"shard:purple":360,"shard:red":361,"shard:white":362,"shell:brown":363,"shield:blue":364,"shirt:black":365,"shirt:blue":366,"shirt:brown":367,"shirt:coral":368,"shirt:gold":369,"shirt:green":370,"shirt:pink":371,"shirt:purple":372,"shirt:red":373,"shirt:white":374,"shoe:brown":375,"shopping-bag:brown":376,"shotgun:gray":377,"shrimp:coral":378,"shuriken:gray":379,"singleleaf:brown":380,"singleleaf:gray":381,"singleleaf:green":382,"skull:gray":383,"skull:paper":384,"sparkles:gold":385,"sparkles:purple":386,"spear:gray":387,"spike:brown":388,"spike:gray":389,"spike:paper":390,"staff:purple":391,"stem:green":392,"strawberry:red":393,"sword:gray":394,"tail:gold":395,"tail:gray":396,"tail:green":397,"tail:pink":398,"tail:purple":399,"target:red":400,"tentacle:pink":401,"tongue:pink":402,"tongue:red":403,"tools-kitchen-2:amber":404,"tube:blue":405,"tube:coral":406,"tube:gray":407,"tube:green":408,"tuber:brown":409,"violin:brown":410,"wand:purple":411,"web:gray":412,"weight:gray":413,"whip:brown":414,"wing:gray":415,"wood:brown":416,"worm:brown":417,"shadow weapon":418,"shadow shield":419,"shadow armor":420,"shadow shoes":421,"shadow earring":422,"shadow pendant":423,"costume hat":424,"costume mask":425,"costume cloak":426,"slim:red":427,"slim:amber":428,"slim:white":429,"pod:amber":430,"pod:green":431,"blessing:pink":432,"firebottle:red":433,"chest:blue":434,"chest:purple":435,"book:brown":436,"book:gray":437,"talisman:amber":438,"talisman:red":439,"talisman:blue":440,"talisman:green":441,"talisman:brown":442,"horn:black":443,"ring:gold":444,"ring:gray":445,"broom:brown":446,"ladle:gray":447,"icecream:pink":448,"mushroom:brown":449},SH=(typeof document!='undefined'&&document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'')+'icons.webp';
/* each kind of weapon has its picture. The kind is the first word in the brackets ("Knife [3] (dagger · ATK 17)"); where there is only "weapon", the name is asked */
const WK={dagger:'dagger:gray',sword:'sword:gray','two-handed sword':'greatsword:gray',spear:'spear:gray','two-handed spear':'lance:gray',axe:'axe:gray','two-handed axe':'greataxe:gray',mace:'mace:gray',staff:'staff:purple','two-handed staff':'staff:purple',bow:'bow:brown',katar:'katar:gray',knuckle:'knuckle:gray',instrument:'violin:brown',whip:'whip:brown',book:'book:purple',revolver:'gun:gray',rifle:'rifle:gray',shotgun:'shotgun:gray','gatling gun':'gatling:gray','grenade launcher':'launcher:gray',shuriken:'huuma:red'},
WN=[[/katar|jur$|jamadhar/,'katar'],[/bow\b|arbalest|ballista/,'bow'],[/two-?handed sword|katana|claymore|slayer|bastard|zweihander|muramasa|masamune/,'two-handed sword'],[/knife|dagger|cutter|main gauche|dirk|stiletto|gladius|damascus|kris|mail breaker|assassin|kunai|swordbreaker/,'dagger'],[/staff|rod$|rod |wand/,'staff'],[/lance|guisarme|glaive|partizan|trident|halberd|spear|pike|javelin/,'spear'],[/two-?handed axe|battle axe|bloody axe/,'two-handed axe'],[/axe|cleaver/,'axe'],[/mace|club|hammer|smasher|flail|chain|stunner|morning star/,'mace'],[/knuckle|waghnak|fist|claw|finger|kaiser|hora/,'knuckle'],[/violin|mandolin|lute|guitar|harp|gumoongoh|oriental/,'instrument'],[/whip|rope$|lariat|rante|tail$/,'whip'],[/book|bible|tablet|diary/,'book'],[/shotgun/,'shotgun'],[/rifle/,'rifle'],[/gatling/,'gatling gun'],[/launcher/,'grenade launcher'],[/revolver|shooter|pistol/,'revolver'],[/huuma|shuriken/,'shuriken']];
const br=t=>{const m=String(t).match(/ \(([^()]*(?:\([^()]*\)[^()]*)*)\)$/);return m?m[1].split(' · ')[0].toLowerCase():''};
const wk=(t,place)=>{const b=br(t),p=String(place||'').toLowerCase();if(WK[b])return b;if(WK[p])return p;if(p!='weapon'&&b!='weapon')return'';const l=String(t).replace(/ \(.*$/,'').replace(/ \[\d\]$/,'').toLowerCase();return(WN.find(k=>k[0].test(l))||[0,'sword'])[1]};
const key=(t,place)=>{const w=wk(t,place);if(w)return WK[w];const g0=String(place||br(t)).toLowerCase();if(/^head/.test(g0))return'hat:brown';if(/^shadow /.test(g0)&&PX[g0]!=null)return g0;if(/^costume/.test(g0))return /cloak/.test(g0)?'costume cloak':/top/.test(g0)?'costume hat':'costume mask';t=String(t==null?'':t);const m=t.match(/ \(([^()]*(?:\([^()]*\)[^()]*)*)\)$/),gear=place||m&&/^(weapon|armor|shield|head|shoes|cloak|accessory|garment)( ·|,|$)/.test(m[1]),n=(m?t.slice(0,m.index):t).replace(/ \[\d\]$/,''),k=gear?null:pick(n);if(k&&PX[k]!=null)return k;const o=of(t,place).join(':');return PX[o]!=null?o:'package:gray'};
window.C3I=(t,cls,place)=>{const i=PX[key(t,place)];return '<i class="px '+(cls||'')+'" aria-hidden="true" style="display:inline-block;flex:none;width:24px;height:24px;margin:-2px -2px;vertical-align:-7px;background:url('+SH+') -'+i%20*24+'px -'+(i/20|0)*24+'px/480px 552px no-repeat;image-rendering:pixelated"></i>'};
window.C3I.of=of;window.C3I.key=key;
/* the badge of a class, our own drawings: C3J("Hunter") or C3J("Hunter", 32 = size in px). '' for a class it doesn't know. The rim is the step: silver first, gold second, ice blue reborn, violet third, ruby fourth */
const JN='Novice|Super Novice|Expanded Super Novice|Swordman|Knight|Crusader|Mage|Wizard|Sage|Archer|Hunter|Bard|Dancer|Acolyte|Priest|Monk|Merchant|Blacksmith|Alchemist|Thief|Assassin|Rogue|Taekwon|Star Gladiator|Soul Linker|Ninja|Kagerou|Oboro|Gunslinger|Rebellion|Summoner|Spirit Handler|Lord Knight|Paladin|High Wizard|Professor|Whitesmith|Creator|High Priest|Champion|Assassin Cross|Stalker|Sniper|Clown|Gypsy|Rune Knight|Royal Guard|Warlock|Sorcerer|Mechanic|Genetic|Arch Bishop|Sura|Guillotine Cross|Shadow Chaser|Ranger|Minstrel|Wanderer|Star Emperor|Soul Reaper|Dragon Knight|Imperial Guard|Arch Mage|Elemental Master|Meister|Biolo|Cardinal|Inquisitor|Shadow Cross|Abyss Chaser|Windhawk|Troubadour|Trouvere|Sky Emperor|Soul Ascetic|Shinkiro|Shiranui|Night Watch|Hyper Novice'.split('|'),JH=SH.replace(/icons\.webp/,'job-icons.webp'),JA={'Maestro':'Minstrel','Mastersmith':'Whitesmith','Biochemist':'Creator','Scholar':'Professor'};
window.C3J=(j,z)=>{const n=String(j==null?'':j).replace(/_/g,' ').replace(/^(High|Baby) (?=Novice|Swordman|Mage|Archer|Acolyte|Merchant|Thief)/,''),i=JN.indexOf(JA[n]||n),w=z||24;return i<0?'':'<i class="jb" role="img" aria-label="'+n+'" title="'+n+'" style="display:inline-block;flex:none;width:'+w+'px;height:'+w+'px;vertical-align:'+(-Math.round(w*.28))+'px;background:url('+JH+') -'+i%8*w+'px -'+(i/8|0)*w+'px/'+8*w+'px '+10*w+'px no-repeat"></i>'};
/* the Zeny sign in every window: one small coin, 16 px, instead of the line icon */
if(typeof document!='undefined'&&document.head&&!document.getElementById('c3i-css')){const s=document.createElement('style');s.id='c3i-css';s.textContent='i.ti.ti-circle-letter-z{display:inline-block;flex:none;width:16px!important;height:16px;vertical-align:-3px;background:url(data:image/webp;base64,UklGRqYAAABXRUJQVlA4TJoAAAAvX8AXEA5HDe2GDY/yC66SGonweLIc72SfIlm/NtO2DZ8iD6gB2WdFbdtAfHr9RmaQgrr/E3CL67OFrAcy//5DCmuA8Av/3qGwHqyE495ILMw44Wdu3Ai5ElKjMPvGfGrMVcFuG8fasGEe96qwYZ7DlaBxI+RKjhnHwjE3jns7Cq97frGQTtuEN2R+sbBDCm/4/GKFvH+dXxUS) 0 0/16px 16px no-repeat}i.ti.ti-circle-letter-z:before{content:""!important}';document.head.appendChild(s)}
/* RO's three types and the finer kinds, the same in the bag, the shops and the storage. C3K(name, text, what the engine sends: i g e, m = material (it has a use), l = loot (only to sell), or Item, slot) gives "Ih": I Item, G Gear, C Etc, then the kind */
window.C3K=(n,d,ty,slot)=>{n=String(n);const w=wk(n,slot),b=slot||br(n),g=w?'w':({head:'h',armor:'a',shield:'s',cloak:'c',garment:'c',shoes:'f',accessory:'y'})[b]||(/^shadow /.test(b)?'d':/^costume/.test(b)?'k':''),N=n.replace(/ \(.*$/,'').replace(/ \[\d\]$/,'').toLowerCase(),t=(d||'')+' '+(n.match(/ \((.*)\)$/)||[0,''])[1],T=ty?({i:'I',g:'G'})[ty]||'C':g?'G':/heals|recovers|\bSP\b|^ ?(ends|cures) |jumps to|back to the save|tames|casts |for \d+ (min|s)\b|from the box/.test(t)&&!/ card$/.test(N)?'I':'C';
if(T=='G')return'G'+(g||'o');if(T=='I')return'I'+(/tames|pet egg/.test(t)?'t':/for [\d.]+ (min|s|h)\b|attack speed/.test(t)?'b':/heals|recovers|gives [\d ]+(to \d+ )?SP|raises a fallen|\b(ends|cures) (poison|silence|blind|curse|stun)/i.test(t)?'h':/jumps to|back to the/.test(t)?'w':/from the box|gives \d+ [A-Z]/.test(t)?'x':/^ ?casts /.test(t)?'s':'o');
return'C'+(/\barrows?$|^arrow of |quiver$|bullet|cannon ?ball|^kunai|shuriken$/.test(N)?'a':/ card$/.test(N)?'c':ty=='m'?'m':ty=='l'?'l':/elunium|oridecon|gemstone|star crumb|star dust|phracon|emveretarcon|empty bottle|^steel$|^iron$|iron ore|^coal$|bradium|carnium|crystal blue|green live|red blood|wind of verdure|rough wind|flame heart|mystic frozen|great nature/.test(N)?'m':'l')};
/* cards by the part of the gear they go into: C3K.part(text) gives the letter of "for armor", C3K.P names them (the letters and pictures of G) */
window.C3K.part=t=>{const m=/(?:^|\()for (weapon|shield|headgear|armor|cloak|shoes|accessor)/.exec(String(t));return m?{weapon:'w',shield:'s',headgear:'h',armor:'a',cloak:'c',shoes:'f',accessor:'y'}[m[1]]:''};window.C3K.P=[['w','For weapons','sword:gray'],['s','For shields','shield:blue'],['h','For headgear','crown:amber'],['a','For armor','shirt:blue'],['c','For cloaks','jacket:teal'],['f','For shoes','shoe:brown'],['y','For accessories','diamond:teal']];
window.C3K.L={I:['Item','flask:red',[['h','Healing','heart:red'],['b','Boosts','arrow-big-up-lines:amber'],['w','Wings','feather:blue'],['s','Magic','wand:purple'],['t','Taming','paw:brown'],['x','Boxes','gift:pink'],['o','Other','dots:gray']]],G:['Gear','shield:blue',[['w','Weapons','sword:gray'],['s','Shields','shield:blue'],['h','Head','crown:amber'],['a','Armor','shirt:blue'],['c','Cloaks','jacket:teal'],['f','Shoes','shoe:brown'],['y','Accessories','diamond:teal'],['d','Shadow gear','shield-half:purple'],['k','Costumes','mask:pink'],['o','Other','dots:gray']]],C:['Etc','package:brown',[['a','Arrows','bow:brown'],['c','Cards','cards:purple'],['m','Materials','hexagon:teal'],['l','Loot','coins:amber'],['o','Other','dots:gray']]]}})();
/* set effects, the same in every window, as RO writes them in the description of the piece (his wish 12-30, 09:05). C3S(D.sets, base level): D.sets = [[what it gives, [[piece, 1 worn / 2 in the bag / 3 in storage / 0 not yours]]]], every set that a thing in this window belongs to and that the class can wear; "A or B" = one of them is enough; "From Base Lv N: " at the start is shown as something it needs. line(names, open) = the folded line of one piece, active(names) = what works now, of these pieces or of all, lose(old names, new names) = set effects that end when the new piece takes the place of the old ones (cards in them go too). rep:{"name in small letters":[what it would replace, its cards]} for windows without a comparison */
window.C3S=(L,lv,rep)=>{const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),ic=(n,c)=>'<i class="ti ti-'+n+'" aria-hidden="true" style="color:'+c+'"></i>',G='#888780',T='#1D9E75',OK=ic('check','#639922'),NO=ic('circle-dashed',G),HV=ic('arrow-right','#378ADD');lv=+lv||999;
if(!document.getElementById('c3s-css')){const s=document.createElement('style');s.id='c3s-css';s.textContent='.c3s summary{display:inline-flex;align-items:center;gap:6px;min-height:28px;cursor:pointer;list-style:none;font-size:13px;color:var(--text-secondary)}.c3s summary::-webkit-details-marker{display:none}.c3s i.ti{font-size:16px;margin:0}.c3s summary i:first-child{width:20px;text-align:center}.c3s summary .cv{transition:transform .12s}.c3s[open] summary .cv{transform:rotate(180deg)}.c3l{display:flex;gap:6px;align-items:flex-start;padding:2px 0 5px;font-size:13px;line-height:1.4;color:var(--text-danger)}.c3l i.ti{flex:none;width:20px;font-size:16px;text-align:center;margin:1px 0 0}.c3r{display:flex;align-items:flex-start;gap:6px;padding:5px 0;font-size:13px;line-height:1.4}.c3r>i.ti{flex:none;width:20px;font-size:16px;text-align:center;margin:1px 0 0}.c3r .c3x{color:var(--text-primary)}.c3r.no .c3x{color:var(--text-secondary)}.c3r .c3p{display:flex;flex-wrap:wrap;gap:1px 12px;font-size:12px;color:var(--text-secondary);margin-top:1px}.c3r .c3p i.ti{font-size:13px;margin-right:3px;vertical-align:-1px}.c3r .c3p em{font-style:normal;color:var(--text-muted)}';document.head.appendChild(s)}
const cl=n=>String(n).toLowerCase().replace(/^\+\d+ /,'').replace(/ \[\d\]/g,'').trim(),M=new Map(),A=(L||[]).map(s=>{const m=/^From Base Lv (\d+): /.exec(s[0]),x=m?s[0].slice(m[0].length):s[0],o={x:x[0].toUpperCase()+x.slice(1),p:s[1],lv:m?+m[1]:0};o.on=lv>=o.lv&&o.p.every(q=>q[1]==1);o.p.forEach(q=>q[0].split(' or ').forEach(n=>{n=cl(n);M.has(n)||M.set(n,[]);M.get(n).includes(o)||M.get(n).push(o)}));return o});
const me=(q,N)=>N.some(n=>q[0].split(' or ').some(k=>cl(k)==n)),nx=(o,N)=>!o.on&&lv>=o.lv&&o.p.every(q=>q[1]==1||me(q,N)),rk=(o,N)=>o.on?0:nx(o,N)?1:o.p.filter(q=>!me(q,N)&&!q[1]).length*10+o.p.filter(q=>q[1]>1).length+2;
const row=(o,N)=>{const l=o.lv?'<span>'+(lv>=o.lv?OK:NO)+'Base Lv '+o.lv+(lv>=o.lv?'':' <em>· you are '+lv+'</em>')+'</span>':'';return '<div class="c3r'+(o.on?'':' no')+'">'+ic('puzzle',o.on?T:G)+'<div><div class="c3x">'+E(o.x)+'</div><div class="c3p">'+(N.length?'<span>with</span>':'')+o.p.filter(q=>!me(q,N)).map(q=>'<span>'+(q[1]==1?OK:q[1]?HV:NO)+E(q[0])+(q[1]==2?' <em>in the bag</em>':q[1]==3?' <em>in storage</em>':'')+'</span>').join('')+l+'</div></div></div>'};
const lose=(old,neu)=>{const O=[].concat(old).map(cl),W=[].concat(neu||[]).map(cl);return A.filter(o=>o.on&&o.p.some(q=>me(q,O)&&!me(q,W))).map(o=>o.x)},LT=l=>l.length?'You lose '+l.length+' set'+(l.length>1?'s':'')+': '+l.join(' · '):'';
return{lose:(o,n)=>LT(lose(o,n)),n:A.length,active:N=>{const M2=N&&N.map(cl);return A.filter(o=>o.on&&(!M2||o.p.some(q=>me(q,M2)))).map(o=>row(o,[]))},line:(names,open)=>{if(!A.length)return '';const N=[].concat(names).flatMap(n=>{const c=cl(n),b=c.replace(/ \([^()]*\)$/,'');return M.has(c)||b==c?[c]:[b]}),l=[...new Set(N.flatMap(n=>M.get(n)||[]))].sort((a,b)=>rk(a,N)-rk(b,N));if(!l.length)return '';const R=rep&&N.map(n=>rep[n]).find(x=>x),ls=R?LT(lose(R,N)):'',a=l.filter(o=>o.on).length,k=l.filter(o=>nx(o,N)).length;return '<details class="c3s"'+(open?' open':'')+'><summary>'+ic('puzzle',a||k?T:G)+l.length+' set'+(l.length>1?'s':'')+(a?' · '+a+' active':'')+(k?' · '+k+' complete with this':'')+'<i class="ti ti-chevron-down cv" aria-hidden="true"></i></summary>'+l.map(o=>row(o,N)).join('')+'</details>'+(ls?'<div class="c3l">'+ic('unlink','#E24B4A')+'<span>'+E(ls)+'</span></div>':'')}}};

/* C3N: the filter bar that every window with things shares (his idea, 12-31, 16:55): an arrow to the left and one to the right (each shows the colored icon of the kind it leads to), between them the name of the kind; a tap on the name opens the whole list. make(things, filter, name for all) with things = [[kind like "Cc", card part or ""]] gives {f: the filter if something of it is there, else "", a, b, c: the bars for main kinds, finer kinds and parts of cards, g: groups of the list}; html(m, id, open) draws them; bar(list, now, id, open) one bar of [value, name, "icon:color", count]; views(list, now) chips that always stand there. Buttons: data-nf = the filter to take (data-nk = id), data-no = open or shut this list, data-nv = the view */
window.C3N=(()=>{const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),KC={red:'#B93A3A',blue:'#1F6FB5',brown:'#8A5A2B',amber:'#A66A00',purple:'#6A61CF',pink:'#B03A66',gray:'#5E5E5E',teal:'#0F7A5C',green:'#4B7A1A',coral:'#B0482A'};
const css=()=>{if(document.getElementById('c3n-css'))return;const s=document.createElement('style');s.id='c3n-css';s.textContent='.c3n button{box-sizing:border-box;margin:0;min-height:0!important;line-height:1!important;display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;border:1px solid transparent!important;background:color-mix(in srgb,var(--kc) 16%,transparent)!important;color:var(--text-primary)!important;border-radius:var(--radius);touch-action:manipulation}.c3n button i.ki0{color:var(--kc);font-size:17px;margin:0}.c3n button i.cv0{color:var(--text-secondary);font-size:15px;margin:0}.c3n button[aria-pressed=true]{background:var(--kc)!important;color:#fff!important;font-weight:500}.c3n button[aria-pressed=true] i{color:#fff!important}.c3n .nb{display:flex;gap:6px;margin:8px 0 0}.c3n .nb .na{flex:none;width:58px;height:36px!important;padding:0!important;gap:2px}.c3n .nb .nm{flex:1;min-width:0;height:36px!important;padding:0 6px!important;font-size:14px!important;font-weight:500}.c3n .nb+.nb .na,.c3n .np+.nb .na{height:32px!important}.c3n .nb+.nb .nm,.c3n .np+.nb .nm{height:32px!important;font-size:13px!important}.c3n .nn{font-weight:400;font-size:12px;opacity:.8}.c3n .np{display:flex;flex-direction:column;gap:8px;margin:6px 0 0;padding:10px;border-radius:12px;background:var(--bg-neutral)}.c3n .np>div{display:flex;flex-wrap:wrap;gap:6px}.c3n .np>div+div{border-top:.5px solid var(--border);padding-top:8px}.c3n .np button{height:32px!important;padding:0 10px!important;font-size:13px!important}.c3n .np .nh0{font-weight:500}.c3n .np>.ng{display:grid;grid-template-columns:92px minmax(0,1fr);gap:0 10px}.c3n .ng .nl button{width:100%;padding:0 4px!important}.c3n .ng .nr{display:flex;flex-wrap:wrap;gap:6px;border-left:2px solid var(--border-strong);padding-left:10px}@media(prefers-color-scheme:dark){.c3n button i.ki0{color:color-mix(in srgb,var(--kc) 62%,#fff)}}.c3n .vs{display:flex;gap:6px;margin:8px 0 0}.c3n .vs button{flex:1 1 auto;min-width:0;height:34px!important;padding:0 6px!important;font-size:13px!important}';document.head.appendChild(s)};
const ic=i=>'<i class="ti ti-'+i.split(':')[0]+' ki0" aria-hidden="true"></i>',st=i=>' style="--kc:'+(KC[i.split(':')[1]]||KC.gray)+'"',nn=c=>c==null?'':' <span class="nn">'+c+'</span>',cv=n=>'<i class="ti ti-chevron-'+n+' cv0" aria-hidden="true"></i>';
const chip=(q,now,id,cl)=>'<button data-nk="'+id+'" data-nf="'+E(q[0])+'" aria-pressed="'+(q[0]===now)+'"'+(cl?' class="'+cl+'"':'')+st(q[2])+'>'+ic(q[2])+E(q[1])+nn(q[3])+'</button>';
const bar=(l,now,id,no,open)=>{const i=Math.max(0,l.findIndex(q=>q[0]===now)),q=l[i],n=l.length;if(n<2)return'';const A=(d,j)=>{const z=l[(j+n)%n];return '<button class="na" data-nk="'+id+'" data-nd="'+no+(d<0?'-':'+')+'" data-nf="'+E(z[0])+'" aria-label="'+(d<0?'Back to ':'On to ')+E(z[1])+'" title="'+E(z[1])+'"'+st(z[2])+'>'+(d<0?cv('left')+ic(z[2]):ic(z[2])+cv('right'))+'</button>'};return '<div class="nb">'+A(-1,i-1)+'<button class="nm" data-no="'+no+'" aria-expanded="'+(open==no)+'"'+st(q[2])+'>'+ic(q[2])+E(q[1])+nn(q[3])+cv(open==no?'up':'down')+'</button>'+A(1,i+1)+'</div>'};
const list=(l,now,id)=>'<div class="np"><div>'+l.map(q=>chip(q,now,id)).join('')+'</div></div>';
const make=(A,f,all)=>{const L=window.C3K.L,n={},T={},P={};A.forEach(q=>{const y=q[0];T[y[0]]=(T[y[0]]||0)+1;n[y]=(n[y]||0)+1;if(q[1])P[q[1]]=(P[q[1]]||0)+1});const sub=z=>L[z][2].filter(k=>n[z+k[0]]).map(k=>[z+k[0],k[1],k[2],n[z+k[0]]]),etc=sub('C').sort((a,b)=>(b[0]=='Cc')-(a[0]=='Cc')),top=z=>[z,L[z][0],L[z][1],T[z]];
f=f||'';if(f&&!(f.length==1?T[f]:f.length==2?n[f]:P[f[2]]))f='';if(f=='C'&&etc.length==1&&etc[0][0]=='Cc')f='Cc';/* main kinds, their finer kinds, and the parts that cards are for: three bars at most, in the order of the list (his, 12-31, 17:48) */
const a=[['',all||'Everything','list:gray',A.length],...['I','G','C'].filter(z=>T[z]).map(top)];let b=[],c=[];if(f){const s=f[0]=='C'?etc:sub(f[0]);if(s.length>1)b=[[f[0],{I:'All items',G:'All gear',C:'All Etc'}[f[0]],L[f[0]][1],T[f[0]]],...s]}if(f.slice(0,2)=='Cc'){const s=C3K.P.filter(z=>P[z[0]]).map(z=>['Cc'+z[0],z[1],z[2],P[z[0]]]);if(s.length>1)c=[['Cc','All cards','cards:purple',n.Cc],...s]}
return{f,a,b,c,g:['I','G','C'].filter(z=>T[z]).map(z=>{const s=z=='C'?etc:sub(z);return[top(z),s.length>1?s:[]]})}};
const html=(m,id,open)=>{const f=m.f;return(m.a.length>2||m.b.length?bar(m.a,f[0]||'',id,id+'1',open)+(open==id+'1'?'<div class="np"><div>'+chip(m.a[0],f,id,'nh0')+'</div>'+m.g.map(g=>'<div class="ng"><div class="nl">'+chip(g[0],g[1].length?f:f[0],id,'nh0')+'</div>'+(g[1].length?'<div class="nr">'+g[1].map(q=>chip(q,f,id)).join('')+'</div>':'')+'</div>').join('')+'</div>':''):'')+(m.b.length?bar(m.b,f.slice(0,2),id,id+'2',open)+(open==id+'2'?list(m.b,f,id):''):'')+(m.c.length?bar(m.c,f,id,id+'3',open)+(open==id+'3'?list(m.c,f,id):''):'')};
const views=(l,now)=>'<div class="vs">'+l.map(q=>'<button data-nv="'+E(q[0])+'" aria-pressed="'+(q[0]===now)+'"'+st(q[2])+'>'+ic(q[2])+E(q[1])+nn(q[3])+'</button>').join('')+'</div>';
return{css,make,html,bar,list,views,st}})();
