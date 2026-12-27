#!/usr/bin/env python3
"""Opens things with real dice, in the shell only (needs market.js beside it and node).
python3 open.py package 3 --lv 41 [--ed 2]   sealed chests from over the sea
python3 open.py album old|headgear|armor|shield|cloak|shoes|accessory|weapon|mystical 2
python3 open.py egg 1 [--have "Name,Name"]    a costume, looks only
python3 open.py rift S 4 --top "a;b;c;d" [--cards "X Card,Y Card"] [--lv 45]   rewards by rank for so many people
Results are for the GM: one line each, with the worth."""
import random, subprocess, sys, os, json
R = random.Random()
HERE = os.path.dirname(os.path.abspath(__file__))
def dump():
    q = {}; k = None
    for l in subprocess.run(['node', os.path.join(HERE, 'market.js'), 'dump'], capture_output=True, text=True, check=True).stdout.split('\n'):
        if l.startswith('#'): k = l[1:].strip(); q[k] = []
        elif l.strip() and k: q[k].append(l.split('|'))
    return q
def cards(d=None): return [(c[0], c[1], c[2], int(c[3])) for c in (d or dump())['cards']]
def pick(L, w): return R.choices(L, [w(x) for x in L])[0]
MINI = [('Toad Card', 40), ('Chepet Card', 40), ('Dragon Fly Card', 100), ('Eclipse Card', 100), ('Mastering Card', 120), ('Vagabond Wolf Card', 150), ('Deviling Card', 300), ('Angeling Card', 600), ('Ghostring Card', 3000)]
def album(kind, C):
    if kind == 'mystical': return ('a boss card, by hand', 0) if R.random() < .01 else (lambda q: (q[0] + ' (mini-boss)', q[1] * 1000))(pick(MINI, lambda q: (10 / q[1]) ** .7))
    if R.random() < 1 / 5000: return 'a boss card, by hand', 0
    if R.random() < 1 / 500: return album('mystical', C)
    L = [c for c in C if kind == 'old' or c[1] == kind]
    if not L: raise SystemExit('kind: old, mystical, ' + ', '.join(sorted({c[1] for c in C})))
    c = pick(L, lambda c: (10000 / c[3]) ** .7); return f'{c[0]} ({c[1]}: {c[2]})', c[3]
C1 = [('3x Kafra Card (opens your Kafra storage anywhere, one use each)', 4500), ('8x Giant Fly Wing (the whole party jumps together)', 5600), ('3x Town Butterfly Wing (the whole party to one big town where you have been)', 6000),
      ('3x Dungeon Teleport Scroll (the whole party to the entrance of a dungeon where you have been)', 4500), ('Infinite Fly Wing Box (Fly Wings without limit for one day)', 4000), ('2x Token of Siegfried (when you have fallen you stand up by yourself with half HP)', 8000),
      ('2x Life Insurance (the next death costs no EXP)', 8000), ('2x Blacksmith Blessing (a failed refine changes nothing)', 8000), ('8x Prontera Army Potion (heals 340 HP, weight 4)', 6000)]
E1 = [('2x Enriched Elunium or Oridecon, your choice (refine chance +15%)', 5000), ('2x Yggdrasil Seed (half of HP and SP)', 5000), ('4x Oridecon or Elunium, your choice', 5000)]
E2 = [('3x Party Blessing or Party Increase AGI Scroll, your choice (Lv 10, the whole party, no SP)', 7500), ('3x Tool Dealer Bell (a tool dealer with a cart comes in 10 minutes)', 4500), ('2x Helper Scroll (a helper stands in front of you for 10 minutes)', 6000), ('3x Transformation Scroll (20 minutes in the shape of a monster you have beaten)', 6000),
      ('Yggdrasil Berry (all HP and SP)', 6000), ('5x Oridecon or Elunium, your choice', 6200)]
G1 = [('Fenrir Chain [1] (accessory, Base Lv 30: gives Teleport Lv 1, 5% chance for one more attack each round)', 60000),
      ("Survivor's Orb (head low, Base Lv 20: gives Hiding Lv 1, all damage +2%)", 32000),
      ('Tengu Scroll (head low, Base Lv 20: ranged damage +3%, each hit: 3% chance to get 5% of it back as HP)', 38000),
      ('Black Feather Hat (head top, DEF 15, Base Lv 25: DEX +2, every kill gives 3 SP)', 35000),
      ('Mysterious Muffler [1] (cloak, DEF 25, MDEF 5, weight 10, Base Lv 25: max HP and SP +5%, every kill gives 2 SP, 10% faster walking)', 45000),
      ('Booster Shoes [1] (shoes, DEF 30, MDEF 5, Base Lv 30: max HP and SP +7%, and for every own stat of 40 or more: STR close damage +3%, AGI 5% chance for one more attack, VIT max HP +3%, INT magic damage +3%, DEX ranged damage +3%, LUK crits +5% damage)', 50000),
      ("Spirit King's Ring [1] (accessory, Base Lv 25: VIT +2, skill cooldowns 1 round shorter, at least 1)", 45000),
      ('Work Cap [1] (head top, DEF 22, MDEF 5, Base Lv 25: VIT +3, everything done with an axe 8% stronger)', 30000),
      ('Wrapping Manteau [1] (cloak, DEF 22, weight 10, any level: Flee +10)', 40000),
      ("Nature's Necklace [1] (accessory, Base Lv 40: every kill gives 30 HP and 2 SP)", 42000),
      ("Miner's Backpack [1] (cloak, DEF 26, weight 30, Base Lv 40: 7% chance for one more attack each round, fire and earth attacks 10% less, carry weight +200)", 50000),
      ('Lucky Ring [1] (accessory, Base Lv 30: EXP from monsters +3%, ATK and MATK +1 for every 10 base levels)', 52000),
      ("Sigrun's Wing (head middle, DEF 2, any level: Archer ranged damage +2%; Swordman, Merchant, Thief 5% chance for one more attack; Mage, Acolyte MATK +5 and heals +2%; Novice max HP +60, SP +30)", 40000)]
T1 = [('Hunting Shoes [1] (shoes, DEF 30, weight 60, Base Lv 30: max HP +1,000, max SP +200; refined to +7: EXP from monsters +8%; to +9: 15% more damage to brutes and fish)', 120000),
      ("Siegfried's Helmet [1] (head top, DEF 35, Base Lv 35: bosses and mini-bosses do 10% less, a flat 3% chance to dodge any hit, can't be pushed back, never breaks)", 110000),
      ('Phoenix Muffler [1] (cloak, DEF 25, MDEF 5, weight 40, Base Lv 35: 15% more damage to fire monsters, fire attacks 15% less; every refine step: 1% more damage to them and 1% chance for one more attack; at +10 fire does nothing; with a Mastering Card: Flee +10, MDEF +10, attacks without an element 10% less)', 90000),
      ('Valkyrie Cape [1] (cloak, DEF 30, Base Lv 40: Archer, Mage, Acolyte a flat 5% chance to dodge any hit, Swordman, Merchant, Thief throw back 5% of close hits; 2% more for every 2 refine steps, 15% at +10)', 150000),
      ('Kirin Armor [1] (armor, DEF 55, weight 50, Base Lv 35: the armor is holy: holy attacks do nothing, poison 25% less, ghost 10% less, shadow and undead 25% more)', 110000),
      ('Kafra Uniform [1] (armor, DEF 45, weight 50, any level: EXP from monsters +5%, drops +5%; every refine step max HP +100 and max SP +20, at +7 max HP and SP +3%, at +9 another +5%)', 150000),
      ('Kafra Employee Band [1] (head top, DEF 18, weight 10, any level: all monsters do 4% less, each kill 0.3% for a Kafra Card or a free warp; with the Kafra Uniform all six stats +2, EXP +5% and drops +5%)', 110000),
      ('Hunting Scarf [1] (cloak, DEF 26, weight 30, Base Lv 40: ranged damage +5%, brutes and insects do 7% less, 7% more damage to them)', 160000),
      ('Bowman Scarf [1] or Icarus Wings [1], by dice (accessory, Archer, Base Lv 45: DEX +3, max SP +50; both together: skills cost 20% less SP)', 85000)]
G2 = [('Wind Milestone [1] (head top, DEF 18, weight 10, Base Lv 30: AGI +2, gives Teleport Lv 1)', 60000), ('Rosary Necklace (head low, Base Lv 45: a flat 2% chance to dodge any hit, heals 3% stronger)', 42000),
      ('Rideword Hat [1] (head top, DEF 20, Base Lv 45, not Novice: each hit 5% chance to get 8% of it back as HP, 1% chance for 4% as SP; it nibbles 10 HP a round in a fight)', 48000), ('Combat Knife (dagger, Base Lv 45, ATK 90, weight 40: ignores the DEF of demihumans, each hit gives 2 SP, demihumans do 10% less, demons 10% more)', 45000),
      ("Goibne's Helm (head top, DEF 25, Base Lv 54, not Novice: VIT +3, MDEF +3; a piece of Goibne's set)", 40000), ('Shaman Ring [1] (accessory, Base Lv 45: skills cost 5% less SP)', 45000), ('Dragon Manteau [1] (cloak, DEF 30, weight 60, Base Lv 50, not Novice: AGI +1, MDEF +5)', 48000),
      ("Airship Coat [1] (armor, DEF 52, weight 60, Base Lv 50: MDEF +5, max HP +200; with Airship Cape and Boots: DEF +10, MDEF +10, max HP +250, SP +40)", 48000), ('Airship Cape [1] (cloak, DEF 28, weight 40, Base Lv 50: max HP +150; with Airship Coat and Boots: DEF +10, MDEF +10, max HP +250, SP +40)', 42000), ('Airship Boots [1] (shoes, DEF 31, weight 40, Base Lv 50: max HP +150, max SP +20; with Airship Coat and Cape: DEF +10, MDEF +10, max HP +250, SP +40)', 42000),
      ("Domovoi's Cape [1] (cloak, DEF 26, weight 10, Base Lv 50: gives Cloaking Lv 1; demihumans do 5% more)", 45000), ('Old Town Map [1] (accessory, Base Lv 50: all physical damage +2%, 3% chance for one more attack)', 55000), ('Shining Holy Water [1] (accessory, Base Lv 50: magic damage +2%, max SP +20)', 50000)]
T2 = [('Sniping Suit [1] (armor, only Hunters, DEF 50, weight 75, Base Lv 50: MDEF +5, crit chance +6 and +1 for every 10 LUK, skill cooldowns 1 round shorter, at least 1)', 140000), ('Gigant Helm [1] (head top, DEF 30, weight 50, Base Lv 50: STR +3 and 1 more for every 2 refine steps, all physical damage +4%)', 150000), ("Goibne's Armor [1] (armor, DEF 63, weight 350, Base Lv 54, not Novice: VIT +2, max HP +10%; a piece of Goibne's set)", 120000),
      ('Skin of Ventus [1] (cloak, DEF 32, weight 25, Base Lv 60, not Novice: MDEF +2, max HP +200, Flee +10, a flat 2% chance to dodge any hit)', 150000), ('Twin Head Dragon Ring [1] (accessory, Base Lv 50: max HP and SP +8%, 7% chance for one more attack)', 190000)]
PACK = {1: (C1 + E1, G1, T1), 2: (C1 + E2, G2 + G1, T2 + T1)}
RARE = [('Gym Pass', 15000), ('Reset Stone', 60000), ('Convex Mirror', 3000), ('Universal Catalog', 2000), ('Halter Lead', 8000)]
def package(lv, ed):
    """one thing by tier for sure; a Battle Manual or Bubble Gum and a rare cash item can lie beside it, never instead of it"""
    use, good, top = PACK[ed]; z = R.random(); x = R.choice(use if z < .8 else good if z < .97 else top); w = x[1]
    out = [('' if z < .8 else 'GOOD GEAR: ' if z < .97 else 'REALLY STRONG: ') + (x[0].replace('Bowman Scarf [1] or Icarus Wings [1], by dice', R.choice(['Bowman Scarf [1]', 'Icarus Wings [1]'])))]
    if R.random() < (.5 if lv >= 70 else .35 if lv >= 40 else .1):
        n = 2 if lv >= 70 else 1; he = ed > 1 and R.random() < .1; q = R.choice([('HE Battle Manual (+200% EXP for 4 hours of hunting)', 4000), ('HE Bubble Gum (all drop chances x3 for 2 hours of hunting)', 20000)] if he else [('Battle Manual', 1500), ('Bubble Gum', 20000)] + ([('Job Battle Manual', 1200)] if ed > 1 else [])); out.append('beside it: ' + (f'{n}x ' if n > 1 else '') + q[0]); w += n * q[1]
    if R.random() < .1: q = R.choice(RARE + ([('Reduction Potion', 10000), ('Old Card Album', 15000)] if ed > 1 else [])); out.append('on top: ' + q[0]); w += q[1]
    return out + ['1 token', f'worth about {w}z'], w
EGG = ['Sleeping Kitten (it lies on the head and snores)', 'Tiny Umbrella', 'Bread Loaf Hat', 'Cloud on a String', 'Teacup Hat', 'Paper Crown', 'Snail with a House', 'Candle Hat (never burns down)', 'Little Windmill', 'Straw Nest with an Egg', 'Fox Tail (cloak)', 'Star Map Cape (cloak)', 'Curtain Cape (cloak, with rings)', 'Feather Boa (cloak)', 'Round Moon Glasses (middle)', 'Painted Whiskers (middle)', 'Monocle of a Professor (middle)', 'Closed Eyes Mask (middle)', 'Clover between the Teeth (low)', 'Bubble Pipe (low)', 'Fake Beard, badly glued (low)', 'Red Scarf of a Hero (low)', 'Goose on the Head', 'Flower Pot Hat (the flower follows the sun)', 'Antlers with Laundry', 'Fishbowl Hat', 'Ribbon as big as the Head', 'Owl on the Shoulder (cloak)']
def common(d, C):
    return R.choice([lambda: 'Old Blue Box', lambda: f"{R.randint(5, 10)}x {R.choice(['White Potion', 'Slim Yellow Potion', 'Slim White Potion'])}", lambda: '3x ' + R.choice(['Rough Oridecon', 'Rough Elunium']), lambda: f'{R.randint(1, 2)}x Eden Token',
        lambda: f'{R.randint(20, 50) * 100}z', lambda: R.choice(['Emerald', 'Opal', 'Topaz', 'Amethyst', 'Sapphire']), lambda: f"200x {R.choice(['Silver Arrow', 'Fire Arrow', 'Crystal Arrow', 'Stone Arrow', 'Arrow of Wind', 'Steel Arrow'])}", lambda: '3x ' + R.choice(['Smoke Pot', 'Rope Arrow', 'Tar Jar', 'Salt Pouch'])])()
def good(d, C, lv, day=100):
    def gear():
        L = [g for g in d['gear'] if (len(g) < 9 or int(g[8]) <= day) and 8000 <= int(g[4]) <= 50000 and int(g[5] or 0) <= lv + 10 and (int(g[5] or 0) >= lv - 20 or g[0] != 'weapon')]
        g = R.choice(L); return f"{g[1]}{' [1]' if R.random() < .25 and '[' not in g[1] and '/0' not in (g[7] if len(g) > 7 else '') else ''} ({g[0]}, {g[2]}, Base Lv {g[5] or 1}, worth {g[4]}z)"
    f = [lambda: 'Old Purple Box', gear, lambda: '2x ' + R.choice(['Oridecon', 'Elunium']), lambda: 'Blacksmith Blessing', lambda: 'Yggdrasil ' + R.choice(['Leaf', 'Seed', 'Berry']), lambda: 'a recipe or a lesson (3 practice points)', lambda: 'Overseas Care Package']
    if C: f.append(lambda: R.choice(C))
    return R.choice(f)()
def rift(rank, people, top, C, lv, d):
    c, g, t = {'C': (1, 0, 0), 'B': (2, 1, 0), 'A': (2, 2, 0), 'S': (2, 2, 1)}[rank]; g += rank == 'S' and people >= 3; out = []
    def add(kind, f):
        for _ in range(200):
            x = f(); w = x.split('x ')[-1].split(' (')[0]
            if x[-1] == 'z' and x[:-1].isdigit(): w = 'zeny'
            if w not in seen: seen.add(w); out.append(kind + ': ' + x); return
    seen = set()
    for _ in range(c): add('common', lambda: common(d, C))
    for _ in range(g): add('good', lambda: good(d, C, lv))
    for _ in range(t): out.append('TOP: ' + (R.choice(top) if top else 'one of the things written for this place'))
    return out
def main(a):
    o = {}; p = []
    while a:
        x = a.pop(0)
        if x.startswith('--'): o[x[2:]] = a.pop(0)
        else: p.append(x)
    if not p: raise SystemExit(__doc__)
    if 'seed' in o: R.seed(int(o['seed']))
    k = p[0]; n = int(p[2] if k in ('album', 'rift') and len(p) > 2 else p[1] if k in ('package', 'egg') and len(p) > 1 else 1); lv = int(o.get('lv', 41))
    if k == 'package':
        for _ in range(n): print('package: ' + ' | '.join(package(lv, int(o.get('ed', 1)))[0]))
    elif k == 'album':
        C = cards()
        for _ in range(n): x = album(p[1] if len(p) > 1 else 'old', C); print(f'album: {x[0]} | worth about {x[1]}z')
    elif k == 'egg':
        have = [x.strip().lower() for x in o.get('have', '').split(',') if x.strip()]; L = [x for x in EGG if not any(h in x.lower() for h in have)]
        for x in R.sample(L, min(n, len(L))): print('costume: ' + x)
    elif k == 'rift':
        for x in rift(p[1].upper(), n, [x.strip() for x in o.get('top', '').split(';') if x.strip()], [x.strip() for x in o.get('cards', '').split(',') if x.strip()], lv, dump()): print(x)
    else: raise SystemExit(__doc__)
if __name__ == '__main__': main(sys.argv[1:])
