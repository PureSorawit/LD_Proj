# ld/: widgets of Last Departure

For the GM of another campaign: what each file does, what data it wants, and which parts are worth copying. **Copy a file into your own folder before you change it.** The examples below are complete and tested; change the names and numbers.

## How a widget works
One file = one function on `window`. The chat sends a small HTML block: an empty `div`, the script, and a data object. The engine draws everything.

```html
<h2 class="sr-only">Journal</h2><div id="jn"></div>
<script src="https://cdn.jsdelivr.net/gh/PureSorawit/LD_Proj@HASH/ld/journal.js"></script>
<script>const D={/* data */};(function r(n){if(window.JN)JN(D);else if(n<100)setTimeout(()=>r(n+1),50);else document.getElementById('jn').textContent='Widget did not load'})(0)</script>
```

The little loop waits until the file has loaded. Files with a list (`bp.js`, `items.js`, `maps.js`) need that script too, and the loop must also check `window.LDBP`, `window.LDITEMS` or `window.LDMAP`.

## The files
| File | Call · div id | What it is | Worth taking |
|---|---|---|---|
| `card.js` | `CC(title, plans)` · `cc` | choice card: suggested plans with Go and Edit, plus a box for an own action | use as it is |
| `journal.js` | `JN(D)` · `jn` | open decisions, running jobs, places, promises | fits any story; icons come from words in the title |
| `resources.js` + `items.js` | `RS(D)` · `rs` | stock with "lasts N days", and an item list with search | the item list idea |
| `map.js` + `maps.js` | `MP(D)` · `mp` | region map with zoom, filters, explored land, distances | places are written as "km + direction from another place" |
| `battle.js` | `BT(D)` · `bt` | big fights: enemies, own guns checked against the chosen enemy, previews | the check and the previews |
| `modules.js` + `bp.js` | `MD(D)` · `md` | installed modules and their milestone effects | search + filters + pages for any long list |
| `build.js` + `bp.js` | `BM(D)` · `app` | build and upgrade menu with an order, live costs, Confirm | big and made for a train; take ideas, not the file |
| `trade.js` | `TR(D)` · `tr` | buy and sell with live Gold and cargo, haggling | fits any shop |
| `jobs.js` | `JB(D)` · `jb` | share the crew out over jobs | fits any group with workers |
| `traits.js` | `TT(D)` · `tt` | pick one of several cards | fits any "choose one" reward |
| `panels.js` | `PN(type, D)` · `pn` | simple read-only panels: `tbl` (any table), `status`, `layout`, `res` (old) | `tbl` |

`bp.js`, `items.js` and `maps.js` are only this campaign's data. Their row formats are explained in the comment at the top of each file.

## Tested examples

**Choice card**
```js card.js
CC('What next?',[['I scout the ruin with two people.','Safe: costs an hour.'],['I walk in the front door.','Fast: they see me coming.'],['I wait for night and climb the wall.','Clever: a fall would hurt.']]);
```
**Journal.** Row: `[title, day, one line, group]`. Day `0` = no date, `-1` = set aside. Lists: `w` waiting, `r` running, `p` places, `o` promises; more with `x`.
```js journal.js
JN({h:'Journal · Day 12',day:12,w:[['Name the inn',0,'The sign painter is waiting.']],r:[['Sword at the smith',13,'Ready in the evening.']],p:[['Old mill',0,'Lights at night.','Green Valley']],o:[['The miller',0,'Find his daughter.']],x:[['q','Quests','target:red']],q:[['Wolves on the road',15,'The village pays 40 G.']]});
```
**Resources.** Supply row: `[name, icon:color, have, max, made a day, used a day, unit, note]`. Item row: `[name, group, count, what for, useful 1/0, grade, icon:color]`.
```js items.js resources.js
RS({h:'Bags',gm:120,cg:[40,100],R:[12,4,30,8],sup:[['Food','apple:green',20,0,0,4,'kg','']],it:[['Moon key','k',1,'Opens the moon door.',1,'r','key:blue']]});
```
**Map.** Place row: `[id, name, kind, from id, km, direction, status, note, guess]`. A new region needs `n` name, `l` levels, `s` text, `w` walls, `p` places.
```js maps.js map.js
MP({h:'Day 12',sp:5,now:{r:'gv',at:'inn'},R:{gv:{n:'Green Valley',l:'1–5',s:'Farms and woods.',w:[],p:[['inn','The Inn','town','',0,'N',4,'Home.'],['mill','Old Mill','site','inn',3,'NE',1,'Lights at night.'],['wolf','Wolf Den','danger','mill',2,'E',5,'Stay away after dark.']]}}});
```
**Battle.** Enemy: `n` name, `lv`, `d` distance, `def`, `atk`, `w` weakness, `r` resistance. Gun: `[name, type, attack, [min,max], note]`. Types: `k` kinetic, `f` fire, `e` energy, `c` corrosive, `r` resonant.
```js battle.js
BT({h:'Bridge troll · Round 1',hull:[90,100],def:6,en:[{n:'Troll',lv:8,d:20,def:7,atk:8,w:'f',r:'k'}],g:[['Longbow','k',7,[5,120],''],['Fire pot','f',6,[0,25],'']],rd:[['Battle cry','all +1 attack for one round','bolt:amber',1]],risk:[]});
```
**Trade.** Buy: `[item, price, stock, you own, cargo each]`. Sell: `[item, they pay, you own, cargo each, limit]`.
```js trade.js
TR({shop:'Village store',acc:'Gold',cur:'G',need:'rope',gm:120,tg:200,cg:[40,100],buy:[['Lamp oil',3,10,2,1]],sell:[['Wolf hide',8,3,2,2]]});
```
**Jobs.**
```js jobs.js
JB({pop:12,ex:1,w:7,g:2,s:2,tools:7,mine:[10,1,1],gd:[[2,'one watch']],st:[['cooking',1],['care',1]]});
```
**Pick a card.** `[name, grade, path, effect]`. Grades: `c m u r e l y d` (Crude to Divine).
```js traits.js
TT({h:'Choose a blessing',hold:false,c:[['Warm Hands','m','Life','Cold hurts less.'],['Long Stride','u','Space','Walk 20% faster.']]});
```
**Any table.** Cells may use `{i:icon:color}`.
```js panels.js
PN('tbl',{h:'Party',s:[['Members',['Name','Role','State'],[['Mara','{i:sword:red} Fighter','fine'],['Tobi','{i:book:blue} Mage','tired']]]],n:'Two days of food left.'});
```

## What to change in a copy
- Texts of this campaign are written into the code: "Alice" (the train's AI) in the button messages of `journal.js`, `resources.js` and `map.js`, and words such as "Celestia", "hull", "train", "module". Search for them after copying.
- Materials, grades, damage types, trait paths and supply names can come from data: `cfg:{mat:[['fe','Silver','#9aa'],…]}`. No code needed.
- In `journal.js` the list `AU` maps title words to icons. Put your own words there.
- `resources.js` and `map.js` also show what is in `items.js` and `maps.js`: make your own lists, with your own `window` names.

## Good parts to copy
- **Fixed facts in a hosted list, changes in the data.** The list has its own hash. The chat sends only what is new, so widgets appear much faster.
- **A row with a known name or id changes only the fields it holds.** Small updates stay small.
- **Unknown things still show** (unknown icon, group, terrain), and a red "Left out" line names rows with a typing mistake.
- **`HOLD`** in `trade.js`, `build.js`, `jobs.js`: hold − or + to repeat. It listens on the whole widget, because the button is redrawn while you hold it.
- **Previews** in `battle.js`: a skill is one data row such as `{def:3,range:10}`, so new skills need no code.
- **10 rows a page** instead of a scroll box: scroll boxes don't work well on phones.
- **`E()`** makes text safe before it goes into HTML. Use it for every name and note.

## What we learned the hard way
- One wrong bracket in the data = an empty widget with no error. Check the data first.
- The chat has its own button style: size, border and padding need `!important`, and it may remove a button's background.
- Keep the first 32 px free on the right (`padding-right:48px`): the chat puts its "…" menu there.
- Use the chat's colors (`var(--text-primary)`, `var(--border-strong)` …) so dark mode works.
- Icons are Tabler icons (`<i class="ti ti-key">`), no emoji. A wrong name shows an empty gap.
- On the map, Shift + mouse wheel zooms. Ctrl zooms the whole app and Alt opens its menu.
- Test at 390 px (phone) and 680 px wide.
- A button's message must be a complete, clear order (`sendPrompt('Trade with Village store: buy 3 lamp oil for 9 G.')`), because the chat sees only that text.
