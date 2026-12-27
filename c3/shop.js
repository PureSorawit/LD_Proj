/* Stock of a normal shop: node shop.js '{"t":"Payon","day":12,"own":{...},"keep":{...},"got":{"Resin":[[12,60]]}}'
   Worked out from town and day, so the same day always shows the same shelves. Every town gets one delivery in seven days; between two
   deliveries other people buy, and what the player bought (`got`: [day, pieces]) stays gone until the next cart. Needs market.js beside it. */
const M=require('./market.js');
const H=s=>M.H(s)/4294967296;
/* everyday things that never stand on the big market: name | price | weight | gear slot, text, level, jobs */
const OWN={};`Lamp Oil|10|3
Bandage (heals 10 HP, not in a fight)|8|1
Carrot (heals 18 HP)|8|2
Potato (heals 15 HP)|12|2
Arrow|1|0
Sea Salt|3|1
Wild Garlic|4|1
Pepper Berry|8|1
Mushroom Cap|6|1
Pickaxe|300|80
Wood Axe|250|60
Fishing Rod|150|20
Warm Coat (keeps you from getting Tired in the snow)|200|10
Condensed Potion Creation Guide|5000|1
Knife|50|40|weapon|ATK 17; dagger|1|NSMAGT
Cutter|300|50|weapon|ATK 25; dagger|1|NSMAGT
Sword|900|80|weapon|ATK 45; sword|2|SMTN
Club|60|70|weapon|ATK 23; mace|2|NSMC
Axe|600|80|weapon|ATK 38; axe|3|SMTN
Two-Handed Axe|32300|250|weapon|ATK 185; two hands, axe|30|SM
Bow|800|50|weapon|ATK 30; bow|4|AT
Rod|500|40|weapon|MATK 30; rod|1|NGC
Javelin|200|70|weapon|ATK 28; spear|4|S
Spear|1200|85|weapon|ATK 44; spear|4|S
Lance|32300|250|weapon|ATK 185; two hands, spear|33|S
Cotton Shirt|100|10|armor|DEF 10|1|*
Jacket|700|20|armor|DEF 20|1|*
Adventurer's Suit|1000|30|armor|DEF 25|1|*
Wooden Mail|1700|100|armor|DEF 30|1|SM
Full Plate|35000|450|armor|DEF 75|40|S
Guard|500|30|shield|DEF 15|1|*
Hair Band|400|10|head|DEF 10; top|1|*
Bandana|350|10|head|DEF 10; top|1|*
Eye Patch|300|10|head|DEF 0; middle|1|*
Flu Mask|300|10|head|DEF 0, silence 10% less likely; low|1|*
Grampa Beard|800|10|head|DEF 0, looks only; low|1|*
Mr. Smile|60|10|head|DEF 1; middle and low|1|*`.split('\n').forEach(l=>{const[n,p,w,s,d,lv,j]=l.split('|'),b=n.replace(/ \(.*/,'');OWN[b]=s?{t:'g',s,b,d,w:+w,p:+p,lv:+lv,j,x:'0'}:{t:'u',n,b,p:+p,w:+w,o:null}});
const find=b=>OWN[b]||M.GOODS.find(x=>x.b==b&&x.t!='q')||M.LOOT.find(x=>x.b==b)||M.GEAR.find(x=>x.b==b)||M.GEAR.find(x=>x.b==b+' [1]');
/* a list with ! in front is always there, every other thing has a 75% chance for each delivery. A thing can carry its own price: Name=580 */
const L=s=>s.split(',').map(x=>x.trim());
const BASE='!Red Potion,!Fly Wing,!Butterfly Wing,!Torch,!Lamp Oil,!Bandage,!Apple,!Carrot,!Potato,!Bread,!Empty Bottle,!Arrow,!Concentration Potion',ELE='Fire Arrow,Crystal Arrow,Arrow of Wind,Stone Arrow',
BLADES='Knife,Cutter,Main Gauche,Dirk,Dagger,Stiletto',HERB='Red Herb,Yellow Herb,White Herb,Green Herb,Blue Herb';
/* the world gets stronger by season: Name>91 = only from day 91 on; ~Name = a rare single piece (10%), as normal as the rest one season later */
const STEP2='Saber>91,Haedonggum>91,Tsurugi>91,Broad Sword>91,Two-Handed Sword>91,Gladius>91,Damascus>91,Buster>91,Trident>91,Halberd>91,Morning Star>91,Arc Wand>91,Arbalest>91,Gakkung Bow>91',
STEP3='Unrivaled Bow>91,Burning Bow>91,Ivory Knife>91,Zweihander>91,Vecer Axe>91,Great Axe>91,Thunder Spear>91,Erde>91,Gentleman\'s Staff>91,Healing Staff>91';
const TOWN={
Izlude:{Tools:BASE,'Dagna':'Knife,Cutter,Main Gauche,Sword,Blade,Club,Mace,Guard,Sandals,Shoes,Hood,Hat,Ribbon,Cotton Shirt,Adventurer\'s Suit',Harbor:'!Fresh Fish,Tentacle,Sea Salt,Big Fish'},
Prontera:{Tools:BASE+',!Orange Potion,!Yellow Potion,!Green Potion,!Awakening Potion,Milk,Grape Juice,Yellow Herb,Magnifier','Church':'!Holy Water','Arrow maker and stone cutter':'!'+ELE.replace(/,/g,',!')+',Silver Arrow,Iron Arrow,!Resin,Willow Trunk,Red Blood,Crystal Blue,Wind of Verdure,Green Live',
 Weapons:BLADES+',Sword,Falchion,Blade,Rapier,Scimitar,Ring Pommel Saber,Katana,Slayer,Bastard Sword,Bow,Composite Bow,Great Bow,Crossbow,Rod,Wand,Staff,Club,Mace,Smasher,Flail,Chain,Axe,Javelin,Spear,Pike,Guisarme,Glaive,Partizan,'+STEP2+',~'+STEP3.replace(/,/g,',~'),
 Armor:'Cotton Shirt,Jacket,Adventurer\'s Suit,Leather Jacket,Mantle,Guard,Buckler,Hood,Muffler,Sandals,Shoes,Boots,Goggles,Hat,Cap,Ribbon,Turban','Refiner and smith':'!Rough Oridecon,!Rough Elunium,Coal,Iron Ore,Iron'},
Payon:{Tools:BASE+',Green Potion,Orange Potion',Arrows:'!'+ELE.replace(/,/g,',!')+',Iron Arrow',Weapons:'!Bow,!Composite Bow,Great Bow,Crossbow,Dirk,Dagger,Javelin,Spear,Arbalest>181,Gakkung Bow>181',Armor:'Jacket,Leather Jacket,Mantle,Hood,Muffler,Sandals,Shoes,Boots',Herbs:'!Red Herb,!Green Herb,Yellow Herb,White Herb,Blue Herb,Honey,Mushroom Cap,Mushroom Spore','Glue maker and wood':'!Resin,!Willow Trunk,Wood Axe,Red Blood,Crystal Blue,Wind of Verdure,Green Live'},
Morroc:{x:1,Tools:BASE+',!Green Potion,!Red Herb=14,!Yellow Herb=46,!Meat,Orange Potion,Yellow Potion,!Awakening Potion',Weapons:BLADES+',Gladius,Damascus,Bow,Composite Bow,Rod,Fire Arrow,Crystal Arrow,Stone Arrow,Silver Arrow,Jur,Saber>181,Katar>181',Armor:'Guard,Buckler,Sandals,Shoes,Boots,Hood,Muffler,Jacket,Mantle,Coat,Silk Robe,Silver Robe,Thief Clothes',Jewelers:'Emerald,Opal,Topaz,Sapphire,Amethyst,Flower Ring,Skull Ring','Glass and fire':'Red Blood,Resin=14,Coal,Fine Grit'},
Alberta:{Tools:BASE+',!Orange Potion,Yellow Potion,Green Potion,!Awakening Potion,!Fresh Fish=20,!Sea Salt,Fishing Rod',Weapons:'Sword,Falchion,Blade,Dirk,Dagger,Stiletto,Rod,Bow,Axe,Battle Axe,Hammer,Buster,Two-Handed Axe,Saber>181,Broad Sword>181,Trident>181',Armor:'Manteau,Padded Armor,Chain Mail,Cap,Glasses,Sunglasses,Hood,Muffler,Sandals,Boots','Ship chandler':'Resin,Willow Trunk,Strong Thread,Iron,Coal,Crystal Blue,Wind of Verdure,Fire Arrow,Crystal Arrow,Arrow of Wind,Stone Arrow'},
Geffen:{Tools:BASE+',!Orange Potion,!Yellow Potion,!White Potion,!Green Potion,!Awakening Potion,!Magnifier,Grampa Beard,!Silver Arrow',Weapons:BLADES+',Sword,Bow,Rod=475,Wand=2570,Staff=6270,Arc Wand=11600,Gentleman\'s Staff>181',Armor:'Cotton Shirt,Jacket,Adventurer\'s Suit,Silk Robe,Silver Robe,Circlet,Sandals,Hood,Guard,Mirror Shield','Cosima Vale':'!Blue Gemstone,Red Gemstone,Yellow Gemstone','First ring':'Scell=51,Garlet=23,Zargon=132,Red Blood,Crystal Blue,Wind of Verdure,Green Live,Resin'},
Aldebaran:{Tools:BASE+',!Orange Potion,!Yellow Potion,!White Potion=580,Slim White Potion=750,!Green Potion,!Awakening Potion',Philippa:'!Empty Bottle=5,'+HERB+',Condensed Potion Creation Guide',Weapons:BLADES+',Gladius,Damascus',Armor:'Helm,Buckler,Shield,Mantle,Coat,Padded Armor,Chain Mail,Full Plate,Manteau,Boots'},
Lutie:{Tools:BASE+',!Orange Potion,!Yellow Potion,!White Potion,!Candy,!Piece of Cake,!Warm Coat,Glass Bead,Well-baked Cookie',Armor:'Muffler,Mantle,Coat,Boots,Hood,Ear Muffs'},
Comodo:{Tools:BASE+',!Yellow Potion,!White Potion,!Awakening Potion,!Coconut=40,!Melon=55,Fresh Fish=8',Stage:'Violin,Mandolin,Lute,Rope,Whip,Wire Whip',Armor:'Padded Armor,Chain Mail,Full Plate,Coat,Mantle,Manteau,Boots,Shield'},
Underbell:{Barnabas:'!Red Potion,!Orange Potion,Yellow Potion,White Potion,!Bread,!Torch,!Lamp Oil,!Pickaxe,Safety Helmet,Goggles,Bell Thread,Rope Arrow',Melisande:'!Honey=110,Royal Jelly=4000'}};
/* our own gear: about one visit in ten; the wide pool: useful goods, nothing rare */
const STAR=L("Reedwhistle Bow,Ashwood Longbow,Lamplighter's Rod,Cobbler's Knife,Bellringer's Mace,Miller's Apron,Pinewood Vest,Fisher's Stormcoat,Quill Vest,Brigan Coat,Barrel Lid,Husk Shield,Pedlar's Cape,Cork Sandals,Tinker's Goggles,Pressed Flower Clip,Tower Slippers,Student's Cuffs,Water Bearer's Belt,Drumhide Vest"),
WIDE=M.GOODS.filter(x=>/^[ufkw]$/.test(x.t)&&x.p>=20&&x.p<=700&&!/^(Bubble Gum|Dead Branch|Authoritative|Steel|Slim)/.test(x.b));
const most=(x,z)=>{const p=x.p;if(x.w>=20&&x.t!='g')return 1+Math.floor(z*4);if(x.t=='g')return p>10000?1:p>3000?1+(z>.6):1+Math.floor(z*3);if(x.t=='a'||x.b=='Arrow')return Math.round((8+z*22))*100;if(x.t=='o'||x.b=='Willow Trunk')return p<100?Math.round(70+z*170):Math.round(3+z*6);
 if(x.t=='m')return p>=1000?1+Math.floor(z*3):p>=400?2+Math.floor(z*6):p>=90?6+Math.floor(z*15):40+Math.floor(z*110);return p<=100?Math.round(40+z*70):p<=300?Math.round(25+z*35):p<=700?Math.round(12+z*18):p<=1000?Math.round(6+z*10):1+Math.floor(z*3)};
const shop=D=>{const T=TOWN[D.t];if(!T)throw Error('no such town: '+D.t+'. Known: '+Object.keys(TOWN).join(', '));if(!Number.isInteger(D.day))throw Error('day missing');
 const off=Math.floor(H('cart '+D.t)*7),wk=Math.floor((D.day-off)/7),since=D.day-off-wk*7,cart=D.day-since,got=D.got||{},out=[];
 const row=(place,e)=>{let q=e,sure=q[0]=='!',one=q[0]=='~';if(sure||one)q=q.slice(1);const[q0,pp]=q.split('='),[b,on]=q0.split('>'),y=find(b),x=y&&M.now_(y,D.day);if(!x)throw Error('unknown thing: '+b);if(x.on>D.day||on&&D.day<+on)return;const k=D.t+'|'+place+'|'+b+'|';if(!sure&&H(k+wk+'there')>=(one&&D.day<+on+90?.1:.75))return;
  const base=pp?+pp:x.p,pr=Math.max(1,Math.round(base*(.93+.14*H(k+wk+'price')))),m0=most({...x,p:base},H(k+wk+'pieces'));let n=m0;for(let d=1;d<=since;d++)n-=x.t=='g'?(H(k+(cart+d)+'sold')<.09?1:0):m0*.14*H(k+(cart+d)+'sold');
  if(b=='Arrow')n=Math.max(n,500);const mine=(got[b]||[]).filter(g=>g[0]>=cart&&g[0]<=D.day).reduce((a,g)=>a+g[1],0);n=Math.max(0,Math.floor(n)-mine);
  if(n>0)out.push({place,x,b,n,p:pr,sl:0})};
 for(const pl in T)if(pl!='x')L(T[pl]).forEach(e=>row(pl,e));
 if(D.t=='Prontera'||D.t=='Payon'||D.t=='Alberta')out.filter(q=>q.x.t=='g'&&q.x.p<=9000&&q.x.s!='head').forEach(q=>{if(H(D.t+q.b+wk+'slot')<.2){const p=Math.round(Math.max(q.p*2.5,q.p+2900));if(!(got[q.b+' [1]']||[]).some(g=>g[0]>=cart&&g[0]<=D.day))out.push({...q,b:q.b+' [1]',n:1,p,sl:1})}});
 const ex=H(D.t+wk+'extra')<.5?1:2,F=Object.keys(T).find(k=>k!='x');for(let i=0;i<ex;i++){const x=WIDE.filter(y=>!(y.on>D.day)&&!out.some(o=>o.b==y.b));row(F,'!'+x[Math.floor(H(D.t+wk+'what'+i)*x.length)].b)}
 if(H(D.t+wk+'star')<.1)row(F,'!'+STAR[Math.floor(H(D.t+wk+'which')*STAR.length)]);
 return{out,cart:cart+7}};
const rows=(D,S)=>{const own=D.own||{},keep=D.keep||{};return S.map(q=>{const x=q.x,g=x.t=='g',o=g?M.obj(x.s,x.d):null,w=own[q.b],h=Array.isArray(w)?w[0]:w||0;if(o){const z=M.no(D,x);if(z)o.no=z}
 const r=[g?q.b+' ('+x.s+' · '+x.d.replace(/; /g,', ')+')':x.n&&x.t!='o'?x.n:x.b,q.p,q.n,h,(x.t=='a'||x.b=='Arrow')&&D.aw===0?0:x.w,o];if(keep[q.b]!=null)r.push(keep[q.b]);return r})};
module.exports={shop,rows,TOWN,find};
if(require.main===module){const D=JSON.parse(process.argv[2]),S=shop(D);console.log('GM ONLY. '+D.t+', day '+D.day+'. Next cart: day '+S.cart+'. One screen for each place; `buy` rows for trade.js');const P=[...new Set(S.out.map(q=>q.place))].filter(p=>!D.at||p==D.at);
P.forEach(p=>{const q=S.out.filter(o=>o.place==p);console.log('\n'+p+': '+q.map(o=>o.b+' '+o.p+'z x'+o.n).join(', '));if(D.at||D.rows)console.log('buy: '+JSON.stringify(rows(D,q)))})}
