# The map (`atlas.js`) and the bestiary (`beasts.js`)

Two windows that only draw. Every number comes from the engine; the files count nothing about hunts, ways or damage. They are meant to replace `map.js` and `wiki.js`, which stay as they are for older calls.

| File | Call · div id | Loaded before it |
|---|---|---|
| `atlas.js` | `AT(D)` · `at` | `icons.js` |
| `beasts.js` | `BE(D)` · `be` | `icons.js`; `goods.js` too when things are sent as numbers |

With `go.js`: `{f:'AT', id:'at', d:D}` and `{f:'BE', id:'be', d:D}`.

**For both**
- Every field may be missing; then nothing is shown in its place.
- The player can read the data. **Send only what the hero knows.**
- Count once and keep the result until level, gear, arrows, buffs or party change. Then the window opens fast.
- Lists show pages (6 and 8 rows), long parts fold, the top right corner stays free. Drawn at 340, 680 and 1,500 pixels.
- The elements: `neutral water earth fire wind poison holy shadow ghost undead`.

---

## atlas.js: the map

Four views: **Around** (the land round the town), **Best prey** (every monster once, the best first), **Choose** (tick what to hunt), **World** (ways to other towns; the hunting places there are folded, six at a time).

### D
| Field | What it is |
|---|---|
| `h` | title; without it the name of the town |
| `day`, `tm`, `gm` | today, the time now as `"14:10"`, the hero's Zeny |
| `hl` | hours she can still hunt today (5.5 = 5 h 30 min, 0 = none left), counted by the engine |
| `at`, `save` | id of the town she is in, id of the save point |
| `hu` | the time in the order, `"until evening"` |
| `need` | `[base EXP, job EXP]` of her whole present level. With it EXP is shown as % of a level, without it as a number |
| `w` | who could come along: `[[], [["Friend","Swordman",33]], ...]` = one entry for each choice, each a list of `[name, class, level]`; `[]` = alone. The engine counts every choice |
| `wi` | which choice is picked at the start (0 = the first) |
| `m` | monsters, once each: `[name, level, element, {k: kills, f: [drops found, drops in all], b: 1 mini-boss / 2 MVP}]`. Places name them by their number in this list |
| `t` | towns, `p` places, `r` ways between towns, `mk` what waits somewhere: see below |
| `sea` | polygons of water on the world map, `[[[x,y], ...], ...]` |
| `g` | ground on the world map: `[kind, x, y, half width, half height]` |
| `tab` | view at the start: `around`, `best`, `pick`, `world` |
| `only` | show only these views, `["pick"]` = nothing but the choice of prey |
| `srt`, `far`, `lk` | order in Best prey: `e` EXP, `j` Job EXP, `z` Zeny, `b` both (half EXP, half Zeny, each as a part of the best prey in the list that isn't dangerous; the window counts this itself); `far:1` = all towns; `lk:1` = the box "Luck" is ticked: luck is added to the Zeny, in the column and in the sorts Zeny and Both |
| `q` | a first search in Best prey (monster, element, place, town) |
| `sel`, `ts` | place (its number) and town (its id) that are open at the start |

`x` and `y` are percent of the map, top left is 0, 0.

### A town (`t`)
`{id, n: name, x, y, seen: 1, i: "icon:color", s: text, c: [x, y] of the town on its own map, w: [[person, note]], go: [ways], no: why nobody gets there}`. Without `seen` it is dashed, "only heard of".

A way in `go`: `[kind, days, Zeny, [towns on the way], note, arrival]`, arrival in words: `"day 75, 18:00"`. Days may be a text too (`"4 h"`). Kinds: `walk cart ship wing tele kafra portal air`. 0 days = at once. The engine finds the ways; the window only draws the picked one. What costs more than `gm` is shown with "not enough".

### A way between towns (`r`)
`[id, id]` or `[id, id, "ship"]` (dotted).

### A place (`p`)
`{n: name, t: id of its town, k: kind, x, y, h: hours from the town, s: text, l: [neighbors], no: why it is closed, q: [monsters]}`
- `k`: `field wood desert mountain cave ruin water snow castle danger town shop inn guild holy place`.
- `h`: hours on foot from the town (0.7 = 42 min). With `tm` the window also says when she would be there. In Best prey a place at another town shows the quickest way she can pay.
- `v`: the same way with jumps, `[["tele", hours, "SP 50"], ["wing", hours, "12 wings"]]`, counted by the engine on average (one lands anywhere). `tele` only when she has the skill, `wing` only when she carries enough of them. Both share one line; with different times (Teleport needs rests) each time is shown. The window adds what is saved against the way on foot, and does the same for the ways between towns. In company it says "only when you go alone", because everybody lands somewhere else.
- `nj:1`: jumping isn't possible there (the map's `noteleport` flag in the game's data), and the window says so. **When she can jump, every place needs `v` or `nj`**, or the player wonders why the line is missing. Payon Cave, for example, can be jumped on every floor.
- Without `x` it stands folded under "In town".
- `l`: numbers of the places it hangs on, `-1` = the town (also when `l` is missing). The first one is the way she takes.

A monster of a place (`q`): `[number in m, amount, numbers, more]`
- amount: 0 many, 1 not many, 2 rare (never in Best prey).
- numbers: **one row for each entry of `w`**, in the same order: `[danger, EXP, Job EXP, Zeny, luck, kills, lowest HP in %]`, everything for one hour and her own share. Danger: 0 easy, 1 take care, 2 dangerous, 3 too strong. `luck` = cards, old boxes and gear with a slot on average, beside the sure Zeny. `0` in place of the rows = not fought yet, no numbers.
- more: `{t: tactic in words, a: arrow, ah: hours the arrows last, e: job from the board, n: [notes]}`. The engine picks the best tactic; there are no switches for skills, groups, traps or jumping.

### `land.js`: how the engine sends it
`land.js` holds what never changes: monsters with their drops, places with their position, neighbors, hours and jumps, towns, roads, coast and ground of the kingdom. It is made by a script. Each land that opens later has its own file in `lands/` and is loaded behind it. So a call stays short:
- `AT(C3M.atlas(D))` with `at, tm, day, hl, gm, need, w` as below, and: `hq` = place > numbers one behind the other: `monster, place of its arrow in ar or -1, hours the arrows last, place of its way in wy or -1`, then for each choice of company `danger (-1 = not counted), EXP, Job EXP, Zeny, luck, kills, lowest HP`; `b` = `[[monster, kills, found drops as bits in hex, 1 = card found]]`; `tj` = Teleports her SP allow now, `wn` = Fly Wings in the bag (missing = she can't); `pc` = pace (0.5 with a cart or Peco Peco); `go` = paid ways `{town: [[kind, days, Zeny, [], note]]}`; `pp` = people she knows `{town: [[name, class]]}`; `ee` = Eden papers `{"place/monster": text}`; `no` = closed places; `ld`, `sn` = later lands and the towns she knows.
- `BE(C3M.beasts(D))` with `lv, need, me`, and: `b` as above, `been` = places she has been to, `x` = EXP by level difference, `sk` = `[[skill, icon]]`, `e` = `{monster: {my: [[place in sk, arrow, without DEF, with DEF]], w, nt, d: [things that aren't on the list]}}`, `hv` = her cards.

### What the engine must have ready
- A map is a picture of the moment it was opened. Every opening gets fresh data; an open one never changes.
- **Every town and every place has its position (`x`, `y`) and its neighbors (`l`, `r`)**, also those the hero hasn't found yet, so that a new one appears by itself. Only the known ones are sent.
- **The ground of the world map (`sea`, `g`) is drawn once for each country.** The one in the example is only a rough sketch.

### Still open
- The world map is one picture, good for about ten to fifteen towns. Before a second country opens it needs one map for each country and a button to switch between them. Decided 2027-01-01: one page each for the kingdom, every other country, the islands across the sea, Lasagna, and other dimensions (no distance there, gates as lines). A page appears when the hero knows something on it. Not built yet.

### What waits (`mk`)
`[town id or number of a place, text, day or text, "icon:color"]`.

### What it sends
- `I go to Payon Forest 3.`
- `I hunt until evening: Boa, Payon Forest 3, with Friend, the best way from the map (Fire Arrow, Double Strafe).`
- `I pay 1,200z for the Kafra trip to Prontera. Then I hunt there: ...`
- `I hunt until evening: only in Payon Forest 3 (Wormtail, Boa), with Friend. You choose the best tactic.` (`everything in` when all are ticked)
- `I travel to Izlude on foot, through Prontera (3.5 days).`

### Example
```js icons.js atlas.js
AT({day:72,tm:"14:10",hl:5.5,at:"payon",save:"payon",lv:35,gm:2850,hu:"until evening",need:[97300,61000],
w:[[],[["Friend","Swordman",33]],[["Friend","Swordman",33],["Alda","Acolyte",36]]],
m:[["Willow",8,"earth",{k:140,f:[3,3]}],["Poring",1,"water",{k:61,f:[4,5]}],["Wormtail",17,"earth",{k:820,f:[4,4]}],["Spore",18,"water",{k:312,f:[3,4]}],["Boa",18,"earth",{k:1274,f:[4,4]}],["Bigfoot",29,"earth",{k:95,f:[3,4]}],["Zombie",17,"undead",{k:40,f:[2,3]}],["Familiar",24,"shadow",{k:22,f:[2,5]}],["Poporing",30,"poison",{k:3,f:[1,4]}],["Archer Skeleton",50,"undead",{k:12,f:[2,5]}],["Soldier Skeleton",34,"undead",{k:0,f:[0,5]}],["Horn",32,"earth",{k:410,f:[4,4]}],["Elder Willow",34,"fire",{k:233,f:[2,3]}],["Argos",47,"poison",{k:0,f:[0,3]}],["Wolf",45,"earth",{k:9,f:[1,4]}],["Eddga",65,"fire",{b:2}],["Hornet",11,"wind",{k:30,f:[2,4]}],["Creamy",16,"wind",{k:77,f:[3,4]}],["Smokie",29,"earth",{k:55,f:[3,4]}]],
t:[{id:"payon",n:"Payon",x:66,y:66,seen:1,s:"forest town of the Archers",c:[50,47],w:[["The bow maker","friendly"],["Old Tom","fisherman"]]},
{id:"prontera",n:"Prontera",x:45,y:40,seen:1,i:"building-castle:purple",s:"the capital",go:[["walk",3,0,[],"","day 75, 18:00"],["wing",2,0,[],"about 60 wings each","day 74, 18:00"],["kafra",0,1200],["portal",0,900,[],"a Priest near the Kafra"]],w:[["The smith","has my sword"]]},
{id:"izlude",n:"Izlude",x:53,y:48,seen:1,i:"sword:blue",s:"harbor of the Swordmen",go:[["walk",3.5,0,["prontera"]],["kafra",0,1250]]},
{id:"alberta",n:"Alberta",x:82,y:82,seen:1,i:"anchor:blue",s:"harbor of the merchants",go:[["walk",2],["cart",1,400,[],"leaves at 7:00","day 73, 19:00"],["kafra",0,1000]]},
{id:"geffen",n:"Geffen",x:20,y:38,s:"town of the Mages",go:[["walk",6,0,["prontera"]],["kafra",0,3100]]},
{id:"morroc",n:"Morroc",x:27,y:72,s:"desert town",go:[["walk",8,0,["prontera"]]]},
{id:"aldebaran",n:"Aldebaran",x:38,y:10,s:"town of canals"},{id:"byalan",n:"Byalan",x:88,y:42,i:"ripple:blue",s:"an island with a cave under the sea",go:[["ship",4,150,["prontera","izlude"]]]}],
r:[["payon","prontera"],["prontera","izlude"],["payon","alberta"],["prontera","geffen"],["prontera","morroc"],["prontera","aldebaran"],["izlude","byalan","ship"],["izlude","alberta","ship"]],
sea:[[[72,0],[100,0],[100,100],[88,100],[90,84],[80,70],[78,56],[64,50],[62,36],[74,20]]],
g:[["wood",66,70,13,15],["desert",27,76,18,18],["mountain",36,24,22,10],["field",44,46,15,12],["field",19,42,12,12]],
p:[{n:"Payon Forest 1",t:"payon",k:"wood",x:26,y:30,h:0.4,v:[["tele",0.2,"SP 30"],["wing",0.2,"8 wings"]],s:"west of the guild",q:[[0,0,[[0,820,510,610,40,188,96],[0,980,600,700,45,230,99],[0,760,460,480,30,262,100]],{a:"Arrow",t:"one shot each"}],[12,1,[[1,6900,4150,1980,520,118,58],[0,8700,5200,2100,540,171,80],[0,7600,4500,1700,410,214,94]],{a:"Crystal Arrow",ah:5,t:"Double Strafe"}]]},
{n:"Payon Forest 2",t:"payon",k:"wood",x:22,y:74,h:0.6,v:[["tele",0.3,"SP 40"],["wing",0.3,"10 wings"]],q:[[1,0,[[0,310,190,420,15,190,99],[0,350,210,450,15,232,99],[0,280,170,300,10,265,100]],{a:"Arrow"}],[16,1,0]]},
{n:"Payon Forest 3",t:"payon",k:"wood",x:48,y:82,h:0.7,v:[["tele",0.35,"SP 50"],["wing",0.35,"12 wings"]],s:"past the creek",q:[[2,0,[[0,4300,2580,3900,620,181,90],[0,5200,3100,4500,700,226,95],[0,4100,2500,3200,500,258,99]],{a:"Fire Arrow",ah:30,t:"Arrow Shower on groups of 3",e:"35 Wormtails for 370z, 12 done"}],[3,0,[[0,4150,2450,2750,210,176,88],[0,4950,2950,3200,240,221,94],[0,3900,2350,2300,170,252,99]],{a:"Wind Arrow",ah:3,t:"Arrow Shower on groups of 3"}],[4,0,[[0,4500,2650,3650,980,178,86],[0,5350,3200,4150,1100,224,93],[0,4200,2550,3000,800,255,99]],{a:"Fire Arrow",ah:30,t:"Double Strafe"}],[5,2,0]]},
{n:"The hills",t:"payon",k:"mountain",x:80,y:72,h:2,v:[["tele",1.1,"SP 150"],["wing",1.1,"35 wings"]],l:[2],q:[[5,0,[[1,6100,3700,4700,460,128,61],[0,7800,4650,5400,510,186,82],[0,6900,4100,4300,400,221,95]],{a:"Fire Arrow",ah:22,t:"Double Strafe, walking back",n:["It hits hard, but it is slow."]}],[11,1,[[1,5700,3400,2400,1050,96,64],[1,7100,4300,2900,1250,149,74],[0,6400,3900,2400,980,198,92]],{a:"Fire Arrow",ah:24,t:"Double Strafe"}]]},
{n:"Payon Cave F1",t:"payon",k:"cave",x:80,y:42,h:0.5,v:[["tele",0.25,"SP 30"],["wing",0.25,"9 wings"]],s:"behind the guild",q:[[6,0,[[0,4200,2500,3700,160,171,84],[0,5000,3000,4300,180,220,92],[0,4000,2400,3300,140,256,99]],{a:"Fire Arrow",ah:28,t:"Arrow Shower on groups of 4"}],[7,1,[[1,4900,2900,1700,90,124,67],[0,5900,3500,1900,100,168,85],[0,5200,3100,1600,80,205,97]],{a:"Silver Arrow",ah:2,t:"Double Strafe"}],[8,1,[[1,5600,3350,1650,300,112,63],[0,7000,4200,1900,340,160,83],[0,6200,3700,1700,280,199,96]],{a:"Fire Arrow",ah:26,t:"Double Strafe"}]]},
{n:"Payon Cave F2",t:"payon",k:"cave",x:83,y:16,h:1.2,v:[["tele",0.6,"SP 70"],["wing",0.6,"20 wings"]],l:[4],q:[[9,0,[[3,7900,4700,1100,1900,61,12],[2,11800,7000,1500,2700,104,31],[1,12900,7700,1500,2900,151,62]],{a:"Silver Arrow",ah:2,t:"Double Strafe, one by one",n:["It shoots from as far as you do."]}],[10,1,0]]},
{n:"The wood road",t:"payon",k:"wood",x:50,y:14,h:5,v:[["tele",3.3,"SP 380 + rests"],["wing",2.9,"85 wings"]],l:[0],s:"half a day to the north",q:[[11,0,[[1,7300,4400,3100,1300,123,66],[1,9000,5400,3600,1500,178,76],[0,8000,4800,3000,1200,224,93]],{a:"Fire Arrow",ah:24,t:"Double Strafe"}],[14,1,[[2,8800,5300,2900,800,88,33],[1,12100,7200,3700,1000,141,57],[0,11200,6700,3100,850,189,84]],{a:"Fire Arrow",ah:20,t:"Double Strafe, never more than 2 at once"}],[13,1,0]]},
{n:"The old shrine",t:"payon",k:"danger",x:14,y:52,h:3,l:[0],no:"a landslide, open again on day 80",q:[[15,2,0]]},
{n:"Archer guild",t:"payon",k:"guild"},{n:"Kafra desk",t:"payon",k:"place",s:"storage, trips, letters"},{n:"Evening market",t:"payon",k:"shop",s:"from 17:00"},{n:"The inn",t:"payon",k:"inn",s:"200z a night"},
{n:"Prontera Field 8",t:"prontera",k:"field",h:1,v:[["tele",0.5,"SP 80"],["wing",0.5,"18 wings"]],q:[[17,0,[[0,3600,2150,2300,1400,168,92],[0,4200,2500,2600,1500,214,96],[0,3300,2000,2000,1100,248,99]],{a:"Stone Arrow",ah:12,t:"Double Strafe"}]]},
{n:"Mt. Mjolnir 1",t:"prontera",k:"mountain",h:6,v:[["tele",4,"SP 450 + rests"],["wing",3.5,"100 wings"]],q:[[18,0,[[1,6300,3800,5200,700,131,63],[0,7900,4700,5900,800,184,84],[0,7000,4200,4800,650,222,96]],{a:"Fire Arrow",ah:22,t:"Double Strafe"}]]},
{n:"Harbor meadow",t:"alberta",k:"field",h:0.5,v:[["tele",0.25,"SP 30"],["wing",0.25,"9 wings"]],q:[[3,0,[[0,4000,2400,2900,220,174,90],[0,4800,2900,3300,250,219,95],[0,3800,2300,2400,180,250,99]],{a:"Wind Arrow",ah:3,t:"Arrow Shower on groups of 3"}]]}],
mk:[["payon","The bow maker has my order ready",72,"bow:brown"],["prontera","The smith has my sword",75,"sword:gray"],[2,"A hole in the ground behind the creek, not looked into yet","","help-circle:teal"]]});
```

---

## beasts.js: the bestiary

What she has seen is sure. What she only remembers of the original game is yellow with "?".

### D
| Field | What it is |
|---|---|
| `h`, `lv` | title, her base level (for "My level", 7 levels up and down) |
| `need` | `[base EXP, job EXP]` of her whole present level, for the small % |
| `me` | `[her speed in cells a second, her reach in cells]` as they are now, shown as "you 6.7" |
| `m` | the monsters |
| `bs` | page Basics: `[[title, [lines], "icon:color"]]` |
| `tab`, `f`, `q`, `open` | start: `mon pla bas`; filter `met part near boss mem all`; a search; the name that is open |

### A monster
| Field | What it is |
|---|---|
| `n`, `b` | name; 1 mini-boss, 2 MVP |
| `s` | 0 or missing = only remembered, 1 = met, 2 = beaten |
| `k` | her kills |
| `lv el rc sz` | level, element with its level (`"earth 1"`), race, size |
| `hp` | HP |
| `xp`, `jx` | EXP and Job EXP of one kill: a number, or `[the game's number, what she gets at her level now]`. The % is counted from what she gets |
| `at` | its ATK, `[52, 61]` is shown as 52-61 |
| `df`, `md` | `[hard, soft]` DEF and MDEF. The window shows what they take off her damage: a percent, then a fixed number from each hit. Percent: `1 - (4000 + DEF) / (4000 + 10 x DEF)`, for MDEF with 1000 |
| `r`, `sp` | reach in cells, speed in cells a second (0 = stands still) |
| `vs` | `[[element, percent], ...]` = how much damage of each element arrives |
| `my` | her damage on it, see below |
| `d` | drops: `[thing, chance in %, state]`. State 1 found, 0 not yet, 2 = found, but not on the game's list (never counted or announced). Thing = a text, a number of `goods.js`, or 0 = one she doesn't remember. Chance 0 = not known |
| `cd` | card: `[name, effect, chance, 1 found, kills after which it comes for sure]` |
| `pl` | places: `[name, 0 many / 1 not many / 2 rare, 1 = seen there]` |
| `sk` | what it does: `[name, text]` |
| `hc` | cards that help: `[name, effect, 1 = sure]` |
| `pet` | `[thing that tames it, 1 = sure]` |
| `w`, `nt` | what she saw here; her own note |
| `g` | **what she only remembers**: any of `lv el rc sz hp xp jx at df md r sp vs my sk`, in the same form. It is used when the field itself is missing |

### When a fact becomes sure (the engine decides)
1. First meeting (`s:1`): level and element, and what one can see.
2. First kill (`s:2`): HP, EXP, Job EXP.
3. A drop's chance: once that drop was found. Before it only the name, as remembered.
4. What the party finds in her sight counts too. The card is counted apart from the drops.

The bag shows "4 of 5" until all drops on the game's list are found, then a green check.

### Her damage (`my`)
`[skill, arrow or 0, damage without DEF, damage with DEF, "icon:color"]`, all hits of one use together. The icon is only needed without an arrow. The window sorts by damage: the three strongest stand open, the rest folds (up to four all stay open). Equal numbers = "ignores DEF".

Rules for the engine:
- **Every attack skill she has learned gets a row**, the normal shot, traps, falcon and magic too. A new skill is only a new row. Buffs and passive skills get none, they are in the numbers already.
- **For each skill the arrow from her bag that does the most damage on this monster**, with the bow she wears now. Arrows in the storage don't count, a bow in the bag doesn't either.
- **The final damage decides, never the element alone**: arrow ATK, element, size, race, cards, sets, and pairs of bow and arrow.
- To test: an arrow with 125% by its element against an arrow that belongs to the worn bow and gives 50% more ranged damage (Elven Bow with Elven Arrow). The second one must win when nothing else speaks against it. With other bonuses of the same kind the pair is worth less, so always count the whole hit. `goods.js` has no Elven Arrow and no text of this pair at the moment: check that the engine knows both.

### What it sends
`[Bestiary: tell me more about Boa]`, `[Bestiary note on Boa: ...]`

### Example
```js icons.js beasts.js
BE({lv:35,need:[97300,61000],me:[6.7,15],open:"Boa",m:[
{n:"Boa",s:2,k:1274,lv:18,el:"earth 1",rc:"brute",sz:"medium",hp:351,xp:[118,100],jx:[70,60],at:[52,61],df:[18,9],md:[5,4],my:[["Double Strafe","Fire Arrow",591,550],["Normal shot","Fire Arrow",236,218],["Arrow Shower","Fire Arrow",472,444],["Charge Arrow","Fire Arrow",354,331],["Falcon",0,310,310,"feather:blue"],["Land Mine",0,205,205,"target:red"]],r:1,sp:5,vs:[["fire",150],["neutral",100],["wind",90],["water",100],["earth",25]],d:[["Snake Scale",45,1],["Strawberry",8,1],["Red Herb",15,1],["Katana [4] (weapon)",0.1,1]],cd:["Boa Card","weapon: 5% chance to poison, ATK +5",0.04,0,5000],pl:[["Payon Forest 3",0,1],["Labyrinth Forest",1]],sk:[["Poison","5% of its bites, 10 seconds"]],hc:[["Goblin Card","20% more damage to brute",1],["Kaho Card","20% more damage to earth"]],w:"Sleeps under the roots. Comes at you only when you hit it.",nt:"Good for an hour before dinner."},
{n:"Wormtail",s:2,k:820,lv:17,el:"earth 1",rc:"plant",sz:"medium",hp:319,xp:112,jx:67,vs:[["fire",150],["earth",25]],d:[["Pointed Scale",55,1],["Green Lace",3,1],["Yellow Herb",7,1],["Pike [4] (weapon)",0.1,1]],cd:["Wormtail Card","accessory: DEX +2",0.04,1],pl:[["Payon Forest 3",0,1]],w:"Peaceful."},
{n:"Spore",s:2,k:312,lv:18,el:"water 1",rc:"plant",sz:"medium",hp:351,xp:118,jx:70,vs:[["wind",150],["water",25]],d:[["Mushroom Spore",50,1],["Red Herb",8,1],["Strawberry",3,1],["Hat (headgear)",0.4,0]],cd:["Spore Card","accessory: VIT +2",0.04,0,5000],pl:[["Payon Forest 3",0,1],["Prontera Culvert 2"]],pet:["Dew Laden Moss"]},
{n:"Willow",s:2,k:140,lv:8,el:"earth 1",rc:"plant",sz:"medium",hp:103,xp:58,jx:35,d:[["Tree Root",90,1],["Barren Trunk",3,1],["Solid Trunk",1,1]],cd:["Willow Card","headgear: max SP +80",0.04,0,5000],pl:[["Payon Forest 1",0,1]]},
{n:"Poring",s:2,k:61,lv:1,el:"water 1",rc:"plant",sz:"medium",hp:55,xp:27,jx:20,d:[["Jellopy",70,1],["Sticky Mucus",4,1],["Apple",10,1],["Empty Bottle",15,1],["Knife [4] (weapon)",1,0]],cd:["Poring Card","armor: LUK +2, perfect dodge +1",0.04,0,5000],pl:[["Payon Forest 2",0,1],["Prontera fields"]],pet:["Unripe Apple"]},
{n:"Bigfoot",s:2,k:95,lv:29,el:"earth 1",rc:"brute",sz:"large",hp:809,xp:184,jx:110,d:[["Bear's Footskin",45,1],["Animal Skin",25,1],["Potato",4,1],["Poo Poo Hat",0.1,0]],cd:["Bigfoot Card","shield: 30% less damage from insect",0.04,0,5000],pl:[["The hills",0,1],["Payon Forest 3",2,1]]},
{n:"Zombie",s:2,k:40,lv:17,el:"undead 1",rc:"undead",sz:"medium",hp:319,xp:112,jx:67,d:[["Decayed Nail",45,1],["Sticky Mucus",5,1],["Opal",0.3,0]],cd:["Zombie Card","shoes: HP recovery +20%",0.04,0,5000],pl:[["Payon Cave F1",0,1]]},
{n:"Familiar",s:2,k:22,lv:24,el:"shadow 1",rc:"brute",sz:"small",hp:577,xp:154,jx:92,d:[["Tooth of Bat",27,1],["Red Herb",3.5,1],["Grape",1,0],["Falchion [4] (weapon)",0.1,0],["Ribbon (headgear)",0.1,0]],cd:["Familiar Card","weapon: 5% chance to blind, ATK +5",0.04,0,5000],pl:[["Payon Cave F1",1,1]]},
{n:"Poporing",s:2,k:3,lv:30,el:"poison 1",rc:"plant",sz:"medium",hp:860,xp:190,jx:114,d:[["Sticky Mucus",30,1],["Green Herb",0,0],["Garlet",0,0],["Main Gauche [4] (weapon)",0,0]],cd:["Poporing Card","accessory: gives Detoxify Lv 1",0,0,5000],pl:[["Payon Cave F1",1,1]]},
{n:"Archer Skeleton",s:2,k:12,lv:50,el:"undead 1",rc:"undead",sz:"medium",hp:2220,xp:310,jx:186,at:[140,168],df:[50,25],my:[["Double Strafe","Silver Arrow",640,526],["Normal shot","Silver Arrow",256,205]],r:10,sp:3.3,vs:[["fire",125],["holy",150],["poison",50],["shadow",0]],d:[["Skel-Bone",15,1],["Red Herb",9,1],["Rough Oridecon",0,0],["Great Bow (weapon)",0,0],[0,0,0]],cd:["Archer Skeleton Card","weapon: 10% more damage from afar",0,0,5000],pl:[["Payon Cave F2",0,1]],w:"Shoots from as far as you do."},
{n:"Horn",s:2,k:410,lv:32,el:"earth 1",rc:"insect",sz:"medium",hp:1451,xp:202,jx:121,d:[["Shell",55,1],["Horn",48,1],["Green Live",0.4,1],["Guisarme [4] (weapon)",0.1,1],["Silver Button",2,2]],cd:["Horn Card","shield: 35% less damage from afar",0.04,1],pl:[["The wood road",0,1],["The hills",1,1]]},
{n:"Elder Willow",s:2,k:233,lv:34,el:"fire 2",rc:"plant",sz:"medium",hp:1081,xp:214,jx:128,d:[["Resin",45,1],["Dead Branch",0.5,0],["Level 3 Fire Bolt",1,1]],cd:["Elder Willow Card","headgear: INT +2",0.04,0,5000],pl:[["Payon Forest 1",1,1]]},
{n:"Wolf",s:2,k:9,lv:45,el:"earth 1",rc:"brute",sz:"medium",hp:1890,xp:266,jx:160,at:[95,120],d:[["Wolf Claw",40,1],["Animal Skin",0,0],["Monster's Feed",0,0],["Mantle (armor)",0,0]],cd:["Wolf Card","weapon: ATK +15, crit +1",0,0,5000],pl:[["The wood road",1,1]],w:"Hunts in packs. The others come when one howls.",nt:"Not alone again."},
{n:"Argos",s:1,lv:47,el:"poison 1",g:{rc:"insect",sz:"large",hp:2000},d:[["Cobweb",0,0],["Scell",0,0],["Green Herb",0,0]],cd:["Argos Card","shield: 20% resist stone, DEF +1",0,0],pl:[["The wood road",1,1]],w:"As big as a horse. I only saw it from far away."},
{n:"Soldier Skeleton",s:1,lv:34,el:"undead 1",g:{rc:"undead",sz:"medium"},d:[["Skel-Bone",0,0],["Red Herb",0,0],["Rough Oridecon",0,0],["Stiletto (weapon)",0,0],["Dagger (weapon)",0,0]],cd:["Soldier Skeleton Card","weapon: crit +9",0,0],pl:[["Payon Cave F2",1,1]]},
{n:"Munak",g:{lv:58,el:"undead 1",rc:"undead",sz:"medium",sk:[["Bites and throws stones"]]},d:[["Daenggie",0,0],["Amulet",0,0],["Shoes",0,0]],cd:["Munak Card","shield: 15% resist stone, 5% less from earth",0,0],pl:[["Payon Cave F3"],["Payon Cave F4"]],pet:["No Recipient"]},
{n:"Nine Tail",g:{lv:72,el:"fire 3",rc:"brute",sz:"medium"},d:[["Nine Tails",0,0],["Panacea",0,0],["Royal Jelly",0,0]],cd:["Nine Tail Card","cloak: AGI +2; at +9 also Flee +20",0,0],pl:[["Payon Cave F5"]],pet:["Sap Liquid"]},
{n:"Smokie",b:0,g:{lv:29,el:"earth 1",rc:"brute",sz:"small"},d:[["Animal Skin",0,0],["Raccoon Leaf",0,0],["Kitty Band",0,0]],cd:["Smokie Card","accessory: gives Hiding Lv 1",0,0],pl:[["Mt. Mjolnir"]],pet:["Sweet Potato"]},
{n:"Eddga",b:2,g:{lv:65,el:"fire 1",rc:"brute",sz:"large",sk:[["Fire all round it"],["Calls Bigfoot for help"]]},d:[["Honey",0,0],["Tiger's Footskin",0,0],["Pipe",0,0]],cd:["Eddga Card","shoes: hits don't stop your steps, max HP -25%",0,0],pl:[["Payon forest",2]]}],
bs:[["Elements",["Water beats fire, fire beats earth, earth beats wind, wind beats water.","Holy and shadow beat each other. Undead fears fire and holy."],"flame:coral"],["Size",["A bow does full damage to small and medium, less to large."],"ruler-2:gray"]]});
```
Things as numbers (needs `goods.js`; name, picture and effect come from there):
```js icons.js goods.js beasts.js
BE({lv:35,open:"Spore",m:[{n:"Spore",s:2,k:312,lv:18,el:"water 1",rc:"plant",sz:"medium",hp:351,d:[[921,50,1],[507,8,1],[578,3,0]]}]});
```

## Checking
`check.py` reads only `README.md`. To draw these examples with it, give it a copy of this file in its place and add `at be` to its list of ids.
