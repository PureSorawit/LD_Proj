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
C1 = ['3x Kafra Card', '3x Giant Fly Wing', 'Town Butterfly Wing', '2x Dungeon Teleport Scroll', 'Infinite Fly Wing Box', 'Token of Siegfried', '2x Life Insurance', '3x Blessing Scroll or Agility Scroll (her choice)', '3x Blacksmith Blessing', 'Bloody Branch']
PACK = {1: (C1 + ['Enriched Elunium or Oridecon (her choice)'],
            ['Fenrir Chain [1]', "Survivor's Orb", 'Tengu Scroll', 'Black Feather Hat', 'Mysterious Muffler', 'Booster Shoes [1]', "Spirit King's Ring [1]", 'Work Cap'],
            ["Siegfried's Helmet [1]", 'Phoenix Muffler [1]', 'Valkyrie Cape [1]', 'Kirin Armor [1]']),
        2: (C1 + ['3x Party Blessing or Party Increase AGI Scroll (her choice)', '2x Tool Dealer Bell', '2x Helper Scroll', '2x Transformation Scroll', 'Style Coupon', '5x Slim White Potion', '2x Yggdrasil Seed', '3x Oridecon or Elunium (her choice)'],
            ['Wind Milestone [1]', 'Rosary Necklace', 'Rideword Hat [1]', 'Combat Knife', 'Luxury Hat [1]', "Goibne's Helm", 'Shaman Ring [1]', 'Dragon Manteau [1]'],
            ['Sniping Suit [1]', 'Gigant Helm [1]', "Goibne's Armor [1]", 'Skin of Ventus [1]'])}
RARE = ['Gym Pass', 'Reset Stone', 'Convex Mirror', 'Universal Catalog', 'Halter Lead']
def package(lv, ed):
    use, good, top = PACK[ed]; out = []
    if R.random() < (.5 if lv >= 70 else .35 if lv >= 40 else .1):
        n = 2 if lv >= 70 else 1; out.append((f'{n}x ' if n > 1 else '') + R.choice(['Battle Manual', 'Bubble Gum'] + (['Job Battle Manual'] if ed > 1 else [])))
    else: z = R.random(); out.append(R.choice(use) if z < .8 else 'GOOD GEAR: ' + R.choice(good) if z < .97 else 'REALLY STRONG: ' + R.choice(top))
    if R.random() < .1: out.append('on top: ' + R.choice(RARE + (['Reduction Potion', 'Old Card Album'] if ed > 1 else [])))
    return out + ['1 token']
EGG = ['Sleeping Kitten (it lies on the head and snores)', 'Tiny Umbrella', 'Bread Loaf Hat', 'Cloud on a String', 'Teacup Hat', 'Paper Crown', 'Snail with a House', 'Candle Hat (never burns down)', 'Little Windmill', 'Straw Nest with an Egg', 'Fox Tail (cloak)', 'Star Map Cape (cloak)', 'Curtain Cape (cloak, with rings)', 'Feather Boa (cloak)', 'Round Moon Glasses (middle)', 'Painted Whiskers (middle)', 'Monocle of a Professor (middle)', 'Closed Eyes Mask (middle)', 'Clover between the Teeth (low)', 'Bubble Pipe (low)', 'Fake Beard, badly glued (low)', 'Red Scarf of a Hero (low)', 'Goose on the Head', 'Flower Pot Hat (the flower follows the sun)', 'Antlers with Laundry', 'Fishbowl Hat', 'Ribbon as big as the Head', 'Owl on the Shoulder (cloak)']
def common(d, C):
    return R.choice([lambda: 'Old Blue Box', lambda: f"{R.randint(5, 10)}x {R.choice(['White Potion', 'Slim Yellow Potion', 'Slim White Potion'])}", lambda: '3x ' + R.choice(['Rough Oridecon', 'Rough Elunium']), lambda: f'{R.randint(1, 2)}x Eden Token',
        lambda: f'{R.randint(20, 50) * 100}z', lambda: R.choice(['Emerald', 'Opal', 'Topaz', 'Amethyst', 'Sapphire']), lambda: f"200x {R.choice(['Silver Arrow', 'Fire Arrow', 'Crystal Arrow', 'Stone Arrow', 'Arrow of Wind', 'Steel Arrow'])}", lambda: '3x ' + R.choice(['Smoke Pot', 'Rope Arrow', 'Tar Jar', 'Salt Pouch'])])()
def good(d, C, lv):
    def gear():
        L = [g for g in d['gear'] if 8000 <= int(g[4]) <= 50000 and int(g[5] or 0) <= lv + 10 and (int(g[5] or 0) >= lv - 20 or g[0] != 'weapon')]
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
        for _ in range(n): print('package: ' + ' | '.join(package(lv, int(o.get('ed', 1)))))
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
