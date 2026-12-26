#!/usr/bin/env python3
"""Self test for save.py: a good save must pass, and every mistake put in on purpose must be named. python3 save_test.py"""
import copy, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import save
W = {'Red Potion': 7, 'Fly Wing': 1}
P = {"hero": {"n": "Hero", "job": "Archer", "lv": 15, "jlv": 12, "exp": 14019, "jexp": 7618, "st": [1, 12, 1, 1, 24, 10], "bon": {"DEX": 10, "INT": 1}, "hpf": .5, "spf": 2, "bow": 1, "watk": 45, "hdef": 48, "ar": [["Fire Arrow", 1400, "fire"], ["Arrow", 3000, ""]]},
     "party": [{"n": "Healer", "job": "Acolyte", "lv": 13, "jlv": 10, "exp": 50, "jexp": 60, "st": [1, 1, 1, 30, 2, 1], "hpf": .4, "spf": 5, "hdef": 75}]}
T = '''- **Archer**. Base Lv 15 (EXP 14,019 / 45,000). Job Lv 12 (EXP 7,618 / 21,600).
- HP 100 / 171 (none). SP 40 / 40.
- Stats: STR 1 + 0 = 1, AGI 12 + 0 = 12, VIT 1 + 0 = 1, INT 1 + 1 = 2, DEX 24 + 10 = 34, LUK 10 + 0 = 10. **Unspent: 1 stat points, 2 skill points.** Costs now: AGI 3.
- ATK 85. MATK 15. DEF 48 + 9. MDEF 0 + 11. Hit 227. Flee 131. Crit 4.0%. One attack.
- **Zeny: 1,250z.** Carry: about 700 / 2,230.
- Zeny book: 1,000 -200 (warp, day 3) +450 (loot) = 1,250z.
- Archer: Owl's Eye Lv 6 (DEX +6), **Double Strafe Lv 3** (SP 12), Charge Arrow Lv 1 (free). 11 skill points so far (11 from job levels, 0 for deeds).
- Life skills: Enlarge Weight Limit Lv 1: carry +200.
- Weapon: Long Bow (ATK 40 + 5 = 45, weight 80). Armor: Coat (DEF 25). Cloak: Shell Cloak (DEF 20 +1 per 5 base levels = 23, MDEF 2).
- Arrows: Fire 1,400, Arrow 3,000. ATK: plain 0.
- Bag: Red Potion 5 (good), Fly Wing 20, Lamp 1 (weight 30). No loot.
- 500 reached: Orc Lady 1,204 (card dropped), Boa 620.
- **Healer Ann**, Acolyte. **Base Lv 13** (EXP 50 / 33,800), Job Lv 10 (EXP 60 / 15,000). STR 1, AGI 1, VIT 1, INT 30, DEX 2, LUK 1, unspent 0. Max HP 137.'''
def fix(t, p):  # the two amounts of free points and the numbers the formulas give, so that the good save is really good
    h, a = p['hero'], p['party'][0]; x = save.rpg.derive(h); y = save.rpg.derive(a)
    t = t.replace('1 stat points', f"{save.gained(15) - save.paid(h['st'])} stat points").replace('unspent 0', f"unspent {save.gained(13) - save.paid(a['st'])}")
    return t.replace('/ 171', f"/ {x['mhp']}").replace('SP 40 / 40', f"SP 40 / {x['msp']}").replace('Max HP 137', f"Max HP {y['mhp']}").replace('ATK 85', f"ATK {x['atk']}").replace('MATK 15', f"MATK {x['matk']}").replace('DEF 48 + 9.', f"DEF {x['hd']} + {x['sd']}.").replace('MDEF 0 + 11', f"MDEF {x['hm']} + {x['sm']}").replace('Hit 227', f"Hit {x['hit']}").replace('Flee 131', f"Flee {x['flee']}")
def run(t, p=P, last=None): return save.check(t, copy.deepcopy(p), last, W)
G = fix(T, P); bad, miss, note, n, now = run(G)
assert not bad and not miss, (bad, miss)
assert now['bag'] == {'Red Potion': 5, 'Fly Wing': 20, 'Lamp': 1} and now['kills'] == {'Orc Lady': 1204, 'Boa': 620}, now
hero = lambda **k: {**P, 'hero': {**P['hero'], **k}}
free = G.split('Unspent: ')[1].split(' ')[0]
MIST = [('unspent', f'Unspent: {free} stat', 'Unspent: 99 stat'), ('sum', '24 + 10 = 34', '24 + 10 = 35'), ('own points', 'AGI 12 + 0 = 12', 'AGI 13 + 0 = 13'), ('grows', '= 23', '= 22'), ('gear added up', '(DEF 25)', '(DEF 30)'), ('EXP needed', '45,000', '44,000'),
        ('book, the sum', '-200 (', '-300 ('), ('end of the book', 'Zeny: 1,250z', 'Zeny: 1,350z'), ('arrows, Fire', 'Fire 1,400', 'Fire 1,300'), ('carried', '/ 2,230', '/ 2,030'), ('weapon ATK', '40 + 5 = 45', '40 + 5 = 46'), ('job levels', '11 skill points so far (11 from', '12 skill points so far (12 from'),
        ('spent and left', 'Strafe Lv 3', 'Strafe Lv 5'), ('Healer, unspent', 'LUK 1, unspent ', 'LUK 1, unspent 9'), ('Healer, INT', 'INT 30', 'INT 31'), ('more than the maximum', 'HP 100 /', 'HP 900 /'), ('weight', 'Red Potion 5 ', 'Red Potion 500 '), ('Crit', 'Crit 4.0', 'Crit 5.0'), ('Base EXP', '14,019', '14,020')]
for what, a, b in MIST:
    assert G.count(a) >= 1, a; bad = run(G.replace(a, b, 1))[0]; assert any(what in x for x in bad), (what, bad)
assert any('Arrow' in x for x in run(G, hero(ar=[["Fire Arrow", 1400, "fire"]]))[0])
for k in ('Stats:', 'Zeny book', 'Arrows:', 'Carry', 'HP 100'): assert run('\n'.join(l for l in G.splitlines() if k not in l))[1], k + ' is missing, and nobody said so'
last = dict(zeny=1000, kills={'Boa': 620}, bag={'Red Potion': 8}, lv=[15, 12, 14000, 7000])
b, m, t, _, _ = run(G, last=last); assert not b and any('Red Potion 8 -> 5' in x for x in t), (b, t)
assert any('old amount' in x for x in run(G, last={**last, 'zeny': 900})[0]); assert any('kills, Boa' in x for x in run(G, last={**last, 'kills': {'Boa': 700}})[0]); assert any('went down' in x for x in run(G, last={**last, 'lv': [16, 12, 0, 0]})[0])
look = lambda x, p=P: ' '.join(q for q in run(x, p)[2] if q.startswith('LOOK'))
nm = P['party'][0]['n']; ln = next(l for l in G.splitlines() if l.lstrip('- *').startswith(nm)); assert 'gear looked at' in look(G), look(G)
ok = G.replace(ln, ln + ' About 500z. Gear looked at: day 1.'); assert 'Zeny' not in look(ok) and 'gear' not in look(ok), look(ok); assert 'slot' in look(ok.replace(' About 500z.', ' About 500z. Belt [1] (empty).'))
print(f'ALL OK: a good save passes ({n} numbers), {len(MIST) + 9} mistakes were found')
