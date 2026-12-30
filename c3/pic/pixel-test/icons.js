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
const PX={"acorn:brown":0,"anvil:gold":1,"anvil:gray":2,"anvil:purple":3,"anvil:teal":4,"apple:green":5,"apple:red":6,"armor:gray":7,"arrow:blue":8,"arrow:brown":9,"arrow:coral":10,"arrow:gold":11,"arrow:gray":12,"arrow:green":13,"arrow:pink":14,"arrow:purple":15,"arrow:teal":16,"axe:gray":17,"ball:blue":18,"ball:brown":19,"ball:coral":20,"ball:gold":21,"ball:gray":22,"ball:green":23,"ball:pink":24,"ball:purple":25,"ball:red":26,"ball:teal":27,"banana:gold":28,"batwing:purple":29,"batwing:red":30,"bead:amber":31,"bead:blue":32,"bead:green":33,"bead:purple":34,"bead:teal":35,"beak:amber":36,"bell:gold":37,"bolt:green":38,"bone:gray":39,"book:purple":40,"book:red":41,"bottle:amber":42,"bottle:black":43,"bottle:blue":44,"bottle:brown":45,"bottle:coral":46,"bottle:gold":47,"bottle:gray":48,"bottle:green":49,"bottle:pink":50,"bottle:purple":51,"bottle:red":52,"bottle:teal":53,"bottle:white":54,"bow:brown":55,"bowl:black":56,"bowl:blue":57,"bowl:brown":58,"bowl:coral":59,"bowl:gold":60,"bowl:green":61,"bowl:pink":62,"bowl:purple":63,"bowl:red":64,"bowl:white":65,"bread:brown":66,"bug:brown":67,"bug:coral":68,"bug:gold":69,"bug:purple":70,"bug:red":71,"butterfly:brown":72,"butterfly:coral":73,"cake:blue":74,"cake:pink":75,"candle:red":76,"candy:pink":77,"carapace:coral":78,"carapace:green":79,"cards:purple":80,"carrot:coral":81,"carrot:red":82,"chain:gray":83,"cheese:gold":84,"chest:brown":85,"chest:gray":86,"chocolate:red":87,"circle-letter-z:gold":88,"citrus:brown":89,"citrus:coral":90,"citrus:gold":91,"citrus:green":92,"citrus:pink":93,"citrus:purple":94,"citrus:red":95,"clam:paper":96,"clock:blue":97,"clock:gold":98,"cloud:gray":99,"clover:green":100,"cookie:amber":101,"cookie:white":102,"coral:blue":103,"coral:red":104,"crown:amber":105,"crystal:blue":106,"crystal:gold":107,"crystal:purple":108,"crystal:teal":109,"dagger:gray":110,"dental:gray":111,"diamond:blue":112,"diamond:gold":113,"diamond:gray":114,"diamond:green":115,"diamond:pink":116,"diamond:purple":117,"diamond:red":118,"diamond:teal":119,"dish:brown":120,"droplet:blue":121,"droplet:green":122,"droplet:red":123,"egg:amber":124,"egg:white":125,"emblem:gold":126,"emblem:gray":127,"emblem:red":128,"eye:purple":129,"feather:black":130,"feather:blue":131,"feather:brown":132,"feather:coral":133,"feather:gold":134,"feather:green":135,"feather:pink":136,"feather:purple":137,"feather:red":138,"feather:white":139,"file-text:brown":140,"fish:blue":141,"flame:amber":142,"flask:amber":143,"flask:black":144,"flask:blue":145,"flask:brown":146,"flask:coral":147,"flask:glass":148,"flask:gold":149,"flask:gray":150,"flask:green":151,"flask:pink":152,"flask:purple":153,"flask:red":154,"flask:teal":155,"flask:white":156,"flower:blue":157,"flower:gold":158,"flower:pink":159,"flower:red":160,"flower:teal":161,"flower:white":162,"fluff:pink":163,"fluff:white":164,"frame:red":165,"fur:amber":166,"fur:black":167,"fur:blue":168,"fur:brown":169,"fur:coral":170,"fur:gold":171,"fur:gray":172,"fur:green":173,"fur:pink":174,"fur:purple":175,"fur:red":176,"fur:white":177,"gatling:gray":178,"gear:gray":179,"gear:green":180,"ghost:black":181,"ghost:blue":182,"ghost:brown":183,"ghost:coral":184,"ghost:gold":185,"ghost:green":186,"ghost:pink":187,"ghost:purple":188,"ghost:red":189,"ghost:white":190,"gift:amber":191,"gift:blue":192,"gift:purple":193,"grape:purple":194,"greataxe:gray":195,"greatsword:gray":196,"gun:gray":197,"hair:black":198,"hair:blue":199,"hair:brown":200,"hair:coral":201,"hair:gold":202,"hair:green":203,"hair:pink":204,"hair:purple":205,"hair:red":206,"hair:white":207,"hammer:gold":208,"hammer:gray":209,"hammer:purple":210,"hat:brown":211,"heap:black":212,"heap:blue":213,"heap:brown":214,"heap:coral":215,"heap:gold":216,"heap:green":217,"heap:pink":218,"heap:purple":219,"heap:red":220,"heap:white":221,"heart:blue":222,"heart:brown":223,"heart:pink":224,"heart:red":225,"hexagon:black":226,"hexagon:blue":227,"hexagon:brown":228,"hexagon:coral":229,"hexagon:gold":230,"hexagon:gray":231,"hexagon:green":232,"hexagon:pink":233,"hexagon:purple":234,"hexagon:red":235,"hexagon:teal":236,"hexagon:white":237,"horn:paper":238,"horse-toy:amber":239,"horse-toy:green":240,"horse-toy:purple":241,"horseshoe:gray":242,"hourglass:gray":243,"huuma:red":244,"ingot:gold":245,"ingot:gray":246,"jack:coral":247,"jacket:teal":248,"jar:amber":249,"jar:cork":250,"jar:red":251,"jaw:brown":252,"juice:coral":253,"juice:gold":254,"juice:pink":255,"juice:purple":256,"juice:red":257,"katar:gray":258,"key:gold":259,"knife:black":260,"knife:blue":261,"knife:brown":262,"knife:coral":263,"knife:gold":264,"knife:green":265,"knife:pink":266,"knife:purple":267,"knife:red":268,"knife:white":269,"knuckle:gray":270,"lance:gray":271,"lantern:gold":272,"lantern:gray":273,"launcher:gray":274,"leaf:amber":275,"leaf:blue":276,"leaf:gray":277,"leaf:green":278,"leaf:red":279,"leg:green":280,"mace:gray":281,"mask:red":282,"meat:red":283,"medal:gold":284,"milk:gray":285,"mirror:gray":286,"mushroom:purple":287,"mushroom:red":288,"noodles:amber":289,"orb:amber":290,"orb:black":291,"orb:blue":292,"orb:brown":293,"orb:coral":294,"orb:gold":295,"orb:green":296,"orb:pink":297,"orb:purple":298,"orb:red":299,"orb:white":300,"package:gray":301,"paw:brown":302,"paw:coral":303,"plant:brown":304,"plant:coral":305,"point:blue":306,"point:brown":307,"point:coral":308,"point:gold":309,"point:gray":310,"point:green":311,"point:pink":312,"point:purple":313,"point:teal":314,"pot:gray":315,"pumpkin:coral":316,"quiver:blue":317,"quiver:brown":318,"quiver:coral":319,"quiver:gold":320,"quiver:gray":321,"quiver:green":322,"quiver:pink":323,"quiver:purple":324,"quiver:teal":325,"riceball:white":326,"rifle:gray":327,"ring:blue":328,"root:brown":329,"root:gray":330,"rope:brown":331,"rope:cork":332,"rope:red":333,"scale:black":334,"scale:blue":335,"scale:brown":336,"scale:coral":337,"scale:gold":338,"scale:green":339,"scale:pink":340,"scale:purple":341,"scale:red":342,"scale:white":343,"search:blue":344,"seedling:amber":345,"seedling:green":346,"shard:amber":347,"shard:black":348,"shard:blue":349,"shard:brown":350,"shard:coral":351,"shard:gold":352,"shard:green":353,"shard:pink":354,"shard:purple":355,"shard:red":356,"shard:white":357,"shell:brown":358,"shield:blue":359,"shirt:black":360,"shirt:blue":361,"shirt:brown":362,"shirt:coral":363,"shirt:gold":364,"shirt:green":365,"shirt:pink":366,"shirt:purple":367,"shirt:red":368,"shirt:white":369,"shoe:brown":370,"shopping-bag:brown":371,"shotgun:gray":372,"shrimp:coral":373,"shuriken:gray":374,"singleleaf:brown":375,"singleleaf:gray":376,"singleleaf:green":377,"skull:paper":378,"sparkles:gold":379,"sparkles:purple":380,"spear:gray":381,"spike:brown":382,"spike:gray":383,"spike:paper":384,"staff:purple":385,"stem:green":386,"strawberry:red":387,"sword:gray":388,"tail:gold":389,"tail:gray":390,"tail:green":391,"tail:pink":392,"tail:purple":393,"target:red":394,"tentacle:pink":395,"tongue:pink":396,"tongue:red":397,"tools-kitchen-2:amber":398,"tube:blue":399,"tube:coral":400,"tube:gray":401,"tube:green":402,"tuber:brown":403,"violin:brown":404,"wand:purple":405,"web:gray":406,"weight:gray":407,"whip:brown":408,"wing:gray":409,"wood:brown":410,"worm:brown":411},SH=(typeof document!='undefined'&&document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,'')+'icons.webp';
/* each kind of weapon has its picture. The kind is the first word in the brackets ("Knife [3] (dagger · ATK 17)"); where there is only "weapon", the name is asked */
const WK={dagger:'dagger:gray',sword:'sword:gray','two-handed sword':'greatsword:gray',spear:'spear:gray','two-handed spear':'lance:gray',axe:'axe:gray','two-handed axe':'greataxe:gray',mace:'mace:gray',staff:'staff:purple','two-handed staff':'staff:purple',bow:'bow:brown',katar:'katar:gray',knuckle:'knuckle:gray',instrument:'violin:brown',whip:'whip:brown',book:'book:purple',revolver:'gun:gray',rifle:'rifle:gray',shotgun:'shotgun:gray','gatling gun':'gatling:gray','grenade launcher':'launcher:gray',shuriken:'huuma:red'},
WN=[[/katar|jur$|jamadhar/,'katar'],[/bow\b|arbalest|ballista/,'bow'],[/two-?handed sword|katana|claymore|slayer|bastard|zweihander|muramasa|masamune/,'two-handed sword'],[/knife|dagger|cutter|main gauche|dirk|stiletto|gladius|damascus|kris|mail breaker|assassin|kunai|swordbreaker/,'dagger'],[/staff|rod$|rod |wand/,'staff'],[/lance|guisarme|glaive|partizan|trident|halberd|spear|pike|javelin/,'spear'],[/two-?handed axe|battle axe|bloody axe/,'two-handed axe'],[/axe|cleaver/,'axe'],[/mace|club|hammer|smasher|flail|chain|stunner|morning star/,'mace'],[/knuckle|waghnak|fist|claw|finger|kaiser|hora/,'knuckle'],[/violin|mandolin|lute|guitar|harp|gumoongoh|oriental/,'instrument'],[/whip|rope$|lariat|rante|tail$/,'whip'],[/book|bible|tablet|diary/,'book'],[/shotgun/,'shotgun'],[/rifle/,'rifle'],[/gatling/,'gatling gun'],[/launcher/,'grenade launcher'],[/revolver|shooter|pistol/,'revolver'],[/huuma|shuriken/,'shuriken']];
const br=t=>{const m=String(t).match(/ \(([^()]*(?:\([^()]*\)[^()]*)*)\)$/);return m?m[1].split(' · ')[0].toLowerCase():''};
const wk=(t,place)=>{const b=br(t),p=String(place||'').toLowerCase();if(WK[b])return b;if(WK[p])return p;if(p!='weapon'&&b!='weapon')return'';const l=String(t).replace(/ \(.*$/,'').replace(/ \[\d\]$/,'').toLowerCase();return(WN.find(k=>k[0].test(l))||[0,'sword'])[1]};
const key=(t,place)=>{const w=wk(t,place);if(w)return WK[w];if(/^head/.test(place||br(t)))return'hat:brown';t=String(t==null?'':t);const m=t.match(/ \\(([^()]*(?:\\([^()]*\\)[^()]*)*)\\)$/),gear=place||m&&/^(weapon|armor|shield|head|shoes|cloak|accessory|garment)\\b/.test(m[1]),n=(m?t.slice(0,m.index):t).replace(/ \\[\\d\\]$/,''),k=gear?null:pick(n);if(k&&PX[k]!=null)return k;const o=of(t,place).join(':');return PX[o]!=null?o:'package:gray'};
window.C3I=(t,cls,place)=>{const i=PX[key(t,place)];return '<i class="px '+(cls||'')+'" aria-hidden="true" style="display:inline-block;flex:none;width:24px;height:24px;margin:-2px -2px;vertical-align:-7px;background:url('+SH+') -'+i%20*24+'px -'+(i/20|0)*24+'px/480px 504px no-repeat;image-rendering:pixelated"></i>'};
window.C3I.of=of;window.C3I.key=key;
/* the Zeny sign in every window: one small coin, 16 px, instead of the line icon */
if(typeof document!='undefined'&&document.head&&!document.getElementById('c3i-css')){const s=document.createElement('style');s.id='c3i-css';s.textContent='i.ti.ti-circle-letter-z{display:inline-block;flex:none;width:16px!important;height:16px;vertical-align:-3px;background:url(data:image/webp;base64,UklGRqYAAABXRUJQVlA4TJoAAAAvX8AXEA5HDe2GDY/yC66SGonweLIc72SfIlm/NtO2DZ8iD6gB2WdFbdtAfHr9RmaQgrr/E3CL67OFrAcy//5DCmuA8Av/3qGwHqyE495ILMw44Wdu3Ai5ElKjMPvGfGrMVcFuG8fasGEe96qwYZ7DlaBxI+RKjhnHwjE3jns7Cq97frGQTtuEN2R+sbBDCm/4/GKFvH+dXxUS) 0 0/16px 16px no-repeat}i.ti.ti-circle-letter-z:before{content:""!important}';document.head.appendChild(s)}
/* RO's three types and the finer kinds, the same in the bag, the shops and the storage. C3K(name, text, what the engine sends: i g e or Item, slot) gives "Ih": I Item, G Gear, C Etc, then the kind */
window.C3K=(n,d,ty,slot)=>{n=String(n);const w=wk(n,slot),b=slot||br(n),g=w?'w':({head:'h',armor:'a',shield:'s',cloak:'c',garment:'c',shoes:'f',accessory:'y'})[b]||'',N=n.replace(/ \(.*$/,'').replace(/ \[\d\]$/,'').toLowerCase(),t=(d||'')+' '+(n.match(/ \((.*)\)$/)||[0,''])[1],T=ty?({i:'I',g:'G'})[ty]||'C':g?'G':/heals|recovers|\bSP\b|^ ?(ends|cures) |jumps to|back to the save|tames|casts |for \d+ (min|s)\b|from the box/.test(t)&&!/ card$/.test(N)?'I':'C';
if(T=='G')return'G'+(g||'o');if(T=='I')return'I'+(/tames|pet egg/.test(t)?'t':/for [\d.]+ (min|s|h)\b|attack speed/.test(t)?'b':/heals|recovers|gives [\d ]+(to \d+ )?SP|raises a fallen|\b(ends|cures) (poison|silence|blind|curse|stun)/i.test(t)?'h':/jumps to|back to the/.test(t)?'w':/from the box|gives \d+ [A-Z]/.test(t)?'x':/^ ?casts /.test(t)?'s':'o');
return'C'+(/\barrows?$|^arrow of |quiver$|bullet|cannon ?ball|^kunai|shuriken$/.test(N)?'a':/ card$/.test(N)?'c':/elunium|oridecon|gemstone|star crumb|star dust|phracon|emveretarcon|empty bottle|^steel$|^iron$|iron ore|^coal$|bradium|carnium|crystal blue|green live|red blood|wind of verdure|rough wind|flame heart|mystic frozen|great nature/.test(N)?'m':'l')};
window.C3K.L={I:['Item','flask:red',[['h','Healing','heart:red'],['b','Boosts','arrow-big-up-lines:amber'],['w','Wings','feather:blue'],['s','Magic','wand:purple'],['t','Taming','paw:brown'],['x','Boxes','gift:pink'],['o','Other','dots:gray']]],G:['Gear','shield:blue',[['w','Weapons','sword:gray'],['s','Shields','shield:blue'],['h','Head','crown:amber'],['a','Armor','shirt:blue'],['c','Cloaks','jacket:teal'],['f','Shoes','shoe:brown'],['y','Accessories','diamond:teal'],['o','Other','dots:gray']]],C:['Etc','package:brown',[['a','Arrows','bow:brown'],['c','Cards','cards:purple'],['m','Materials','hexagon:teal'],['l','Loot','coins:amber'],['o','Other','dots:gray']]]}})();
