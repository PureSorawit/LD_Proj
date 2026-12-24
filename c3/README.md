# c3/: widgets of the third campaign

For the GM of another campaign: what each file does, what data it wants, and which parts are worth copying. **Copy a file into your own folder before you change it.** The examples below are complete and tested; change the names and numbers.

The style is a classic online RPG: base and job level, six stats, skill levels, HP and SP, one coin (`z`).

## How a widget works
One file = one function on `window`. The chat sends an empty `div`, the script, and a data object. The engine draws everything.

```html
<h2 class="sr-only">Choice card</h2><div id="cc"></div>
<script src="https://cdn.jsdelivr.net/gh/PureSorawit/LD_Proj@HASH/c3/card.js"></script>
<script>(function r(n){if(window.CC)CC("What next?",[["Plan one","Main risk"]]);else if(n<100)setTimeout(()=>r(n+1),50);else document.getElementById('cc').textContent='Widget did not load'})(0)</script>
```

The little loop waits until the file has loaded, and says so when it does not. Replace `HASH` with a commit hash, never `@main`.

## The files
| File | Call · div id | What it is | Worth taking |
|---|---|---|---|
| `card.js` | `CC(title, plans)` · `cc` | choice card with Go, Edit and an own action | tags for what a plan costs; buttons go under the text on a phone |
| `board.js` | `EB(D)` · `eb` | job board: rank and progress, papers, quests heard of, who did what this week | buttons to take a paper or accept a quest |
| `battle.js` | `BT(D)` · `bt` | party, enemies, and what the hero can do | damage estimate per enemy, distance and SP check, ammo switch, boost preview |
| `points.js` | `PT(D)` · `pt` | spend stat and skill points | live preview of all numbers; this and the next skill level |
| `tree.js` | `ST(D)` · `st` | all skills in one picture, every level, spend skill points | "I spend skill points: ..." |
| `record.js` | `RC(D)` · `rc` | status window with tabs: status, skills, gear, bag, party, quests | fits any RPG with one hero |
| `trade.js` | `TR(D)` · `tr` | buy and sell, or storage | "Sell all", gear compared with what is worn |
| `craft.js` | `AC(D)` · `ac` | turn loot into ammo | compares crafting with selling, best first |
| `make.js` | `MK(D)` · `mk` | brewing, cooking, woodworking, sewing: a chance per piece | shared material counted across all recipes, expected result, worth against the material |
| `home.js` | `HM(D)` · `hm` | rent or buy a home, enlarge it, build and improve rooms | effect now and next, a basket with cost, material and building days |
| `report.js` | `HR(D)` · `hr` | result of a long hunt | loot value and companions |
| `journal.js` | `JN(D)` · `jn` | what the hero knows: to do, mysteries with clues, promises, people, places, story, own notes | clues counted per mystery, answered ones folded away, notes by the player |
| `map.js` | `MP(D)` · `mp` | map in three views: around the town, where to hunt, world | EXP and money per hour, ammo that fits, danger, things that wait, shortest way in days |
| `bag.js` | `BG(D)` · `bg` | what the hero carries, what it is for and worth | search, groups, sort by worth or weight, how long the ammo lasts, an icon at the end of every row (locked, stock or not set; one tap locks), the stock number next to the amount, a switch Free / Stock / Stock + store / Always keep / Lock in the opened row (9th field: number = stock, `-1` = locked, `-2` = always keep all of it in the bag), groups `u` use, `a` arrows, `l` loot, `m` valuables, `g` gear, `k` keepsakes; the tab Stock list has sub-tabs: not set, stock, always keep, locked, keepsakes |
| `wiki.js` + `wikidata.js` | `WK(D)` · `wk` | bestiary: what the hero has seen, and what a veteran remembers of the original game | 738 monsters from the original game with places, cards and drops; search by any word; sure and unsure facts look different |
| `menu.js` | `MN(D)` · `mn` | service desk or quest board, one tap = one order | entries can be blocked with a reason |
| `panels.js` | `PN(null, D)` · `pn` | any read-only table | simple and small |
| `traits.js` | `TT(D)` · `tt` | pick one of several cards | main idea first, then one fact per row |

| `rpg.py`, `rpg_test.py` | command line, no div | the rules in code: hunts, fights round by round, danger checks, dice | the GM only gives orders and reads the result; see "The rules engine" |

Icons are Tabler outline names (`bow`, not `bow-filled`). An icon with a color is written `"flame:coral"`. In texts that support it, use `{i:flame:coral}`. Colors: amber, blue, green, red, purple, teal, coral, pink, gray, brown.

## Tested examples

**Choice card.** Plan: `[text, risk, what it costs]`. The third field is optional.
```js card.js
CC('What next?',[['I use my best arrow on the big one.','If I miss, it is gone',['Fire Arrow x1','SP 12']],['I walk back to town.','I give up the reward'],['I pay for the ferry.','Expensive',['300z']]]);
```
**Battle.** Unit: `[name, subtitle, [hp,max], [sp,max], status, level, bars]`. An enemy may add `distance` and `{d:[hard,soft] defense, md, el:element, f:flee}`. Without that last part the panel says "damage not known yet". Hero (`me`): attack and hit. Ammo (`ar`): `[name, count, element, attack bonus]`, the one in use first: it is shown on top and above the moves as "In use", with a green frame. Tapping another one only compares. Move (`m`): `[name, SP, range, note, icon, blocked because, {p:percent, n:hits}]`. A boost uses `{boost:60, burn:20}` and gets a Preview button; while it is running send `{boost:60, burn:20, on:2}` (rounds left) and the panel counts it in by itself. `fx`: running effects, `[name, what it does, rounds left, icon]`, shown as "Active now". The hero is the first ally.
```js battle.js
BT({h:'Round 2 · old mill',lv:11,k:[['Boost','on','sparkles:coral']],fx:[['Boost','everything 60% stronger',2,'sparkles:coral'],['Focus','Hit +5',19,'focus-2:purple']],a:[['Hero','Archer',[96,124],[20,32],'',11,[]],['Friend','Fighter',[210,288],[35,46],'',18,[]]],e:[['Bear','earth · large',[640,1132],null,'slow',29,[],8,{d:[29,14],el:'earth',f:144}],['Frog','water · small',[90,90],null,'',5,[],25,{d:[5,2],el:'water',f:108}]],me:{atk:57,matk:10,hit:211},ar:[['Fire Arrow',31,'fire'],['Arrow',621,'']],m:[['Shoot',0,20,'','bow:brown',null,{p:100}],['Double shot',12,20,'','arrows-right:blue',null,{p:100,n:2}],['Boost',0,0,'60% stronger','sparkles:coral',null,{boost:60,burn:20,on:2}],['Hide',5,0,'','eye-off:gray','8 rounds left']]});
```
**Points.** Stat: `[name, value, cap, note]`. Skill: `[name, level, max, 'active' or 'passive', {what it raises per level}, [text with {}, [value at Lv 1, value at top level], …], icon, trick]`. `trick` = what the top level adds: a text, or a list of two when the player picks one; it is shown with a star from the start. `pv` feeds the preview: level, job factors for HP and SP, weapon and armor, `bow`, and `bon` for bonuses from skills and gear. Stats hold the bare value, because the cost depends on it.
```js points.js
PT({h:'Spend points',sp:10,stats:[['STR',1,99,'carry weight'],['AGI',11,99,'dodge, attacks per round'],['VIT',1,99,'HP'],['INT',1,99,'SP'],['DEX',20,99,'bow attack, Hit'],['LUK',10,99,'Crit']],kp:2,skills:[['Sharp Eye',2,10,'passive',{DEX:1},['DEX +{}',[1,10]],'eye:amber'],['Double Shot',1,10,'active',null,['SP 12 · two arrows, each {}%',[100,190]],'arrows-right:blue','a third arrow now and then'],['Craft',1,1,'active',null,['SP 10 · turns loot into arrows'],'tools:brown']],pv:{lv:11,hpf:.5,spf:2,watk:30,wmatk:0,hdef:10,hmdef:0,bow:1,bon:{DEX:2}}});
```
**Status window.** Skill: `[name, level, cost, text, null, icon]`. Gear: `[slot, item, numbers, cards, slots, icon, why it is blocked]`; an empty item shows the slot as empty. For more than one set of slots, group them: `gear:[['Gear',[slot rows]],['Costume',[slot rows],'a short note']]`. Each group gets its own button with a count, and any group or slot name works. Bag row: `[name, amount, weight each, note, icon]`. A tab shows only when its data is sent.
```js record.js
RC({name:'Hero',cls:'Archer',rank:11,jlv:5,sub:'Harbor town',money:1411,hp:[124,124],mp:[32,32],wt:[427,2030],bars:[['Base EXP',12450,24200,'amber']],stats:[['STR',1],['AGI',11],['VIT',1],['INT',1],['DEX',20],['LUK',10]],rows:[['Combat',[['{i:sword:red} ATK','57'],['{i:target:blue} Hit','211']]]],sk:[['Archer',[['Double Shot','1/10','SP 12','Two arrows, each 100%.',null,'arrows-right:blue']]]],gear:[['Weapon','Bow','ATK 30',[],0,'bow:brown']],bag:[['Item',[['Red Potion',3,7,'heals 45 HP']]]],party:[['Friend','Fighter',[288,288],[46,46],'fine','Lv 18']],quests:[['Ten shells','The button maker',[4,10],'45z','']],n:['No points to spend']});
```
**Plus and minus** (trade, bag, points, crafting): a tap moves one step, Shift makes bigger steps, Ctrl or Cmd jumps to all or none. In trade and bag, holding the button speeds up.
**Skill tree.** Group: `[name, icon, skills]`. Skill: `{n:name, l:level, m:max (0 = no limit), k:'active', t:text or levels, i:icon, need:[[skill, level]], cap:text at the top level, buy:0 for skills that cost no points, pr:'practice 2/10', how:note}`. `kp`: unspent points; leave it out to only look. Put a skill next to the one it needs: a line joins them.
```js tree.js
ST({h:'Skills',kp:2,g:[['Shots','bow:brown',[{n:'Double Strafe',l:3,k:'active',t:['SP 12 · two arrows, each {}%',[100,190]]},{n:'Strong Shot',l:0,m:5,k:'active',t:['{}% damage',[150,250]],need:[['Double Strafe',5]]}]]]});
```
**Trick at the top level.** `cap:'text'`, or `cap:['text A','text B']` when the player picks one: the window shows both and, once the skill is at its top level, a Pick button (sends "I pick the top level trick of ..."). `pick:0` or `pick:1` = already picked.
**All levels of a skill.** `[text with {}, values, values, ...]`: `[lv 1, top level]` grows in equal steps and is rounded down, or give one value per level: `[7,9,11,13]`. Used in points (6th field), in the status window (7th field of a skill) and in the tree. It opens on hover or tap.
**Bonuses.** `mods:[[name, {field: percent}]]` for anything new that changes numbers: trade `buy`, `sell`; crafting `out`, `sp`, `per` (pieces per use); battle `dmg`, `hit` (flat), or one element: `{fire:-10, wind:10}` changes only arrows, spells and weapons of that element (battle and map: rain, a festival, a blessed place); points: any preview name, such as `ATK`; map `exp`, `loot`. Several add up. Crafting also takes `spark:{boost, left, uses, every, sp}`, battle `br` = burn rounds.
**Trade.** With `wl` the two sides show as tabs; `tabs:1` or `tabs:0` decides for any window, `tab:'s'` opens the second one. With tabs, a side with 5 rows or more gets a filter by itself: All, Cards, Gear, Other (the chosen one is solid with a check mark). A storage window (`st:true`) with 12 rows or more shows as tabs by itself, and its filter has more kinds: Use, Arrows, Herbs, Materials, Cards, Gear, Loot, read from the names. Every row gets an icon from its name. `wear` takes a third value, `{slots:1, cards:["Card name"]}` or `{free:2}` for empty places; gear and card rows then say if a slot is free. A place with two pieces (accessories) takes a list: `accessory:[['Ring',{AGI:2},{slots:1,cards:[['Monkey Card','AGI +1']]}],['Clip',{},{slots:1,cards:[]}]]`; the new piece is then compared with each of them, and cards that would stay behind in the old piece are named. `bl`, `wl`: other names for the two sides, such as 'For sale' and 'Wanted'; with `wl` the tag of a sell row is shown as the person who looks for it. Buy: `[item, price, stock, you own, weight each, gear, wanted, null, seller note]`. `hg:true` shows the bargaining box. `wanted`: how many the hero wants to carry; in storage mode the big "Put in" buttons skip arrows; the button "Restock" buys or takes out what is missing, as far as money, weight and stock allow. A 9th value in a sell row (10th in a buy row) = how many lie in the storage: "you hold 0 (286 in storage)". Gear is `{slot:'weapon', ATK:45, no:'why you cannot use it'}` and is compared with `wear`. Sell: `[item, they pay, you own, weight each, limit, tag, keep, full]`. `full`: how many go at full price, the rest counts half; the window does the math in one row.  `keep`: how many the big buttons leave, `-1` = locked. Without it, potions, wings, arrows, cards and tokens are left out of the big button by their name; send `0` to include one. A row with a tag such as `'half price'` is marked and left out of the "Sell all at full price" button. An empty side is not drawn: `sell:[]` for a shop that only sells, `buy:[]` for one that only buys. Storage mode: `st:true` and `fee`; every row shows its weight, and the bag's weight stands in both headers. A button puts in everything of which some already lies in the storage (same name, text in brackets ignored), down to the stock number. `dc` and `oc` in percent count on the whole line and are rounded once, so cheap things profit too.
```js trade.js
TR({shop:'Village store',wear:{weapon:['Bow',{ATK:30}]},buy:[['Long Bow (ATK 45)',2200,1,0,60,{slot:'weapon',ATK:45}],['Red Potion (heals 45 HP)',25,8,3,7]],sell:[['Tree Root',6,56,1,40]],gm:1411,cg:[427,2030]});
```
**Crafting.** Row: `[loot, have, sell price, pieces of ammo each, ammo, shop price of the ammo, loot weight, note, stock]` (`stock`: how many to keep, `-1` = locked). `spark:{boost:90, left:0}` adds a switch: more ammo and half the SP for 10 of every 30 minutes, best loot first; `left` = minutes until it is ready. `rg`: SP back per 10 minutes of rest. `arrows` = ammo in the bag, `store` = in storage: both stand in a table on top that moves with what you pick (without `store` only the bag).
```js craft.js
AC({h:'Arrow crafting',sp:[32,32],rg:240,wt:[427,2030],arrows:{'Arrow':621},store:{'Arrow':200},r:[['Tree Root',56,6,10,'Arrow',1,1],['Shell',12,4,5,'Stone Arrow',3,1,'Earth: strong against wind']]});
```
**Making.** Chance = 50% + 5% per `lv` + `dex` / 5 + `mods` (`ch`; `batch` multiplies the batch). `mats:{Name:[have, shop price, sells for, stock number]}`. Recipe: `{n, lv: skill level it needs, m:{material: amount}, w: worth each, t: text, i: icon}`. `spark:{boost, left, ch}` = chance while it is on, for one batch every 30 minutes. `pay:{who, fee}` = a paid maker who never fails. `o` the verb in the order, `v` the button, `pr` the practice, `tries:[1,5,15]` pieces for 1, 2, 3 tries. `own:{Name:amount}` and `store:{Name:amount}`: what is in the bag and in storage already, in a table on top that moves with what you pick (`my` = its title).
```js make.js
MK({h:"Potion Brewing Lv 1",my:"My potions",own:{"Red Potion":23,"Green Potion":35},store:{"Red Potion":10},i:"flask:red",o:"brew",v:"Brew",lv:1,dex:33,batch:[5,10],pr:"practice 4/5",spark:{boost:90,left:0,ch:95},
mats:{"Red Herb":[41,12,6],"Green Herb":[12,10,5],"Yellow Herb":[12,40,21],"Empty Bottle":[22,6,3]},
r:[{n:"Red Potion",m:{"Red Herb":2,"Empty Bottle":1},k:["Empty Bottle"],w:25,t:"heals 45 HP"},{n:"Green Potion",m:{"Green Herb":2,"Empty Bottle":1},k:["Empty Bottle"],w:40,t:"cures poison, silence, blind"},{n:"Orange Potion",lv:2,m:{"Red Herb":1,"Yellow Herb":1,"Empty Bottle":1},w:80,t:"heals 105 HP"}],
n:"A failed potion loses its herbs and keeps the bottle."});
```
**Home.** Room: `[name, first price, [text of level 1, 2, 3], icon, level now, why not]`; level 2 costs twice, level 3 five times the first price (`mul`). `own:{n, slots, t}` or, without a home, `offers:[[name, price, text, order, why not, icon, button]]`. `grow:[[name, price, places, text, days, why not]]`. `serv:[[name, text, price text, order, icon, button]]`. `trunk`: the building material.
```js home.js
HM({h:"Home",gm:63400,own:{n:"Small house by the south gate",slots:4,t:"free bed and save point · a friend looks after it, 10z a day"},
grow:[["Big house",60000,8,"everything built stays",10]],serv:[["Kafra chest","opens your storage at home for free","5,000z","I buy the Kafra chest for my home for 5,000z.","package:purple","Buy"]],
trunk:{have:60,need:[0,100,200],each:20,n:"Willow Trunk"},
rooms:[["Kitchen",8000,["dishes work 6 hours","8 hours","the whole day"],"tools-kitchen-2:coral",1],["Herb garden",10000,["20 to 40 herbs every 5 days","40 to 70","60 to 100"],"plant-2:green"]]});
```
**Rooms of the player's own idea.** `cust:{v:[[work, price, text], ...], t:'intro'}` adds a form (name, wish, something to build in, quality) that sends "At home I order a room of my own idea: ...". Such a room is a normal row with a 7th field: `{own:1, d:'what was ordered', st:'ready on day 65' while it is built, w: places, max: top level}`. A level text of `null` shows "effect not known yet"; put the text in once the hero has found out. With `cust` or more than 8 rooms the window has tabs (`tab:'m'` my rooms, `'b'` build, `'c'` own idea, `'h'` the house), so any number of rooms fits.
**Hunt report.** Drop: `[item, amount, note, icon, price each]`. Companion: `[name, [hp before, after, max], level text, share]`. `me`: `[name, class, base level, job level]` now, shown at the top. Bar: `[name, now, next level, color, gained]`: the gained part is bright, the old part pale; after a level-up everything is bright.
```js report.js
HR({h:'Willow grove',me:['Hero','Archer',11,5],cards:[['Time','2 h'],['Kills',100]],bars:[['Base EXP',12450,24200,'amber',4100]],kills:[['Willow',100]],drops:[['Tree Root',28,'',null,6]],res:[['HP',124,118,124]],party:[['Friend',[288,251,288],'no level-up','his share: 27 Tree Root']],stop:'The evening came.',n:['No points to spend']});
```
**Journal.** Row: `[title, day, text or list of lines, group, icon]`. Day: `0` = no date, a number = due then, `-1` = set aside, `-2` = answered. Lists: `t` to do, `m` mysteries (each line is a clue), `p` promises, `w` people, `l` places, `s` story, `n` notes. Empty lists are hidden. More lists with `x:[['q','Quests','scroll:red']]`.
```js journal.js
JN({day:12,t:[['Buy arrows',0,'The shop by the gate.']],m:[['Who took the bell?',0,['Mud on the church floor.','The baker heard a cart at night.']],['Who is the masked man?',-2,'The mayor.']],p:[['Pay the smith',15,'200z for the repair.']],w:[['Old miller',0,'Knows the river.','Village']],l:[['The old mill',0,'Empty since spring.']],s:[['Day 1: I arrive',0,'Rain, and a warm inn.']],n:[['Never trust the cook',0,'']]});
```
**Map.** Three views: around the town, where to hunt, world. Town: `{id, n:name, x, y, seen:1, s:text, wp:warp price or text, w:[people], p:[places], i:icon, c:[x,y] of the town in its own little map}`. `x` and `y` are percent of the map, top left is 0, 0. A town without `seen` is dashed: only heard of. Place: `[name, kind, text, [[monster, level, 1 = not many, 2 = rare]], why it is closed, [x,y]]`. A place with `[x,y]` is drawn round the town, one without it is listed under "In town". Kinds: `town field wood danger shop inn guild holy cave water place`. Way: `[from, to, days, 'ship']`. `sea`: polygons. `mk`: things that wait somewhere, `[townId, text, day or text, icon]` with `day` = today.
**Where to hunt.** Needs `me:{atk, hit, aps: attacks per round}`, `ar` (as in battle) and `mo:{Name:{h:HP, d:[hard,soft], el, f:flee, e:[base,job], z:loot value per kill, c:[level it is fine alone, easy, fine with a healer], j:'open job'}}`. The window finds the cheapest ammo with the best speed, counts EXP and money per hour, how long the ammo lasts and how dangerous it is. `pa`: companions, each with a switch: `{n:'Friend', lv:13, r:'support', on:1}` or `{n:'Knight', lv:18, r:'fighter', atk, hit, aps, sk:[[skill, percent per hit, hits, SP cost]], spr: SP back per round, t:'day 14'}`. A supporter makes it safer and kills nothing; fighters either spread out (kills add up) or stay together (damage adds up). Shared EXP: +20% for each extra member, then split; every level of distance over 15 between the highest and the lowest cuts it by 10%, down to a fifth. Loot is split evenly. `me.sk` (a list of the same shape) and `me.spr` add the switch "Use skills" (on; `sku:0` = off at the start; the order says "all my SP" for easy prey, "keeping a third" or "keeping half" for harder prey): the window takes the best skill for each monster, used with the SP that comes back, so a new skill is only a new row. What changes stays out of `mo`: `kc:{Wolf:40}` = kills so far, `sw:{Wolf:20}` = loot price today in percent. A monster in a place without a row in `mo` is listed as "not fought yet". **Groups:** `me.wsk` (also for a fighter in `pa`) = area skills `[name, percent, hits, SP cost, arrows per use]` adds the switch "In groups" (`grp:0` = off at the start), and `g:6` in a `mo` row = the biggest group one can gather there. The window takes groups when they are faster and the monster is easy; the number is a guess, so the order says "in groups where it is safe and faster" (leave `group` out in rpg.py), or "one by one" when switched off. At most 200 kills an hour in one place, 300 where `g` is 5 or more. Tap a line to see the math. `hu`: 'until evening' or another time for the order. `mods:[[name,{exp:10, loot:20}]]`.
```js map.js
MP({h:'Map · day 12',day:12,at:'a',save:'a',lv:15,gm:500,pa:[{n:'Friend',lv:13,r:'support',on:1},{n:'Knight',lv:17,r:'fighter',atk:70,hit:205,aps:1.1,sk:[['Bash',250,1,8]],spr:1}],me:{atk:80,hit:215,aps:1.2,sk:[['Double Strafe',120,2,12]],spr:2,wsk:[['Arrow Rain',160,1,15,5]]},kc:{Wolf:40,Slime:120},ar:[['Arrow',900,''],['Fire Arrow',300,'fire']],mk:[['a','The smith has my sword ready',14,'sword:gray']],mo:{Wolf:{h:300,d:[14,7],el:'earth',f:121,e:[94,56],z:20,c:[14,18,12]},Slime:{h:30,d:[1,0],el:'water',f:102,e:[16,10],z:4,g:3}},sea:[[[70,30],[100,30],[100,100],[70,100]]],t:[{id:'a',n:'Capital',x:30,y:30,seen:1,s:'big walls',w:['The smith'],p:[['Market','shop','opens at 8:00'],['South field','field','',[['Slime',1],['Wolf',14,1]],'',[40,82]],['Old mine','cave','',[],'closed',[82,24]]]},{id:'b',n:'Harbor',x:62,y:50,seen:1,wp:300},{id:'c',n:'Island',x:88,y:70}],r:[['a','b',1],['b','c',0.5,'ship']]});
```
**Bag.** Row: `[name, amount, weight each, what for, group, price each, icon, 1 = can be used, keep]`. `keep`: a number, or `-1` = locked. It is shown as "stock". A 10th field `1` = "Stock + store": the hero carries that many, the extra goes to storage and is never sold (order: `stock 2 Fly Wing and store the rest`; send such a row as `-1` in shops). Send things with a stock number also when she has 0. Changes are sent as `[Stock list: stock 10 Red Potion, lock Boots, free Tree Root]`. Groups: `u` use, `a` ammo, `l` loot, `m` valuables, `k` keepsakes (always safe, a heart and no lock), `g` gear. The button "Stock list" opens sub-tabs: not set, stock, locked, keepsakes. The icon at the end of a row shows the state; one tap locks, the next tap brings the old state back. The stock number stands next to the amount ("×4 / 10"), and an opened row has the switch Free / Stock / Lock. `ah`: shots per hour of hunting.
```js bag.js
BG({h:'Bag',gm:500,wt:[120,2000],ah:120,r:[['Arrow',600,.1,'plain','a'],['Red Potion',3,7,'heals 45 HP','u',12,'',1],['Tree Root',56,1,'makes arrows','l',6]],n:'Prices are the last ones seen.'});
```
**Bestiary.** Load `wikidata.js` before `wiki.js` (the general game facts, one line per monster, from the rAthena project, about 100 KB). `met` holds only what the hero knows for sure and goes first: `{Name:{lv, el, sz, rc, pl:places, dr:drops, cd:card, w:one note, as:'name in the data' when it differs, boss:1}}`, every field optional. A monster that isn't in the data shows with `met` alone. `kc`: kills. `nt:{Name:'own note'}`. `b`: a page "Basics", `[[title, [lines]]]`. `tab`: `mon`, `pla`, `bas`. `f`: `met`, `near`, `boss`, `all`. `q`: a first search. `open`: a name. Sends `[Bestiary: tell me more about Wolf]` and `[Bestiary note on Wolf: ...]`. Everything with a yellow `?` comes from the game and may be different in your world.
```js wiki.js
WK({h:'Bestiary',lv:15,kc:{Wolf:15},met:{Wolf:{lv:25,el:'earth',sz:'medium',rc:'brute',pl:'north road',w:'Hunts in packs.'},'Lamp Eater':{lv:12,el:'wind',sz:'small',rc:'insect',pl:'old mine',w:'Not from the game.'}},nt:{Wolf:'Not alone again.'},b:[['Elements',['Water beats fire, fire beats earth, earth beats wind, wind beats water.']]]});
```
**Menu.** Entry: `[label, small text, the order it sends, right text, blocked because, icon, details]`. `details` (optional): a longer text that opens on a tap, with the order button inside (its word: `b`). Section: `[title, entries, note]`. With more than 11 entries in two or more sections every section becomes a tab by itself; `tabs:1` or `tabs:0` decides, `tab:1` opens the second one. A blocked entry shows its small text and the reason.
```js menu.js
MN({h:'Travel desk',s:[['Services',[['Open storage','one use','I open my storage.','10z','','package'],['Warp to the capital','','I pay 800z for the warp to the capital.','800z','Not enough money','map-pin']]]]});
```
**Job board.** `b:{n:rank, p:[papers done, needed], s:[red seals done, needed], t:what else}`, `bc:{rank:color}`, `tok` with `tl`: tokens and their name. Paper: `{n:name, k:'hunt' (guard escort find bring strong night lead), r:1 = red seal, w:who and why, b:rank, t:time, z:pay, y:small text under the pay, e:EXP, x:extra, d:danger, c:0 = does not count for the next rank, g:[done, needed], st:'taken' or no:'why not', o:order}`. Quest: `{n, w:who told it, p:place, t:time, d:danger, x:reward, st, o}`. `w`: `[[who, what, 1 = the hero]]`. Leave out what is empty. Without `o` the button sends "I take the paper: ..." or "I accept the quest: ...".
```js board.js
EB({h:'Job board',bc:{Iron:'gray',Silver:'teal'},b:{n:'Silver',p:[3,10],s:[1,2]},a:[{n:'Rats in the mill',k:'hunt',w:'The miller sleeps badly.',b:'Silver',t:'2 hours',z:1200,y:'you keep the loot',x:'5 potions'},{n:'One night at the ferry',k:'night',r:1,b:'Silver',t:'one night',z:9000,d:'dark water'}],q:[{n:'The lost bell',w:'an old man',p:'the woods',t:'a day',x:'a cloak'}],w:[['Two sisters','found a cow'],['The hero','rang the bell',1]]});
```
**Any table.** Section: `[title, columns, rows, widths in percent]`.
```js panels.js
PN(null,{h:'Monsters met',s:[['Forest',['Name','Lv','Element'],[['Bear',29,'{i:mountain:brown} earth'],['Frog',5,'{i:droplet:blue} water']]]],n:'Only what she has seen herself.'});
```
**Pick a card.** Effect: `[main idea, [[icon, label, text, color], …], example]`. Colors here are hex values.
```js traits.js
TT({h:'Choose a blessing',c:[['Warm Hands','','',['Cold hurts you less.',[['snowflake','Cold damage','−30%','#378ADD']],'A 100 damage ice hit does 70.']],['Long Stride','','',['You walk faster.',[['run','Speed','+20%','#1D9E75']],'']]]});
```

## The rules engine: rpg.py
Python 3, no packages, one file. It rolls hunts and fights by fixed rules, so the GM doesn't write new code every time and every fight follows the same rules. It holds formulas only: monsters are pasted in as table rows, and the hero comes from the GM's own save.

**Get it** (use a commit hash, so it never changes during a campaign): `curl -s https://raw.githubusercontent.com/PureSorawit/LD_Proj/HASH/c3/rpg.py -o rpg.py`

**State.** One file, `state.json`, written by `set` and kept up to date by every order (HP, SP, EXP, levels, arrows, cooldowns). `undo` goes back one order. `"dry":1` in any order rolls without keeping. An error changes nothing and says what is wrong.

| Order | What it does |
|---|---|
| `set '{"hero":{...},"party":[...]}'` | writes heroes and companions; a later `set` changes only the fields it names (a companion is replaced as a whole). Shows all derived numbers: compare them with the save once |
| `show` | derived numbers of everybody |
| `check '{"mob":ROW,"with":["Friend"]}'` | how dangerous, rounds per kill, kills per hour. `"more":1` = two at once. `"group":0` = also compares one by one with groups |
| `hunt '{"mob":ROW,"h":8,"with":[...]}'` | a whole hunt; prints the reason it stopped and a ready `HR({...})` call for the hunt report |
| `fight '{"mobs":[ROW,ROW],"d":20,"with":[...]}'` | starts a fight; names are "Wolf A", "Wolf B" |
| `round '{"act":{"Hero":"Double Strafe>A"}}'` | plays a round (`"n":3` = three). Who has no order acts by himself. At the end it gives EXP and drops |
| `end`, `pass '{"min":30,"sit":1}'`, `pass '{"bed":1}'` | stop a fight; time passes; a night in a bed |
| `loot`, `roll 2d10+10`, `enc 4`, `road`, `try 3 spark` | drops of n monsters, dice, encounter checks, practice tries |

**Hero or companion:** `{n, job, lv, jlv, exp, jexp, st:[STR,AGI,VIT,INT,DEX,LUK], bon:{DEX:2}, hpf, spf (HP and SP factor of the job), watk, wmatk, hdef, hmdef, add:{ATK, HP, SP, Hit, Flee, "HP%", "SP%" ...} (percent counts on the flat bonuses too), bow:1, el, hp, sp, sk, ar, spark, memory}`. A companion also has `r:"support"` or `"fighter"`. Skill: attack `{p:percent, n:hits, c:SP, push, slow, stun, area, el, mag, manual:1 = never by itself}`, buff `{c, v:{DEX:3}, rd:rounds, all:1}`, heal `{hl:skill level, c}`. Arrows `[name, count, element, extra ATK]`, the one in use first. `fix:{atk, hit, mhp ...}` sets a number directly for people whose stats are unknown. Once per fight: `first:1` = the first shot can't miss, `ward:50` = the first hit on this person does 50%. `ksp:3` = SP for every kill. `spark:{b, burn, jump, left, cd}`: `cd` = its cooldown in minutes (30).
**Monster row**, 10 columns: name, level, HP, ATK, "hard + soft DEF", AGI, "element, size, race", "base / job EXP", behavior, "drops in %". From the behavior it reads: aggressive, slow walker, fast, does not walk, shoots from N steps. As an object: `{"row":ROW, "x":"extra drops", "k":kills so far, "sc":1 = scarce, "cn":"King Card" = the card's name when it isn't "<monster> Card", "mv":{"n":"Bite","st":"poison","rd":3}}`. Slots in a drop name: `Pike [2/4] 0.3` = 2 open now, 4 at most; the report shows "Pike [2]" and a note. Special move: `p` chance (10), `x` percent, `hits`, `st` status with `rd` rounds, `all`, `pierce`, `drain`, `push`, `el`, `mag`.
**Conditions of the day** (weather, night): `set '{"wx":{"fire":-10,"wind":10}}'` counts in every hunt and fight for both sides until it is set again; `{}` = nothing. Keys: an element in percent, `rng` steps more or less for everything that shoots farther than 10 steps, `strong` = 1 in N for a strong monster, `scene` and `danger` = percent for the encounter roll.

**Hunt options:** `days`, `mode` spread / together, `skills:0`, `res` part of the SP to keep, `rest` percent, `ar` which arrows and in what order, `danger:1`, `goal` kills, `wt:[now, max]`, `price:{}`, `had:[]` rare things already known, `stoprare:0`, `enc:0`, `share:0` (everybody keeps his own EXP), `force:1`. `pot:{"n":"Speed Potion","have":4,"more":20,"h":2}` = a potion for one more normal attack (20% chance a round, 2 hours), drunk again whenever it ends, none in the last half hour; `who` for another fighter, a list for several. The report shows how many are left.
**Hunting in groups:** by itself the engine compares one by one with groups of 2, 3, 4 and more, rests included, and takes the fastest one that is clearly safe (needs a skill with `area`). `"group":1` = one by one, `"group":4` = groups of 4 if they pass the danger check, `"group":"groups"` = the best group. The biggest group comes from the behavior text: "others of its kind help it", packs, camps 6, aggressive 4, others 3, what doesn't walk and mini-bosses 1; `"grp":6` in the monster object goes first. Area skills with `manual:1` are used in groups, `manual:2` never. In a party that stays together the one with `hold:1`, else the strongest who fights close, draws the group. Strong ones are always fought alone.
**Round options:** `spark`, `memory` (a name, or 1 for the hero; refused while the cooldown runs; a wrong name in any order is refused too), `q:{"Hero":{"n":"Red Potion","hp":45,"cure":["poison"]}}` the quick item (a speed potion: `{"n":"Speed Potion","more":20,"h":2}`), `ar` arrow to use from now on, `mob:{"Wolf A":{"t":"Friend","mv":"Bite","wait":1}}` what a monster does. Orders: `Skill>A`, `shoot>A`, `Heal>Friend`, `wait`, `back 10`.

**Test it** after every change: `python3 rpg_test.py` (about a minute) must end with ALL OK. It checks fixed numbers, errors, undo and random games.

## What to change in a copy
- The six stats, their rising cost and every preview formula are written into `points.js` (`ro`, `der`). Another rule system needs its own formulas there.
- The damage formula, the hit chance and the element chart are in `battle.js` (`est`, `mul`, `BEAT`). They must match what the GM rolls, or the estimate is wrong.
- In `rpg.py`: `derive` (all numbers from stats), `mult` (elements), `CURVE` (kills per hour), `group_time` and `limit` (hunting in groups), `party_share`, `table` (drops every monster has). `map.js` has the same curve in `CV`, the same group rule in `bestG` and the same party rule: change both.
- Icons by name: `KW` in `points.js` and `record.js`, `KI` in `report.js`, `UI` in `card.js`, `ICN` in `craft.js`. Put your own words there. The first match wins, so special names come before general ones.
- Skill names, "Arrow Crafting" and "Zeny" appear in button messages of `craft.js` and in `trade.js`.

## Good parts to copy
- **Show the effect, not only the price.** Before spending anything the player sees old → new.
- **Never leak secrets in the data.** It can be read by the player. Leave out what the hero does not know, and let the widget say "not known yet".
- **Say why something is not possible** ("too far", "not enough SP") instead of hiding it.
- **Keep rows small.** One line per thing, details in small text, buttons on the right.
