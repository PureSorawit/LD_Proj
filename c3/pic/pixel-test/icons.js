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
const RU=`bookclip|leaf bookmark=singleleaf:brown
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
white potion|white slim=flask:gray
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
hourglass|memento|rusty|old |broken|worn=hourglass:gray`.split("\n").map(x=>{const i=x.lastIndexOf("=");return [new RegExp("(?:^|[^a-z])(?:"+x.slice(0,i)+")"),x.slice(i+1)]});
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
const PX={"acorn:brown":0,"anvil:gold":1,"anvil:gray":2,"anvil:purple":3,"anvil:teal":4,"apple:green":5,"apple:red":6,"armor:gray":7,"arrow:blue":8,"arrow:brown":9,"arrow:coral":10,"arrow:gold":11,"arrow:gray":12,"arrow:green":13,"arrow:pink":14,"arrow:purple":15,"arrow:teal":16,"ball:blue":17,"ball:brown":18,"ball:coral":19,"ball:gold":20,"ball:gray":21,"ball:green":22,"ball:pink":23,"ball:purple":24,"ball:red":25,"ball:teal":26,"banana:gold":27,"batwing:purple":28,"batwing:red":29,"bead:amber":30,"bead:blue":31,"bead:green":32,"bead:purple":33,"bead:teal":34,"beak:amber":35,"bell:gold":36,"bolt:green":37,"bone:gray":38,"book:purple":39,"book:red":40,"bottle:amber":41,"bottle:black":42,"bottle:blue":43,"bottle:brown":44,"bottle:coral":45,"bottle:gold":46,"bottle:gray":47,"bottle:green":48,"bottle:pink":49,"bottle:purple":50,"bottle:red":51,"bottle:teal":52,"bottle:white":53,"bow:brown":54,"bowl:black":55,"bowl:blue":56,"bowl:brown":57,"bowl:coral":58,"bowl:gold":59,"bowl:green":60,"bowl:pink":61,"bowl:purple":62,"bowl:red":63,"bowl:white":64,"bread:brown":65,"bug:brown":66,"bug:coral":67,"bug:gold":68,"bug:purple":69,"bug:red":70,"butterfly:brown":71,"butterfly:coral":72,"cake:blue":73,"cake:pink":74,"candle:red":75,"candy:pink":76,"carapace:coral":77,"carapace:green":78,"cards:purple":79,"carrot:coral":80,"carrot:red":81,"chain:gray":82,"cheese:gold":83,"chest:brown":84,"chest:gray":85,"chocolate:red":86,"circle-letter-z:gold":87,"citrus:brown":88,"citrus:coral":89,"citrus:gold":90,"citrus:green":91,"citrus:pink":92,"citrus:purple":93,"citrus:red":94,"clam:paper":95,"clock:blue":96,"clock:gold":97,"cloud:gray":98,"clover:green":99,"cookie:amber":100,"cookie:white":101,"coral:blue":102,"coral:red":103,"crown:amber":104,"crystal:blue":105,"crystal:gold":106,"crystal:purple":107,"crystal:teal":108,"dental:gray":109,"diamond:blue":110,"diamond:gold":111,"diamond:gray":112,"diamond:green":113,"diamond:pink":114,"diamond:purple":115,"diamond:red":116,"diamond:teal":117,"dish:brown":118,"droplet:blue":119,"droplet:green":120,"droplet:red":121,"egg:amber":122,"egg:white":123,"emblem:gold":124,"emblem:gray":125,"emblem:red":126,"eye:purple":127,"feather:black":128,"feather:blue":129,"feather:brown":130,"feather:coral":131,"feather:gold":132,"feather:green":133,"feather:pink":134,"feather:purple":135,"feather:red":136,"feather:white":137,"file-text:brown":138,"fish:blue":139,"flame:amber":140,"flask:amber":141,"flask:black":142,"flask:blue":143,"flask:brown":144,"flask:coral":145,"flask:glass":146,"flask:gold":147,"flask:gray":148,"flask:green":149,"flask:pink":150,"flask:purple":151,"flask:red":152,"flask:teal":153,"flask:white":154,"flower:blue":155,"flower:gold":156,"flower:pink":157,"flower:red":158,"flower:teal":159,"flower:white":160,"fluff:pink":161,"fluff:white":162,"frame:red":163,"fur:amber":164,"fur:black":165,"fur:blue":166,"fur:brown":167,"fur:coral":168,"fur:gold":169,"fur:gray":170,"fur:green":171,"fur:pink":172,"fur:purple":173,"fur:red":174,"fur:white":175,"gear:gray":176,"gear:green":177,"ghost:black":178,"ghost:blue":179,"ghost:brown":180,"ghost:coral":181,"ghost:gold":182,"ghost:green":183,"ghost:pink":184,"ghost:purple":185,"ghost:red":186,"ghost:white":187,"gift:amber":188,"gift:blue":189,"gift:purple":190,"grape:purple":191,"gun:gray":192,"hair:black":193,"hair:blue":194,"hair:brown":195,"hair:coral":196,"hair:gold":197,"hair:green":198,"hair:pink":199,"hair:purple":200,"hair:red":201,"hair:white":202,"hammer:gold":203,"hammer:gray":204,"hammer:purple":205,"heap:black":206,"heap:blue":207,"heap:brown":208,"heap:coral":209,"heap:gold":210,"heap:green":211,"heap:pink":212,"heap:purple":213,"heap:red":214,"heap:white":215,"heart:blue":216,"heart:brown":217,"heart:pink":218,"heart:red":219,"hexagon:black":220,"hexagon:blue":221,"hexagon:brown":222,"hexagon:coral":223,"hexagon:gold":224,"hexagon:gray":225,"hexagon:green":226,"hexagon:pink":227,"hexagon:purple":228,"hexagon:red":229,"hexagon:teal":230,"hexagon:white":231,"horn:paper":232,"horse-toy:amber":233,"horse-toy:green":234,"horse-toy:purple":235,"horseshoe:gray":236,"hourglass:gray":237,"ingot:gold":238,"ingot:gray":239,"jack:coral":240,"jacket:teal":241,"jar:amber":242,"jar:cork":243,"jar:red":244,"jaw:brown":245,"juice:coral":246,"juice:gold":247,"juice:pink":248,"juice:purple":249,"juice:red":250,"key:gold":251,"knife:black":252,"knife:blue":253,"knife:brown":254,"knife:coral":255,"knife:gold":256,"knife:green":257,"knife:pink":258,"knife:purple":259,"knife:red":260,"knife:white":261,"lantern:gold":262,"lantern:gray":263,"leaf:amber":264,"leaf:blue":265,"leaf:gray":266,"leaf:green":267,"leaf:red":268,"leg:green":269,"mask:red":270,"meat:red":271,"medal:gold":272,"milk:gray":273,"mirror:gray":274,"mushroom:purple":275,"mushroom:red":276,"noodles:amber":277,"orb:amber":278,"orb:black":279,"orb:blue":280,"orb:brown":281,"orb:coral":282,"orb:gold":283,"orb:green":284,"orb:pink":285,"orb:purple":286,"orb:red":287,"orb:white":288,"package:gray":289,"paw:brown":290,"paw:coral":291,"plant:brown":292,"plant:coral":293,"point:blue":294,"point:brown":295,"point:coral":296,"point:gold":297,"point:gray":298,"point:green":299,"point:pink":300,"point:purple":301,"point:teal":302,"pot:gray":303,"pumpkin:coral":304,"quiver:blue":305,"quiver:brown":306,"quiver:coral":307,"quiver:gold":308,"quiver:gray":309,"quiver:green":310,"quiver:pink":311,"quiver:purple":312,"quiver:teal":313,"riceball:white":314,"ring:blue":315,"root:brown":316,"root:gray":317,"rope:brown":318,"rope:cork":319,"rope:red":320,"scale:black":321,"scale:blue":322,"scale:brown":323,"scale:coral":324,"scale:gold":325,"scale:green":326,"scale:pink":327,"scale:purple":328,"scale:red":329,"scale:white":330,"search:blue":331,"seedling:amber":332,"seedling:green":333,"shard:amber":334,"shard:black":335,"shard:blue":336,"shard:brown":337,"shard:coral":338,"shard:gold":339,"shard:green":340,"shard:pink":341,"shard:purple":342,"shard:red":343,"shard:white":344,"shell:brown":345,"shield:blue":346,"shirt:black":347,"shirt:blue":348,"shirt:brown":349,"shirt:coral":350,"shirt:gold":351,"shirt:green":352,"shirt:pink":353,"shirt:purple":354,"shirt:red":355,"shirt:white":356,"shoe:brown":357,"shopping-bag:brown":358,"shrimp:coral":359,"shuriken:gray":360,"singleleaf:brown":361,"singleleaf:gray":362,"singleleaf:green":363,"skull:paper":364,"sparkles:gold":365,"sparkles:purple":366,"spike:brown":367,"spike:gray":368,"spike:paper":369,"stem:green":370,"strawberry:red":371,"sword:gray":372,"tail:gold":373,"tail:gray":374,"tail:green":375,"tail:pink":376,"tail:purple":377,"target:red":378,"tentacle:pink":379,"tongue:pink":380,"tongue:red":381,"tools-kitchen-2:amber":382,"tube:blue":383,"tube:coral":384,"tube:gray":385,"tube:green":386,"tuber:brown":387,"wand:purple":388,"web:gray":389,"weight:gray":390,"wing:gray":391,"wood:brown":392,"worm:brown":393},SH=(typeof document!='undefined'&&document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'')+'icons.webp';
const key=(t,place)=>{t=String(t==null?'':t);const m=t.match(/ \(([^()]*(?:\([^()]*\)[^()]*)*)\)$/),gear=place||m&&/^(weapon|armor|shield|head|shoes|cloak|accessory|garment)\b/.test(m[1]),n=(m?t.slice(0,m.index):t).replace(/ \[\d\]$/,''),k=gear?null:pick(n);if(k&&PX[k]!=null)return k;const o=of(t,place).join(':');return PX[o]!=null?o:'package:gray'};
window.C3I=(t,cls,place)=>{const i=PX[key(t,place)];return '<i class="px '+(cls||'')+'" aria-hidden="true" style="display:inline-block;flex:none;width:24px;height:24px;margin:-2px -2px;vertical-align:-7px;background:url('+SH+') -'+i%20*24+'px -'+(i/20|0)*24+'px/480px 480px no-repeat;image-rendering:pixelated"></i>'};
window.C3I.of=of;window.C3I.key=key;
/* the Zeny sign in every window: one small coin, 16 px, instead of the line icon */
if(typeof document!='undefined'&&document.head&&!document.getElementById('c3i-css')){const s=document.createElement('style');s.id='c3i-css';s.textContent='i.ti.ti-circle-letter-z{display:inline-block;flex:none;width:16px!important;height:16px;vertical-align:-3px;background:url(data:image/webp;base64,UklGRqYAAABXRUJQVlA4TJoAAAAvX8AXEA5HDe2GDY/yC66SGonweLIc72SfIlm/NtO2DZ8iD6gB2WdFbdtAfHr9RmaQgrr/E3CL67OFrAcy//5DCmuA8Av/3qGwHqyE495ILMw44Wdu3Ai5ElKjMPvGfGrMVcFuG8fasGEe96qwYZ7DlaBxI+RKjhnHwjE3jns7Cq97frGQTtuEN2R+sbBDCm/4/GKFvH+dXxUS) 0 0/16px 16px no-repeat}i.ti.ti-circle-letter-z:before{content:""!important}';document.head.appendChild(s)}})();
