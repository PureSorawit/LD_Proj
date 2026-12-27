#!/usr/bin/env python3
"""Rules engine for a round based RPG in the style of a classic online RPG: hunts, fights, checks, dice.
Python 3, no packages. Holds formulas only, no story and no monster lists: monsters are pasted in as table rows.
Guide with tested examples: c3/README.md. State lives in ./state.json (change with RPG_STATE)."""
import sys, os, json, math, random, re, marshal, functools, io, contextlib
R = random.Random()
FILE = os.environ.get('RPG_STATE', 'state.json')
WHEEL = {'fire': 'earth', 'earth': 'wind', 'wind': 'water', 'water': 'fire'}
CURVE = [(1, 100), (2.5, 60), (5, 40), (8, 20), (1e9, 20)]  # average rounds per kill -> kills per hour, straight lines between
PACE = .85  # everybody's kills an hour, one number to make long hunts faster or slower
STAT = ['STR', 'AGI', 'VIT', 'INT', 'DEX', 'LUK']
STOPS = ('stun', 'freeze', 'sleep')
FX = ('Dmg%', 'First%', 'CritDmg%', 'Save%', 'Dodge', 'Block', 'Reflect', 'Less%', 'Regen%', 'Heal%', 'Item%', 'ItemSP%')  # what songs, shields and stances change besides the plain numbers
PLAIN = {'ATK', 'MATK', 'DEF', 'SDEF', 'MDEF', 'SMDEF', 'Hit', 'Flee', 'Crit', 'HP', 'SP', 'HP%', 'SP%', 'HPr', 'SPr', 'HPr%', 'SPr%', 'More', 'Cast', 'Cast%', 'FCT%', 'Delay%', 'Cool%', 'Cool', 'NoStop', 'Stats%', 'EXP%', 'JobEXP%', 'Drop%', 'Kills%', 'Rest%', 'Walk'} | set(FX) | set(STAT)
TAGS = ('More', 'Less', 'Skill', 'Inflict', 'Resist', 'Thorn', 'Crit', 'EXP', 'SP', 'Loot', 'Drain', 'DrainSP')  # 'DrainSP 5' = 5% chance per weapon hit for so many SP; 'More small', 'Less insect', 'Skill Double Strafe', 'Inflict poison', 'Resist poison', 'Thorn stun': cards and gear, in percent. 'Crit undead', 'EXP undead', 'SP dragon' (SP for each kill), 'Loot Jellopy' or 'Loot plant>Blue Herb' (chance at each kill), 'Drain 3' = 3% chance to get so many percent of a hit back as HP
ROUNDS = {'stun': 1, 'freeze': 1, 'sleep': 2, 'poison': 3, 'silence': 2, 'blind': 2, 'root': 1, 'slow': 2}  # how long a status from a card or a weapon lasts on an enemy
RACES = {'formless', 'undead', 'brute', 'plant', 'insect', 'fish', 'demon', 'demihuman', 'angel', 'dragon'}
WORDS = RACES | {'small', 'medium', 'large', 'fire', 'water', 'earth', 'wind', 'holy', 'shadow', 'ghost', 'poison', 'neutral', 'boss', 'ranged', 'close', 'magic'}
WX = {}  # conditions of the day, from the state: element percents, rng = steps, strong = 1 in N, scene and danger percent
wxr = lambda n: max(min(n, 10), n + WX.get('rng', 0))
num = lambda s: float(str(s).replace(',', ''))
chance = lambda pc: R.random() * 100 < pc
boost = lambda v, b: int(v * (100 + b) // 100)
WALK = .5  # this part of the time between two fights is walking, the rest is looking round and picking up
stride = lambda a, b: a + b if a * b <= 0 else max(a, b) if a > 0 else min(a, b)  # 'Walk': percent faster (or slower) on foot. Only the strongest one counts, a slower one (a cart) is taken off

def clone(x): return marshal.loads(marshal.dumps(x))  # plain data only (dicts, lists, numbers, texts): many times faster than copy.deepcopy

@functools.lru_cache(None)
def mult(a, t):
    """element of the attack against element of the target"""
    a = (a or '').lower(); t = (t or '').lower()
    if a in ('', 'neutral'): return .9 if t == 'ghost' else 1
    if t == 'undead': return 1.25 if a in ('fire', 'holy') else .5 if a in ('shadow', 'poison') else 1
    if t == 'poison' and a in WHEEL: return 1.5
    if a == t: return .25
    if WHEEL.get(a) == t: return 1.5
    if WHEEL.get(t) == a: return .5
    return 1.5 if {a, t} == {'holy', 'shadow'} else 1

def onto(a, e):
    """the same for a real target. An armor that counts as an element does only what its text says: that element 75% less, its enemy more, nothing else less"""
    if 'freeze' in e['ail']: return mult(a, 'water')
    t = e['x']['el']; m = mult(a, t); return max(1, m) if e.get('ally') and (a or '').lower() != t else m

# ---------------------------------------------------------------- units
def fields(v, who=''):
    """refuses a bonus that no rule reads, so that no card or potion works only on paper"""
    for k in v or {}:
        q, _, w = k.partition(' ')
        if k not in PLAIN and not (w and q in TAGS and (q not in ('Inflict', 'Resist', 'Thorn') or w in ROUNDS or q == 'Resist')) or w.startswith('above') and not re.fullmatch(r'above \d+', w) or q in ('Drain', 'DrainSP') and w and not w.isdigit(): raise ValueError(f'{who}: the engine does not know the bonus "{k}"')
def tagged(a):
    d = {}
    for k, v in a.items():
        if ' ' in k:
            q, _, w = k.partition(' ')
            if q in TAGS: w = w if q in ('Skill', 'Loot') or w.lower() in WORDS else w.lower().rstrip('s'); w = w if q in ('Skill', 'Loot') else w.lower(); d.setdefault(q, {})[w] = d.get(q, {}).get(w, 0) + v
    return d
def suits(w, m, el, u, mag, own=0):
    """does a word of a card fit: m = the monster it is about, el = its element or that of its attack, u = who attacks, own = level of the one who wears it"""
    if w.startswith('above '): return m['lv'] - own >= int(w[6:])
    if w in ('ranged', 'close', 'magic'): far = u['rng'] > 5 or not u['ally'] and u.get('d', 0) > 5; return w == 'magic' if mag else w == ('ranged' if far else 'close')
    if w == 'boss': return bool(m.get('boss') or m.get('mini'))
    return w in (m.get('race'), m.get('size'), el) or w not in WORDS and w in m.get('kind', '').lower().split()

def derive(u):
    """all numbers of a hero, companion or human enemy from stats, gear and running buffs"""
    s = dict(zip(STAT, u['st']))
    more = [b['v'] for b in u.get('buffs', [])] + [u.get('au') or {}]  # au = what the others in the party give (their "aura")
    for src in [u.get('bon', {})] + more:
        for k, v in src.items():
            if k in s: s[k] += v
    a = dict(u.get('add', {}))
    for b in more:
        for k, v in b.items():
            if k not in s: a[k] = stride(a.get(k, 0), v) if k == 'Walk' else a.get(k, 0) + v
    L = u['lv']; g = lambda k: a.get(k, 0)
    if a.get('Stats%'): s = {k: max(1, v * (100 + a['Stats%']) // 100) for k, v in s.items()}  # weak after a fall
    base = (s['DEX'] + s['STR'] // 5) if u.get('bow') else (s['STR'] + s['DEX'] // 5)
    d = dict(s=s, mhp=int((35 + 5 * L + u.get('hpf', 0) * L * (L + 1) / 2) * (100 + s['VIT']) / 100),
             msp=int((10 + L * u.get('spf', 1)) * (100 + s['INT']) / 100),
             atk=base + s['LUK'] // 3 + L // 4 + u.get('watk', 0) + g('ATK'),
             matk=s['INT'] + s['INT'] // 2 + s['DEX'] // 5 + s['LUK'] // 3 + L // 4 + u.get('wmatk', 0) + g('MATK'),
             hd=u.get('hdef', 0) + g('DEF'), sd=s['VIT'] // 2 + s['AGI'] // 5 + L // 2 + g('SDEF'),
             hm=u.get('hmdef', 0) + g('MDEF'), sm=s['INT'] + s['VIT'] // 5 + s['DEX'] // 5 + L // 4 + g('SMDEF'),
             hit=175 + L + s['DEX'] + s['LUK'] // 3 + g('Hit'), flee=100 + L + s['AGI'] + s['LUK'] // 5 + g('Flee'),
             crit=round(1 + s['LUK'] * .3 + g('Crit'), 1))
    d['mhp'] = (d['mhp'] + g('HP')) * (100 + g('HP%')) // 100; d['msp'] = (d['msp'] + g('SP')) * (100 + g('SP%')) // 100  # percent counts on flat bonuses too
    d.update(u.get('fix', {}))
    d['fx'] = {k: a[k] for k in FX if a.get(k)}; d['wel'] = next((b['wel'] for b in reversed(u.get('buffs', [])) if b.get('wel')), None) or u.get('endow')
    d['hpr'] = int((1 + d['mhp'] // 200 + s['VIT'] // 5) * (100 + g('HPr%')) / 100) + g('HPr') + d['mhp'] * g('Regen%') // 100
    d['spr'] = int((1 + d['msp'] // 100 + s['INT'] // 6) * (100 + g('SPr%')) / 100) + g('SPr')
    d['aps'] = min(5, 1 + s['AGI'] // 30); d['more'] = (s['AGI'] % 30) * 1.5 + g('More') if d['aps'] < 5 else 0
    q = s['DEX'] * 2 + s['INT']; n = 1.5 * (100 + g('Cast%')); d['quick'] = (q >= n) + (q >= 2 * n) - g('Cast'); d['cool'] = g('Cool'); d['cut'] = {k: g(k) for k in ('FCT%', 'Cast%', 'Delay%', 'Cool%') if g(k)}; d['ns'] = g('NoStop')  # casts shorter by so many rounds, cooldowns, hits don't stop a cast
    d['walk'] = g('Walk'); d['agi'] = s['AGI']; d['el'] = u.get('el', 'neutral'); d['L'] = L; d['tag'] = tagged(a)
    return d

def auras(P):
    """what one gives to everybody who is there, himself too ("aura": a title, a banner). Two different people add up"""
    au = {}
    for u in P:
        for k, v in (u.get('aura') or {}).items(): au[k] = stride(au.get(k, 0), v) if k == 'Walk' else au.get(k, 0) + v
    for u in P:
        u.pop('au', None)
        if au: u['au'] = dict(au)

def live(u):
    u = clone(u); u.setdefault('buffs', []); u['x'] = derive(u); u['ally'] = 1
    u['hp'] = min(u.get('hp', 1e9), u['x']['mhp']); u['sp'] = min(u.get('sp', 1e9), u['x']['msp'])
    u.setdefault('ail', {}); u['rng'] = wxr(u.get('rng', 20 if u.get('bow') else 2))
    if not u.get('skd'):  # percent for one named skill, once
        u['skd'] = 1
        for n, v in u['x']['tag'].get('Skill', {}).items():
            for q in ('p', 'flat'):
                if n in u.get('sk', {}) and q in u['sk'][n]: u['sk'][n][q] = u['sk'][n][q] * (100 + v) / 100
    return u

# mini-bosses by their strength in RO: easy (all others) as the row says, normal 1.6 times the HP, hard 2.4 times the HP; EXP grows with the HP. The rest of the danger comes from their skills
GRADE = {n: g for g, L in (((1.6, 1), 'Goblin Leader|Deviling|Dark Illusion|Gryphon|Zealotus|Bloody Knight|Wild Rider|Gemini-S58'), ((2.4, 1), 'Mutant Dragonoid|Chimera|Bangungot')) for n in L.split('|')}
_foes = None
BOSSX = .6  # a boss uses one of its skills nearly every round, so the ordinary ones do less of their percent
def foes(kind):
    """the skills this kind has in the original game, from foes.json: they work by themselves, nobody has to send them"""
    global _foes
    if _foes is None:
        try: _foes = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'foes.json'), encoding='utf8'))
        except Exception: _foes = {}
    return _foes.get(kind, [])
def mob(m, name=None):
    """a monster from a table row: | Name | Lv | HP | ATK | DEF hard + soft | AGI | element, size, race | base / job EXP | behavior | drops in % | (card) |"""
    if isinstance(m, str): m = {'row': m}
    c = [x.strip() for x in m['row'].strip().strip('|').split('|')]
    if len(c) < 10: raise ValueError(f'a monster row needs 10 columns, this one has {len(c)}: ' + m['row'][:60])
    df = [int(num(x)) for x in c[4].split('+')]; b = c[8].lower(); mini = 'mini-boss' in c[0] or m.get('mini')
    kind = re.sub(r'\s*(★|\((mini-)?boss\))', '', c[0]).strip(); L = int(num(c[1]))
    el, size, race = [x.strip() for x in c[6].split(',')[:3]]
    rng = 2
    q = re.search(r'(?:shoots from|within|from) (\d+) steps', b)
    still = bool(re.search(r"(does not|doesn't) (walk|move)", b))
    if q and ('shoot' in b or still): rng = wxr(int(q[1]))
    e = [int(num(re.match(r'[\d,]+', x.strip())[0])) for x in c[7].split('/')]
    g = GRADE.get(kind) if mini else None; base = 2.5 * (40 + 8 * L + 1.6 * L * L)
    if g and abs(num(c[2]) / base - 1) < .03:  # the row holds the easy strength; a row that somebody changed by hand stays as it is
        c = list(c); c[2] = str(int(num(c[2]) * g[0])); c[3] = str(int(num(c[3]) * g[1])); e = [int(x * g[0]) for x in e]
    u = dict(n=name or kind, kind=kind, lv=L, hp=int(num(c[2])), el=el, size=size, race=race, exp=e, mini=bool(mini), boss=bool(m.get('boss')), special=bool(m.get('special')),
             still=still, fly=bool(m.get('fly') or re.search(r'\b(flies|flying|floats|floating)\b', b)), wild='aggressive' in b, step=0 if still else 5 if 'slow walker' in b else 7 if 'slower than' in b else 20 if 'fast' in b else 10, rng=rng,
             drops=parse_drops(c[9]) + parse_drops(m.get('x', '')), mv=[m['mv']] if isinstance(m.get('mv'), dict) else m['mv'] or [] if 'mv' in m else [dict(q, auto=1) for q in foes(kind) if 'call' not in q or mini or m.get('boss')],
             **({'big': clone(m['big'])} if m.get('big') else {}), k=m.get('k', 0), ail={}, buffs=[], ally=0, grp=1 if still or mini or m.get('boss') else m.get('grp') or habit(b), crowd=(m.get('grp') or habit(b, 0)) >= 5, sc=m.get('sc', 0), hurt=0, cn=m.get('cn') or kind + ' Card', atk0=int(num(c[3])))
    ag = int(num(c[5])); dx = math.ceil(L / 2)
    u['x'] = dict(mhp=u['hp'], msp=0, atk=u['atk0'], matk=u['atk0'], hd=df[0], sd=df[1] if len(df) > 1 else 0, hm=L // 2, sm=L // 4, hit=175 + L + dx, flee=100 + L + ag,
                  crit=0, aps=1 + ag // 30, more=0, agi=ag, el=el, L=L, s=dict(zip(STAT, [0, ag, 0, 0, dx, 0])))
    return u

def habit(b, slow=2):
    """the biggest group one can gather of this kind, from its behavior text; `grp` in the monster goes first"""
    return (6 if re.search(r'of its kind help|pack|camp|in lines', b) else 4 if 'aggressive' in b else 3) + slow * bool(re.search(r'slow walker|slower than', b))
def gang(m, n):
    """n monsters of one kind, gathered: they come close together"""
    L = [clone(m) for _ in range(n)]
    if n > 1:
        for i, e in enumerate(L): e['d'] = 20 + i % 3
    return L

def parse_drops(t):
    o = []
    for p in re.split(r',\s*(?![^(]*\))', t or ''):
        q = re.match(r'\s*(.+?)\s+(?:x(\d+)\s+)?([\d.]+)\.?\s*$', p)
        if q: o.append([q[1], float(q[3]), int(q[2] or 1)])
    return o

STRONG = {'Swift': dict(agi=1.5, step=1.5, atk=1.2, hp=3), 'Solid': dict(hp=5), 'Furious': dict(atk=1.5, hp=3), 'Ringleader': dict(hp=3)}
def stronger(m, kind=None):
    m = clone(m); k = kind or R.choice(list(STRONG)); s = STRONG[k]
    m['hp'] = m['x']['mhp'] = int(m['x']['mhp'] * s['hp']); m['x']['atk'] = int(m['x']['atk'] * s.get('atk', 1))
    if 'agi' in s: a = m['x']['agi']; n = int(a * 1.5); m['x'].update(agi=n, flee=m['x']['flee'] + n - a, aps=1 + n // 30); m['step'] = int(m['step'] * 1.5)
    m['exp'] = [e * 5 for e in m['exp']]; m['strong'] = k; m['n'] = k + ' ' + m['kind']
    return m

# ---------------------------------------------------------------- one battle, round by round
class Battle:
    def __init__(s, allies, mobs, dist=None, res=0, log=False, arrows=None, near=1):
        s.A = allies; s.E = mobs; s.res = res; s.log = [] if log else None; s.n = 0; s.near = near; s.killed = []; s.hearth = any(w.get('spark', {}).get('share') for w in allies); s.heals = 0; s.used = []; s.traps = []; s.wide_ok = s.kite = s.on = s.stops = s.care = 0
        for i, e in enumerate(s.E):
            if 'd' not in e: e['d'] = (dist if dist is not None else 20) + (0 if e.get('fixd') else 5 * i)
    def say(s, t):  # called as 's.log is None or s.say(...)': no text is built when nobody reads it
        if s.log is not None: s.log.append(t)
    up = staticmethod(lambda L: [u for u in L if u['hp'] > 0])
    def arrow(s, u, need):
        for a in u.get('ar', []):
            if a[1] >= need: return a
        return None
    def sparkb(s, u): q = u.get('spark'); return q['b'] if q and q.get('on', 0) > 0 else 0
    def warmth(s, u):  # `share`: while the boost of a friend runs, everybody on that side gets a part of it, in percent
        for w in s.A:
            q = w.get('spark')
            if q and w is not u and q.get('share') and q.get('on', 0) > 0 and w['hp'] > 0: return q['b'] * q['share'] // 100
        return 0
    def sureb(s, u): return bool(s.sparkb(u) and u['spark'].get('sure'))  # while the boost runs her hits can't miss
    def vs(s, u, e, el, mag):
        """what cards and gear say about this pair: 'More' of the attacker, 'Less' of the target. Different words multiply"""
        f = 1
        for w, v in u['x'].get('tag', {}).get('More', {}).items():
            if suits(w, e, e['x']['el'], u, mag, u['lv']): f *= 1 + v / 100
        for w, v in e['x'].get('tag', {}).get('Less', {}).items():
            if suits(w, u, (el or 'neutral').lower(), u, mag, e['lv']): f *= max(0, 1 - v / 100)
        return f
    # expected damage of one hit, before the hit roll
    def raw(s, u, e, pc, a=None, el=None, mag=0, b=None):
        x = u['x']; t = e['x']; el = el or (a[2] if a and len(a) > 2 and a[2] else None) or x.get('wel') or (u.get('wel') if not a else None)
        if b is None: b = s.sparkb(u) or (s.warmth(u) if s.hearth and u['ally'] else 0)
        base = (x['matk'] if mag else x['atk'] + (a[3] if a and len(a) > 3 else 0) + (u['bane'].get(e.get('race'), 0) if 'bane' in u else 0)) * pc / 100 * onto(el, e) * (100 + b) / 100 * ((100 + WX.get((el or '-').lower(), 0)) / 100 if WX else 1.0)
        if e.get('k', 0) >= 500 and u['ally']: base *= 1.05
        if a and u.get('pair'): base *= 1 + u['pair'].get(a[0], 0) / 100  # `pair`: {"Hunting Arrow": 50} = this arrow does so much more with the bow that is worn now
        r = base * (1000 + t['hm']) / (1000 + 10 * t['hm']) - t['sm'] if mag else base * (4000 + t['hd']) / (4000 + 10 * t['hd']) - t['sd']
        if not (x.get('tag') or t.get('tag')): return r
        g = s.vs(u, e, el, mag); return 0.0 if g == 0 else r * g if r > 0 else r  # 0 = 100% less: it does nothing at all
    def val(s, u, e, k, a=None, b=None):
        """one hit of a skill row; flat = a fixed number that ignores DEF and always hits (falcon, traps)"""
        if k.get('flat'): return k['flat'] * onto(k.get('el'), e) * (100 + (s.sparkb(u) if b is None else b)) / 100
        return s.raw(u, e, k.get('p', 100), a, k.get('el'), k.get('mag', 0), b)
    def hitc(s, u, e, extra=1, top=95):
        h = (u['x']['hit'] - (25 if 'blind' in u['ail'] else 0)) - (e['x']['flee'] - (25 if 'blind' in e['ail'] else 0))
        return max(5, min(top, max(5, h) * extra))
    def fx(s, u, k): q = u['x'].get('fx'); return q.get(k, 0) if q else 0
    def once(s, u, w):
        q = u['n'] + ':' + w
        if q in s.used: return False
        s.used.append(q); return True
    def cost(s, u, k): c = k.get('c', 0); f = s.fx(u, 'Save%'); c = math.ceil(c * (100 - f) / 100) if f else c; c = math.ceil(c / 2) if s.sparkb(u) else c; return c * k['half'] if k.get('half') else c
    # ------------------------------------------------ time: a round is 5 seconds = 1.0 for each person, what is left goes into the next round
    def speed(s, u): return u['x']['aps'] + u['x']['more'] / 100  # normal attacks a round, with the chance for one more
    def isquick(s, k): return bool((k.get('p') or k.get('flat')) and not (k.get('cast') or k.get('cd') or k.get('trap') or k.get('slow') or k.get('root') or k.get('foe') or k.get('brk') or k.get('push', 0) >= 5))
    def times(s, u, k):
        """how much of a round one use takes: (casting, the pause after it, its own cooldown counted from the end of the cast). Quick skills: half a use, the more normal attacks somebody has, the more uses; an attack against a whole group gains a third of that"""
        if k.get('tm'):
            f, v, a, c = k['tm']; g = u['x'].get('cut', {}); full = f + v + max(a, c, .5); z = 1 if k.get('brk') else 5 * k.get('cast', 1) / full
            f *= max(0, 1 - g.get('FCT%', 0) / 100); v *= max(0, 1 - (max(0, u['x']['s']['DEX'] * 2 + u['x']['s']['INT']) / 530) ** .5) * max(0, 1 + g.get('Cast%', 0) / 100); a *= max(0, 1 - g.get('Delay%', 0) / 100); c *= max(0, 1 - g.get('Cool%', 0) / 100)
            return (f + v) * z / 5, max(a, .5) * z / 5, c * z / 5
        if s.isquick(k):
            P = k.get('p', 100) * k.get('n', 1) if k.get('p') else 200; r = (s.speed(u) - k.get('acts', 1)) * 100 / P / (3 if k.get('area') else 1); return 0, 1 / (2 * max(.6, 1 + r)), 0
        return 0, .5, 0
    def halved(s, u, k):  # `half` = the part of a round it takes: SP and arrows go by time, so a round costs what it always did
        h = dict(k, half=s.times(u, k)[1])
        for q in STOPS:
            if h.get(q): h[q] = 100 * (1 - (1 - h[q] / 100) ** .5)
        for q in ('p', 'flat'):
            if h.get(q): h[q] = h[q] / 2
        if h.get('push'): h['push'] = max(1, (h['push'] + 1) // 2)
        if h.get('rip'): h['rip'] *= 2
        return h
    def disturb(s, u, e, name, k):
        """a boss is casting: a skill against one enemy that stuns, pushes or holds may break it, 30 percent each use; `brk` = the chance of a skill made for it"""
        if e['hp'] <= 0 or not e.get('cast') or e['cast'].get('never') or k.get('area') and not k.get('brk'): return
        p = k.get('brk') or (30 if k.get('push') or k.get('slow') or k.get('root') or any(k.get(q) for q in STOPS) else 0); s.tries = getattr(s, 'tries', 0) + (p > 0)
        if p and chance(p): s.broken(e, name + ' of ' + u['n'])
    def breaker(s, u):
        e = next((e for e in s.up(s.E) if e.get('cast') and e['cast']['ns'] and not e['cast'].get('never')), None)
        if not e or 'silence' in u['ail']: return None
        L = [(n, k) for n, k in u.get('sk', {}).items() if (k.get('brk') or not k.get('area') and (k.get('push') or k.get('slow') or k.get('root') or any(k.get(q) for q in STOPS)) and k.get('p')) and s.cost(u, k) <= u['sp'] and e['d'] <= max(u['rng'], k.get('rng', 0)) and s.free(u, n)]
        return (max(L, key=lambda z: (z[1].get('brk', 30)) / (sum(s.times(u, z[1])[:2]) or 1))[0], e) if L else None
    def free(s, u, n): return u.get('cdn', {}).get(n, 0) <= 0 and u.get('cdt', {}).get(n, 0) <= s.n + 1 - u.get('clk', 0) + 1e-6
    def one_use(s, u, e, name):
        """one action of somebody at e; gives back how much of the round it took, None = there was no time left for it, 0 = it could not be done"""
        k = u.get('sk', {}).get(name) if name else None; t = u['clk']
        if e['d'] > u['rng'] and not (k and k.get('rng', 0) >= e['d']):
            e['d'] = max(u['rng'], e['d'] - s.legs(u)); s.log is None or s.say(f"{u['n']} walks to {e['n']} ({e['d']})")
            if e['d'] > u['rng'] or u['rng'] <= 2: u['clk'] = 0; return 0
        if k:
            n = k.get('ar', k.get('n', 1)) if u.get('bow') and not k.get('brk') else 0; a = s.arrow(u, n) if n else None; q = s.halved(u, k) if s.isquick(k) else k
            if u['sp'] < s.cost(u, q) or 'silence' in u['ail'] or n and not a or not s.free(u, name): k = None
        if k:
            if k.get('cast') and not k.get('tm'):
                if s.begin(u, name, k, e['n']): u['clk'] = 0; return 0
                s.use(u, e, name, k, a, n); u['clk'] = 0; return 1
            c, w, z = s.times(u, k); w = z if w < z < w + .2 else w  # a very short wait is better than one normal attack in between
            if k.get('tm') and not k.get('brk') or c > 0:
                if t < c - 1e-9:
                    u['cast'] = dict(n=name, t=e['n'], need=c - max(0, t), left=max(1, math.ceil(c - max(0, t) - 1e-9)), of=max(1, math.ceil(c)), ns=int(bool(k.get('nostop') or u.get('nostop') or u['x'].get('ns')))); u['clk'] = 0; s.log is None or s.say(f"{u['n']} begins to cast {name}"); return 0
                s.goes(u, e, name, k, a, n); u['clk'] = t - c - w; u.setdefault('cdt', {})[name] = s.n + 1 - (t - c) + z; return c + w
            if t < w - 1e-9: return None
            s.goes(u, e, name, q, a, n); u['clk'] = t - w
            if q is not k and u.get('falcon') and chance(100 * max(0, s.speed(u) - k.get('acts', 1)) * w): s.bird(u, e)
            return w
        w = 1 / s.speed(u)
        if t < w - 1e-9: return None
        if e['hp'] <= 0 or e['d'] > u['rng']: e = next((z for z in s.up(s.E) if z['d'] <= u['rng']), None)
        if not e: return None
        a = s.arrow(u, 1) if u.get('bow') else None
        if u.get('bow') and not a: s.log is None or s.say(f"{u['n']} has no arrows"); u['clk'] = 0; return 0
        if a: a[1] -= 1
        s.strike(u, e, 100, a, name='', crit=True) and s.bird(u, e); u['clk'] = t - w; return w
    def goes(s, u, e, name, k, a, n):
        if k.get('brk') and not k.get('p'):
            u['sp'] -= s.cost(u, k)
            if e.get('cast'): s.disturb(u, e, name, k) if e['cast']['ns'] else s.broken(e, name)
        else: s.use(u, e, name, k, a, n)
    def fire(s, u):
        """the turn of somebody who is casting: it goes off when its time is over"""
        c = u['cast']
        if c['need'] > u['clk'] + 1e-9: c['need'] -= max(0, u['clk']); c['left'] = max(1, math.ceil(c['need'] - 1e-9)); u['clk'] = min(0, u['clk']); s.log is None or s.say(f"{u['n']} is still casting {c['n']}"); return
        u['clk'] -= c['need']; u.pop('cast'); k = u['sk'][c['n']]; e = next((x for x in s.up(s.E) if x['n'] == c['t']), None) or min(s.up(s.E), key=lambda x: x['d'], default=None)
        if not e or u['sp'] < s.cost(u, k): return
        n = k.get('ar', k.get('n', 1)) if u.get('bow') else 0; s.goes(u, e, c['n'], k, s.arrow(u, n) if n else None, n); f, w, z = s.times(u, k); w = z if w < z < w + .2 else w; u.setdefault('cdt', {})[c['n']] = s.n + 1 - u['clk'] + z; u['clk'] -= w
    def cool(s, u, name, k):  # the cooldown of a skill begins when it goes off
        if s.on and k.get('cd'): u.setdefault('cdn', {})[name] = max(1, k['cd'] + u['x'].get('cool', 0)) + 1
    def casts(s, u, k): return max(0, k['cast'] - u['x'].get('quick', 0)) if s.on and k.get('cast') and not u.get('now') else 0
    def begin(s, u, name, k, t=''):
        """in a running round a skill with `cast` only starts here and goes off at the beginning of her turn, that many rounds later, before she acts. False = it goes off at once"""
        c = s.casts(u, k)
        if not c: return False
        if 'silence' in u['ail']: s.log is None or s.say(f"{u['n']} can't cast {name} (silence)"); return True
        u['cast'] = dict(n=name, t=t, left=c, of=c, ns=int(bool(k.get('nostop') or u.get('nostop') or u['x'].get('ns')))); s.log is None or s.say(f"{u['n']} begins to cast {name}, it goes off in round {s.n + c}")
        if u.get('fc') and s.up(s.E): s.normals(u, min(s.up(s.E), key=lambda x: x['d']), u['x']['aps'])  # Free Cast
        return True
    def broken(s, u, why):
        c = u.pop('cast'); s.stops += 1; s.log is None or s.say(f"{u['n']}: {c['n']} is stopped ({why})")
    def worth(s, u, k):
        """(what a cast is worth against the same thing without one, its rounds): less when it takes several rounds and when somebody may stop it"""
        c = s.casts(u, k)
        if not c: return 1, 0
        ok = 1
        if not (k.get('nostop') or u.get('nostop') or u['x'].get('ns')):
            n = len([w for w in s.up(s.A) if w.get('r') != 'support']) or 1
            for e in s.up(s.E):
                if e.get('t') not in (None, u['n']) or any(q in e['ail'] for q in STOPS): continue
                step = 0 if 'root' in e['ail'] else 5 if 'slow' in e['ail'] else e['step']
                for i in range(1, c + 1):
                    if e['d'] - step * i <= e['rng']: ok *= (1 - s.hitc(e, u) / 100 / (1 if e.get('t') else n)) ** e['x']['aps']
            ok = 1 - (1 - ok) * (1 - u.get('fc', 0) / 100)
        return ok / c, c
    def strike(s, u, e, pc, a=None, k=None, b=None, mag=0, name='', crit=False):
        """one hit with dice"""
        k = k or {}
        if e['hp'] <= 0: return 0
        misc = bool(k.get('flat')); close = u['rng'] <= 5 and not mag and not misc  # three kinds: weapon, magic, and falcon or trap, which no guard stops
        if u['ally'] and e.get('pneu') and not mag and not misc and not close: s.log is None or s.say(f"Pneuma: {u['n']}{name} flies past {e['n']}"); return 0
        if not mag and not misc:
            if e.get('wall') and close:
                e['wall']['hits'] -= 1; s.log is None or s.say(f"The wall stops {u['n']}{name} ({e['wall']['hits']} left)"); (e['wall']['hits'] <= 0) and e.pop('wall'); return 0
            for q, w in (('Dodge', 'dodges'), ('Block', 'blocks')):
                if s.fx(e, q) and chance(s.fx(e, q)): s.log is None or s.say(f"{e['n']} {w} {u['n']}{name}"); return 0
        ct = u['x'].get('tag', {}).get('Crit') if crit else None
        cr = crit and chance(u['x']['crit'] + (sum(z for w, z in ct.items() if suits(w, e, e['x']['el'], u, 0, u['lv'])) if ct else 0))
        sure = k.get('sure') or k.get('flat') or u.get('first') and b is None and s.once(u, 'first') or b is None and s.sureb(u)
        if not cr and not mag and not sure and not chance(s.hitc(u, e, k.get('hx', 1), k.get('top', 95))): s.log is None or s.say(f"{u['n']}{name} misses {e['n']}"); return 0
        if cr:
            sv = e['x']['hd'], e['x']['sd']; e['x']['hd'] = e['x']['sd'] = 0; v = s.raw(u, e, pc, a, k.get('el'), 0, b) * 1.4 * (100 + s.fx(u, 'CritDmg%')) / 100; e['x']['hd'], e['x']['sd'] = sv
        else: v = s.val(u, e, k, a, b) if k.get('flat') else s.raw(u, e, pc, a, k.get('el'), mag, b)
        if v == 0: s.log is None or s.say(f"{u['n']}{name} does nothing to {e['n']}"); return 0
        if u['ally']:
            q = 100 + s.fx(u, 'Dmg%')
            if s.fx(u, 'First%') and u['n'] not in e.setdefault('hitby', []): e['hitby'].append(u['n']); q += s.fx(u, 'First%')
            v *= q / 100 * (e.pop('mark', 1) if not e['ally'] else 1)
        else: v *= (100 - s.fx(e, 'Less%')) / 100
        if u['ally'] and b is None and e.get('burn') and s.sparkb(u) and u['spark'].get('hot'): v *= 1 + u['spark']['hot'] / 100  # `hot`: boosted hits on what burns
        if k.get('rip') and u.pop('rip', 0): v *= 1 + k['rip'] / 100  # `rip`: this skill does more within 2 rounds after a guarded hit
        if e.get('prot'): v *= 1 - e['prot'] / 100
        if 'big' in e: v *= (1 + e['big'].get('back', 0) / 100 if e.get('quiet') else 1) * (e['big']['shell'].get('to', 33) / 100 if e.get('shut') else 1)
        v = max(1, int(v * R.uniform(.9, 1.1)))
        if e.get('guard') and not misc: v = max(1, int(v * e.pop('guard') / 100)); e['rip'] = 3
        if e.get('ward') and not misc and s.once(e, 'ward'): v = max(1, int(v * e['ward'] / 100))
        c = next((w for w in s.up(s.A) if w['n'] == e['cover']['by'] and w is not e), None) if e['ally'] and e.get('cover') else None
        if c: s.log is None or s.say(f"{c['n']} takes the hit for {e['n']}"); e = c
        v = s.hurt(u, e, v, name + (' CRIT' if cr else ''), mag or misc)
        if c: return 0
        if v and not mag and not misc and u['hp'] > 0:
            for w, z in (u['x'].get('tag') or {}).get('Drain', {}).items():
                if chance(int(w)): u['hp'] = min(u['x']['mhp'], u['hp'] + v * z // 100)
            for w, z in (u['x'].get('tag') or {}).get('DrainSP', {}).items():
                if chance(int(w) / (2 if k.get('half') else 1)): u['sp'] = min(u['x']['msp'], u['sp'] + z)
        if v and not mag and not misc and b is None:
            for q, z in (('Inflict', e), ('Thorn', u)):
                for st, pc in ((u if q == 'Inflict' else e)['x'].get('tag') or {}).get(q, {}).items():
                    if z['hp'] > 0 and not z['ally'] and not (z['boss'] and (st in STOPS or st in ('root', 'slow'))) and chance(pc / (2 if k.get('half') else 1)): z['ail'][st] = max(z['ail'].get(st, 0), ROUNDS[st] + (st not in STOPS)); s.log is None or s.say(f"{z['n']}: {st}")
        if v and close and s.fx(e, 'Reflect') and u['hp'] > 0: s.hurt(e, u, max(1, v * s.fx(e, 'Reflect') // 100), ' Reflect')
        if s.sparkb(u) and u['spark'].get('burn') and e['hp'] > 0 and b is None: 
            f = max(1, v * (2 if k.get('half') else 1) * u['spark']['burn'] // 100); q = u['spark']
            if q.get('stack'): e['burns'] = ((e.get('burns') or []) if e.get('burn') else [])[-(q['stack'] - 1):] + [f]; f = sum(e['burns'])  # `stack`: the last burns add up
            e['burn'] = [f, 3]
            if q.get('spread'):  # `spread`: `many` more enemies within so many steps catch fire
                o = sorted([x for x in s.up(s.E) if x is not e and abs(x['d'] - e['d']) <= q['spread']], key=lambda x: (x.get('burn') or [0])[0])[:q.get('many', 1)]
                for x in o: x['burn'] = [max(f, (x.get('burn') or [0])[0]), 3]
                if o: s.log is None or s.say(f"{', '.join(x['n'] for x in o)}: fire")
        for st in STOPS if k else ():
            if k.get(st) and e['hp'] > 0 and not e['boss'] if not e['ally'] else False:
                if chance(k[st]): e['ail'][st] = k.get('rd', 1); s.log is None or s.say(f"{e['n']}: {st}")
        return v
    def hurt(s, u, e, v, name='', other=0):
        """takes HP away, a barrier first; gives back what really went through"""
        q = e.get('bar') if u else None
        if q:
            g = min(v, q['hp']); q['hp'] -= g; q['hits'] -= 1; go = other and q.get('phys'); v -= 0 if go else g  # a barrier against weapons wears off by magic and the falcon too, but doesn't stop them
            s.log is None or s.say(f"The barrier of {e['n']} takes {g}" + (f" ({q['hp']} left)" if q['hp'] > 0 and q['hits'] > 0 else ' and breaks'))
            if q['hp'] <= 0 or q['hits'] <= 0: del e['bar']
            if v <= 0: return 0
        if e['ally'] and e['hp'] - v <= 0:
            for w in s.A:
                m = w.get('memory', {})
                if m.get('on', 0) > 0 and apart(e, w) > m.get('near', 10): s.log is None or s.say(f"{e['n']} is {apart(e, w)} steps away from the memory, too far"); continue
                if m.get('on', 0) > 0:
                    m['took'] = m.get('took', 0) + 1; gone = m['took'] >= m.get('hits', 1); m['on'] = 0 if gone else m['on']
                    s.log is None or s.say(f"The memory takes the hit of {v} for {e['n']}" + (' and is gone' if gone else f" ({m['hits'] - m['took']} more)"))
                    if m.get('mend'): e['hp'] = min(e['x']['mhp'], e['hp'] + e['x']['mhp'] * m['mend'] // 100)
                    return v
        e['hp'] -= v; e['ail'].pop('sleep', None)
        if 'big' in e and e['hp'] > 0: s.stage(e)
        if e.get('cast') and u and (e['hp'] <= 0 or not e['cast']['ns'] and not (e.get('fc') and chance(e['fc']))): s.broken(e, 'a hit')
        if e['ally']: e['took'] = e.get('took', 0) + v
        else: e.setdefault('t', u['n'] if u else None)
        s.log is None or s.say(f"{u['n'] if u else 'Burn'}{name} -> {e['n']} {v}" + (f" ({max(0, e['hp'])}/{e['x']['mhp']})"))
        if e['hp'] <= 0:
            e['hp'] = 0
            if e['ally']: s.log is None or s.say(f"{e['n']} HAS FALLEN"); return v
            e.get('kid') or s.killed.append(e); s.log is None or s.say(f"{e['n']} is dead")
            if u and u.get('ksp'): u['sp'] = min(u['x']['msp'], u['sp'] + u['ksp'])
            if u and u.get('khp'): u['hp'] = min(u['x']['mhp'], u['hp'] + u['khp'])
            if u and (u['x'].get('tag') or {}).get('SP'): u['sp'] = min(u['x']['msp'], u['sp'] + sum(z for w, z in u['x']['tag']['SP'].items() if suits(w, e, e['x']['el'], u, 0, u['lv'])))
            for w in s.A:
                sp = w.get('spark', {})
                if sp.get('on', 0) > 0 and sp['tot'] < 6: sp['on'] += 1; sp['tot'] += 1
            if e.get('burn') and any(w.get('spark', {}).get('jump') for w in s.A):
                o = [x for x in s.up(s.E) if abs(x['d'] - e['d']) <= max(3, *(w['spark'].get('reach', 3) for w in s.A if w.get('spark')))]
                if o: o[0]['burn'] = e['burn']; s.log is None or s.say(f"The burn jumps to {o[0]['n']}")
        return v
    def stage(s, e):
        """what a big monster does once when its HP falls below a line: `shell` {at, rd, to} = only `to` percent of the damage for rd rounds, `call` {at, row, n, d} = helpers"""
        g = e['big']
        for w in ('shell', 'call'):
            q = g.get(w)
            if q and not q.get('done') and e['hp'] <= e['x']['mhp'] * q.get('at', 50) / 100:
                q['done'] = 1
                if w == 'shell': e['shut'] = q.get('rd', 2) + 1; s.log is None or s.say(f"{e['n']} CLOSES ITS SHELL for {q.get('rd', 2)} rounds: {q.get('to', 33)}% of the damage")
                else:
                    for i in range(q.get('n', 1)): m = mob(q['row']); m['n'] += ' ' + chr(65 + i); m['d'] = q.get('d', 10); s.E.append(m)
                    s.log is None or s.say(f"{e['n']} CALLS {q.get('n', 1)} {m['kind']}")
    def heal(s, u, t, k):
        if s.on and k.get('cast') and s.begin(u, next(n for n, q in u['sk'].items() if q is k), k, t['n']): return
        u.setdefault('clk', 1); half = not k.get('cast'); c = s.cost(u, k) / (2 if half else 1); u['clk'] = u.get('clk', 1) - (.5 if half else 1)
        if t['hp'] <= 0: s.log is None or s.say(f"{t['n']} is down, a heal does nothing"); return
        lv = k.get('hl'); v = (u['x']['L'] + u['x']['s']['INT']) // 8 * (12 + 8 * (lv - 1)) if lv else k['heal']
        v = v / 2 if half else v; v = int(v * (100 + s.fx(u, 'Heal%')) / 100)
        v = boost(v, s.sparkb(u) or (s.warmth(u) if s.hearth else 0)); u['sp'] -= c; s.heals += 1
        if t['ally'] and k.get('over') and t['hp'] + v > t['x']['mhp']:  # what is too much becomes a small barrier
            q = min(int(t['hp'] + v - t['x']['mhp']), t['x']['mhp'] * k['over'] // 100)
            if q > t.get('bar', {}).get('hp', 0): t['bar'] = dict(hp=q, hits=99, left=k.get('ord', 3) + 1)
        if t['ally']: t['hp'] = min(t['x']['mhp'], t['hp'] + v); s.log is None or s.say(f"{u['n']} heals {t['n']} +{v} ({t['hp']}/{t['x']['mhp']})")
        else: s.hurt(u, t, v // 2, ' Heal')
    def buff(s, u, t, name, k):
        if s.on and k.get('cast') and s.begin(u, name, k, '' if k.get('all') else t[0]['n']): return
        b = s.sparkb(u); u['sp'] -= s.cost(u, k); s.cool(u, name, k); g = k.get('song'); new = dict(n=name, v={x: boost(v, b) for x, v in k.get('v', {}).items()}, left=boost(k['rd'], b) + 1)
        if k.get('wel'): new['wel'] = k['wel']
        if g:  # one song of a kind on a person, one song at a time from a singer
            new.update(song=g, by=u['n'])
            for w in s.A: w['buffs'] = [q for q in w['buffs'] if q.get('by') != u['n']]; w['x'] = derive(w)
        for w in t:
            w['buffs'] = [q for q in w['buffs'] if q['n'] != name and not (g and q.get('song') == g)] + [dict(new, v=dict(new['v']))]; w['x'] = derive(w)
        for w in s.A: w['hp'] = min(w['hp'], w['x']['mhp']); w['sp'] = min(w['sp'], w['x']['msp'])
        s.log is None or s.say(f"{u['n']}: {name} on {', '.join(w['n'] for w in t)}")
    KINDS = ('bar', 'wall', 'cover', 'rise', 'mark', 'foe', 'ctl', 'guard')
    def aid(s, u, name, k, t=None, e=None):
        """protecting, raising and weakening: t = the allies meant, e = the enemy meant"""
        if s.on and k.get('cast') and s.begin(u, name, k, e['n'] if e and {'mark', 'foe', 'ctl'} & set(k) else ', '.join(w['n'] for w in t or [u] if w)): return
        s.cool(u, name, k); t = [w for w in t or [u] if w]; b = s.sparkb(u); rd = boost(k.get('rd', 1), b) + 1
        if 'rise' in k:
            w = next((w for w in t if w['hp'] <= 0), None)
            if not w: s.log is None or s.say(f"{name}: nobody lies there"); return
            u['sp'] -= s.cost(u, k); w['ail'] = {}; w.pop('burn', None); w['buffs'] = [q for q in w['buffs'] if q['n'] != 'Weak after a fall'] + ([] if k.get('whole') else [dict(n='Weak after a fall', v={'Stats%': -10}, left=720)]); w['x'] = derive(w); w['hp'] = max(1, min(w['x']['mhp'], w['x']['mhp'] * (100 if k.get('whole') else boost(k['rise'], b)) // 100)); s.log is None or s.say(f"{u['n']}: {w['n']} stands up again ({w['hp']}/{w['x']['mhp']})"); return
        if {'mark', 'foe', 'ctl'} & set(k):
            if not e: return
            if e['d'] > max(u['rng'], k.get('rng', 0), k.get('area', 0)): s.log is None or s.say(f"{e['n']} is too far away for {name}"); return
            u['sp'] -= s.cost(u, k); tg = [x for x in s.up(s.E) if abs(x['d'] - e['d']) <= k['area']] if k.get('area') else [e]
            if 'mark' in k: e['mark'] = k['mark']; s.log is None or s.say(f"{name}: the next hit on {e['n']} counts x{k['mark']}"); return
            for x in tg:
                if x['boss'] and not k.get('boss') or 'ch' in k and not chance(k['ch']): s.log is None or s.say(f"{name}: no effect on {x['n']}"); continue
                if 'ctl' in k: x['ail'][k['ctl']] = k.get('rd', 1); s.log is None or s.say(f"{x['n']}: {k['ctl']}")
                else: s.weaken(x, name, k['foe'], rd if not x['mini'] else rd // 2 + 1)
                if k.get('pull'): x['t'] = u['n']
            for w in s.up(s.A) if k.get('own') else []:
                if w is not u and chance(k['own']): w['ail'][k['ctl']] = k.get('rd', 1); s.log is None or s.say(f"{w['n']}: {k['ctl']} (a friend!)")
            return
        t = [w for w in t if w['hp'] > 0]
        if 'cover' in k: t = [w for w in t if w is not u][:k.get('n', 1)]
        if not t: s.log is None or s.say(f"{name}: nobody to protect"); return
        u['sp'] -= s.cost(u, k)
        for w in t:
            if 'bar' in k:
                q = dict(hp=w['x']['mhp'] * boost(k['bar'], b) // 100, hits=k.get('hits', 99), left=rd, phys=k.get('phys', 0))
                if w.get('bar', {}).get('hp', 0) <= q['hp']: w['bar'] = q  # the bigger one counts
            elif 'wall' in k: w['wall'] = dict(hits=k['wall'], left=rd)
            elif 'guard' in k: w['guard'] = k['guard']  # the next weapon hit does only so many percent
            else: w['cover'] = dict(by=u['n'], left=rd)
        s.log is None or s.say(f"{u['n']}: {name} on {', '.join(w['n'] for w in t)}")
    def weaken(s, e, name, f, left):
        """numbers of an enemy go down for some rounds: Flee, Hit, ATK%, MATK%, DEF%, AGI%, DEX%, aps, slow"""
        old = next((q for q in e.setdefault('deb', []) if q['n'] == name), None)
        if old: old['left'] = left; f = {}
        else:
            x = e['x']; d = {}; add = lambda q, v: d.__setitem__(q, d.get(q, 0) + int(v))
            for q, v in f.items():
                if q == 'Flee': add('flee', v)
                elif q == 'Hit': add('hit', v)
                elif q == 'ATK%': add('atk', x['atk'] * v / 100)
                elif q == 'MATK%': add('matk', x['matk'] * v / 100)
                elif q == 'DEF%': add('hd', x['hd'] * v / 100)
                elif q == 'AGI%': add('flee', x['agi'] * v / 100); add('agi', x['agi'] * v / 100)
                elif q == 'DEX%': add('hit', x['s']['DEX'] * v / 100)
                elif q == 'aps': add('aps', max(v, 1 - x['aps']))
                elif q != 'slow': raise ValueError(f'{name}: unknown field {q}')
            for q, v in d.items(): x[q] += v
            e['deb'].append(dict(n=name, left=left, d=d, slow=f.get('slow', 0)))
        if e['deb'][-1 if not old else e['deb'].index(old)]['slow']: e['ail']['slow'] = left
        s.log is None or s.say(f"{e['n']}: {name}")
    def use(s, u, e, name, k, a, n):
        u['sp'] -= s.cost(u, k); s.cool(u, name, k)
        half = k.get('half')
        if a and n: q = u.get('odd', 0) + n * (half or 1); a[1] -= int(q); u['odd'] = q - int(q)
        tg = [x for x in s.up(s.E) if abs(x['d'] - e['d']) <= k['area']] if k.get('area') else [e]
        for x in tg:
            n0 = k.get('n', 1); i = got = 0
            while i < n0 + (1 if i == n0 and got == n0 and k.get('ex') and chance(k['ex']) else 0):  # ex: chance for one more hit when all of them hit
                i += 1; y = x
                if i > n0 and a and n: q = u.get('odd', 0) + (half or 1); a[1] = max(0, a[1] - int(q)); u['odd'] = q - int(q)
                if x['hp'] <= 0:
                    y = next((z for z in s.up(s.E) if z['d'] <= u['rng']), None) if k.get('fly') else None
                if not y: break
                if half: sv = y['x']['sd'], y['x']['sm']; y['x']['sd'] /= 2; y['x']['sm'] /= 2  # half a use, half of what the armor takes off
                v = s.strike(u, y, k.get('p', 100), a, k, name=' ' + name, mag=k.get('mag', 0)); got += v > 0
                if half: y['x']['sd'], y['x']['sm'] = sv
                if v and y.get('cast') and y['cast']['ns']: s.disturb(u, y, name, k)
                if v and y['hp'] > 0 and y is x:
                    if k.get('push') and not x['still']: d = x['d'] + boost(k['push'], s.sparkb(u)); x['d'] = s.trapped(x, x['d'], d) if s.traps and not x.get('fly') else d
                    if k.get('slow') and not x['boss'] and not x['mini']: x['ail']['slow'] = k['slow'] + 1
    def normals(s, u, e, n):
        for _ in range(n + (1 if chance(u['x']['more']) else 0)):
            if e['hp'] <= 0 or e['d'] > u['rng']: e = next((z for z in s.up(s.E) if z['d'] <= u['rng']), None)
            if not e: return
            a = s.arrow(u, 1) if u.get('bow') else None
            if u.get('bow') and not a: s.log is None or s.say(f"{u['n']} has no arrows"); return
            if a: a[1] -= 1
            s.strike(u, e, 100, a, name='', crit=True) and s.bird(u, e)
    def legs(s, u, exact=0): v = (100 + u['x'].get('walk', 0)) / (20 if 'slow' in u['ail'] else 10); return v if exact else max(1, int(v))  # steps a round
    def pays(s, u, e, L, k):
        """slow monsters are always dragged. One of normal speed (only for whoever walks 25% faster) alone only when standing still would cost more than a quarter of the HP: dragging is safer, but slower"""
        if len(L) > 1 or 'slow' in e['ail'] or e['step'] <= 8: return True
        a = s.arrow(u, 1); q = u['sk'][k] if k else {}
        d = max(max(1, s.raw(u, e, 100, a)) * s.hitc(u, e) * u['x']['aps'], max(1, s.val(u, e, q, a)) * s.hitc(u, e, q.get('hx', 1), q.get('top', 95)) * q.get('n', 1) if k else 0) / 100
        return e['hp'] / max(1, d) * max(1, s.raw(e, u, 100)) * s.hitc(e, u) / 100 * e['x']['aps'] > min(u['x']['mhp'] / 4, u['hp'] / 2)
    def drag(s, u):
        """walk away and shoot: every living enemy ends 10 steps farther off (more for whoever walks faster), but no further shots this round. One time in ten something is in the way"""
        if chance(10): s.log is None or s.say(f"{u['n']} can't step back, something is in the way"); return 0
        for e in s.up(s.E) + s.traps: e['d' if 'd' in e else 'at'] += s.legs(u)
        s.log is None or s.say(f"{u['n']} walks away and shoots"); return 1
    def attack(s, u, e, name=None, last=1):
        """the same thing again and again until the time of the round is over. A buff, a push or something with a cooldown once, then normal attacks. last=0: only once"""
        one = u.pop('one', 0); k = u.get('sk', {}).get(name) if name else None; m = 0; u.setdefault('clk', 1)
        if u.get('now'):  # an old cast without its own times goes off
            n = k.get('ar', k.get('n', 1)) if u.get('bow') else 0; s.use(u, e, name, k, s.arrow(u, n) if n else None, n); u['clk'] = 0; return
        lim = (1 if not k or k.get('acts', 1) > 1 or not s.isquick(k) else 2) if one else 99  # dragging: one shot, or what one attack of a round is worth
        if one: u['clk'] = max(u['clk'], 1)
        while m < lim and u['hp'] > 0 and u['clk'] > 1e-9:
            if e['hp'] <= 0:
                e = min([x for x in s.up(s.E) if x['d'] <= u['rng']], key=lambda x: x['d'], default=None)
                if not e: break
            c = s.one_use(u, e, name)
            if c is None: break
            m += 1
            if u.get('cast') or not last and name: break
            if k and not s.isquick(k) and not k.get('tm') and not k.get('brk') and not one: name = k = None
            if k and k.get('brk') and not e.get('cast'): name = k = None
        if one: u['clk'] = 0
    def bird(s, u, e):
        """the falcon strikes by itself: one roll for every normal attack of its owner that hits (skills don't count), so more attacks bring more strikes"""
        f = u.get('falcon')
        if not f or not s.up(s.E) or not chance(f['p']): return
        y = e if e['hp'] > 0 else min(s.up(s.E), key=lambda x: x['d'])
        for x in [z for z in s.up(s.E) if abs(z['d'] - y['d']) <= f['area']] if f.get('area') else [y]:
            for _ in range(f.get('n', 1)): s.strike(u, x, 100, None, f, name=' ' + f.get('nm', 'Falcon'))
    def lay(s, u, name, k, at=5):
        """a trap on the ground, `at` steps away, ready from the next round on; three at most"""
        if not u.get('tr'): s.log is None or s.say(f"{u['n']} has no trap left"); return False
        if len(s.traps) >= 3: s.log is None or s.say('three traps lie already'); return False
        u['sp'] -= s.cost(u, k); u['tr'] -= 1; s.traps.append(dict(n=name, by=u['n'], at=max(1, min(5, at)), r=s.n, b=s.sparkb(u))); s.log is None or s.say(f"{u['n']} lays {name} ({s.traps[-1]['at']} steps away)"); return True
    def trapped(s, e, d0, d1):
        """e walks (or is pushed) from d0 to d1: the traps on its way go off. Gives back where it stands"""
        for z in sorted([z for z in s.traps if (d1 <= z['at'] < d0 or d0 < z['at'] <= d1) and s.n > z['r']], key=lambda z: abs(z['at'] - d0)):
            u = next(w for w in s.A if w['n'] == z['by']); k = dict(u['sk'][z['n']], sure=1); e['d'] = z['at']; s.traps.remove(z); s.log is None or s.say(f"{e['n']} steps into {z['n']}")
            if k.get('keep'): u['tr'] += 1
            if k.get('root'):
                if e['boss']: s.log is None or s.say(f"{e['n']} tears it apart"); continue
                e['ail']['root'] = 1 + (max(1, k['root'] // 2) if e['mini'] else k['root'])
            if k.get('p') or k.get('flat'):
                for x in [x for x in s.up(s.E) if x is e or z['at'] - k.get('area', 0) <= x['d'] and x['d'] - x['step'] / 2 <= z['at'] + k.get('area', 0)]: s.strike(u, x, k.get('p', 100), None, k, b=z['b'], name=' ' + z['n'])
            if e['hp'] <= 0 or k.get('root') or any(e['ail'].get(q) for q in STOPS): return e['d']
        return d1
    def best(s, u, e):
        """the single target skill that helps most now, or None for a normal attack"""
        if 'silence' in u['ail']: return None
        a = s.arrow(u, 1) if u.get('bow') else None
        nor = max(1, s.raw(u, e, 100, a)) * u['x']['aps']
        if nor * .9 * min(1, max(0, u.get('clk', 1))) >= e['hp']: return None
        top = nor; r = None
        for n, k in u.get('sk', {}).items():
            if not (k.get('p') or k.get('flat')) or k.get('trap') or k.get('manual') or u['sp'] - s.cost(u, k) < (0 if u['hp'] < u['x']['mhp'] / 2 else u.get('keep', s.res)) * u['x']['msp'] or not s.spare(u, k) or k.get('cd') and u.get('cdn', {}).get(n, 0) > 0: continue
            q = k.get('acts', 1); w = max(1, s.val(u, e, k, a)) * k.get('n', 1)
            if q > u['x']['aps'] and s.on == 9: continue
            if not s.free(u, n): continue
            if 'top' in k and not s.sureb(u): w *= s.hitc(u, e, k.get('hx', 1), k['top']) / s.hitc(u, e)
            if k.get('tm'):
                c, z, y = s.times(u, k); v = w / max(.05, c + z) * (s.worth(u, dict(k, cast=1))[0] if c > .6 else 1)
                if v > top * 1.02: top = v; r = n
                continue
            f, c = s.worth(u, k) if k.get('cast') else (1, 0)
            v = w + nor * (1 - q / max(q, u['x']['aps'])) if not c else w * f + (nor if u.get('fc') else 0)
            if v > top * 1.02: top = v; r = n
        return r
    def wide(s, u, L, e, k):
        """the area skill that takes more HP from the whole group than the best move against one, or None"""
        if 'silence' in u['ail']: return None
        a = s.arrow(u, 1) if u.get('bow') else None; q = u.get('sk', {}).get(k) or {}
        top = 1.1 * min(e['hp'], max(1, s.val(u, e, q, a)) * q.get('n', 1)) * (s.worth(u, q)[0] if q.get('cast') else 1); r = None
        for n, k in u.get('sk', {}).items():
            if not k.get('area') or k.get('trap') or not (k.get('p') or k.get('flat')) or k.get('manual') == 2 or u['sp'] - s.cost(u, k) < (0 if u['hp'] < u['x']['mhp'] / 2 else u.get('keep', s.res)) * u['x']['msp'] or not s.spare(u, k) or k.get('cd') and u.get('cdn', {}).get(n, 0) > 0: continue
            a = s.arrow(u, k.get('ar', k.get('n', 1))) if u.get('bow') else None
            if u.get('bow') and not a: continue
            far = max(u['rng'], k.get('rng', 0)); ar = k['area']; m = k.get('n', 1) * (s.worth(u, k)[0] if k.get('cast') else 1); W = [(x['d'], min(x['hp'], max(1, s.val(u, x, k, a)) * m)) for x in L]
            for t in L:
                if t['d'] > far: continue
                d = t['d']; v = sum(q for z, q in W if abs(z - d) <= ar)
                if v > top: top = v; r = n, t
        return r
    def help(s, u):
        """a supporter with nothing to heal: holy ground when several are hurt, then protect, weaken, mark. Half of the SP stays back for heals"""
        L = s.up(s.E); f = [w for w in s.up(s.A) if w.get('r') != 'support']
        if not L or not f: return
        cd = u.setdefault('cdn', {})
        def hit(w): return sum(max(0, s.raw(e, w, 100)) * s.hitc(e, w) / 100 * e['x']['aps'] for e in L if e.get('t') in (None, w['n'])) / w['x']['mhp']
        for n, k in u.get('sk', {}).items():
            if k.get('manual') or u['sp'] - s.cost(u, k) < u['x']['msp'] / 2 or cd.get(n, 0) > 0: continue
            if k.get('use') == 'hurt':
                if sum(w['hp'] < w['x']['mhp'] * .8 for w in f) >= min(2, len(f)) and not any(q['n'] == n for q in f[0]['buffs']): s.buff(u, s.up(s.A) if k.get('all') else [min(f, key=lambda w: w['hp'] / w['x']['mhp'])], n, k); return
            elif 'bar' in k or 'wall' in k:
                w = max(f, key=hit)
                if not (w.get('bar') or w.get('wall')) and hit(w) > .06: s.aid(u, n, k, [w]); return
            elif 'foe' in k or 'mark' in k:
                e = max(L, key=lambda e: e['hp']); far = e['d'] > max(u['rng'], k.get('rng', 0), k.get('area', 0))
                if far or 'mark' in k and (e.get('mark') or not e['boss'] and e['hp'] < e['x']['mhp'] * .25) or 'foe' in k and (e['boss'] or any(q['n'] == n for q in e.get('deb', [])) or max(map(hit, f)) < .1): continue
                s.aid(u, n, k, None, e); cd[n] = max(cd.get(n, 0), 1); return
    def lasting(s, u):
        """the buffs somebody keeps up in a played fight: [(name, row, for whom)]. A supporter: all her long ones ("me":1 = on herself too). A fighter: "self":1 for himself, "all":1 for everybody. Whoever sings: the first song of the row that nobody before him sings"""
        F = [w for w in s.up(s.A) if w.get('r') != 'support']; sup = u.get('r') == 'support'; out = []; sang = 0
        def song(w): return next((q['song'] for q in w.get('sk', {}).values() if q.get('song') and not q.get('manual')), None)
        for n, k in u.get('sk', {}).items():
            if not (k.get('v') or k.get('wel')) or k.get('manual') or k.get('use') or k.get('rd', 0) < (12 if k.get('all') else 20): continue
            if k.get('song'):
                if sang or any(song(w) == k['song'] for w in s.up(s.A)[:s.up(s.A).index(u)]): continue
                sang = 1
            elif not (sup or k.get('self') or k.get('all')): continue
            out.append((n, k, s.up(s.A) if k.get('all') or k.get('song') else [u] if k.get('self') else sorted(F, key=lambda w: -w['x']['atk']) + ([u] if k.get('me') else [])))
        return out
    def ready(s):
        """before the door is opened: everybody has them already, the first one given is the oldest. Costs no SP, it came back long ago"""
        s.care = 1
        for u in s.up(s.A):
            i = 0
            for n, k, T in s.lasting(u):
                for w in [T] if k.get('all') or k.get('song') else [[w] for w in T]:
                    i += 1
                    for x in w:
                        if any(q['n'] == n for q in x['buffs']): continue
                        full = [x[a] >= x['x'][b] for a, b in (('hp', 'mhp'), ('sp', 'msp'))]
                        x['buffs'].append(dict(n=n, v=dict(k.get('v', {})), left=max(3, k['rd'] - i), **({'wel': k['wel']} if k.get('wel') else {}), **({'song': k['song'], 'by': u['n']} if k.get('song') else {}))); x['x'] = derive(x)
                        for f, a, b in zip(full, ('hp', 'sp'), ('mhp', 'msp')):
                            if f: x[a] = x['x'][b]
    def spare(s, u, k):
        """a fighter saves SP for his own lasting buffs: True when enough comes back until each of them ends"""
        if not s.care or u.get('r') == 'support': return True
        q = sorted((next((b['left'] for b in T[0]['buffs'] if b['n'] == n), 0), s.cost(u, w)) for n, w, T in s.lasting(u) if s.cost(u, w) <= u['x']['msp']); z = 0
        for left, c in q:
            z += c
            if u['sp'] - s.cost(u, k) + max(0, left - 2) * u['x']['spr'] < z: return False
        return True
    def renew(s, u):
        """one buff that is missing or ends within two rounds, as long as the SP for two heals stay"""
        c = min([q['c'] for q in u.get('sk', {}).values() if 'hl' in q or 'heal' in q] or [0])
        for n, k, T in s.lasting(u) if s.care else ():
            w = [x for x in T if next((q['left'] for q in x['buffs'] if q['n'] == n), 0) <= 2]
            if w and u['sp'] - s.cost(u, k) >= 2 * c and not u.get('cdn', {}).get(n, 0) > 0: s.buff(u, T if k.get('all') or k.get('song') else w[:1], n, k); return True
        return False
    def auto(s, u):
        u.setdefault('clk', 1)
        if u.get('r') == 'support':
            if u.get('busy', 1) > 1 and not chance(100 / u['busy']): return  # she walks between several fighters
            for n, k in u.get('sk', {}).items():
                if ('hl' in k or 'heal' in k) and u['sp'] >= s.cost(u, k) and 'silence' not in u['ail']:
                    w = [x for x in s.up(s.A) if x['hp'] < x['x']['mhp'] * u.get('at', .65)]
                    while w and u['clk'] >= .5 - 1e-9 and u['sp'] >= s.cost(u, k) / 2:
                        s.heal(u, min(w, key=lambda x: x['hp'] / x['x']['mhp']), k); w = [x for x in s.up(s.A) if x['hp'] < x['x']['mhp'] * max(.85, u.get('at', .65))]
                        if u.get('cast'): return
                    if u['clk'] < .5 - 1e-9: return
            z = s.breaker(u) if any(x.get('cast') for x in s.E) else None
            while z and s.one_use(u, z[1], z[0]) and u['clk'] > 1e-9: z = s.breaker(u)
            while 'silence' not in u['ail'] and u['clk'] >= .5 - 1e-9:
                if not s.renew(u): s.help(u); u['clk'] = min(u['clk'], 0); break
                u['clk'] -= .5
            return
        if u.get('at') and 'silence' not in u['ail']:  # a fighter who can heal does it in need
            k = next((k for k in u.get('sk', {}).values() if 'hl' in k or 'heal' in k), None); w = [x for x in s.up(s.A) if x['hp'] < x['x']['mhp'] * u['at']]
            if k and w and u['sp'] >= s.cost(u, k): s.heal(u, min(w, key=lambda x: x['hp'] / x['x']['mhp']), k); w = None
        if 'silence' not in u['ail'] and u['clk'] >= .5 and s.renew(u): u['clk'] -= .5
        L = s.up(s.E)
        if L:
            e = min(L, key=lambda x: (x['d'] > u['rng'], x['hp'] if x['d'] <= u['rng'] else x['d'])); k = s.best(u, e); w = s.wide(u, L, e, k) if s.wide_ok and len(L) > 1 else None
            near = min(L, key=lambda x: x['d'])
            if s.kite and u.get('bow') and e['d'] <= u['rng'] - s.legs(u) and all(s.legs(u, 1) >= 1.25 * (5 if 'slow' in x['ail'] else x['step']) and x['rng'] <= 5 for x in L) and near['d'] - near['step'] <= near['rng'] and not {'slow', 'root'} & set(u['ail']) and all(v is u or v.get('bow') or v.get('r') == 'support' for v in s.up(s.A)):
                if (near['hp'] > max(1, s.raw(u, near, 100, s.arrow(u, 1))) * u['x']['aps'] or len(L) > 1) and s.pays(u, near, L, k): u['one'] = s.drag(u)
            if u.get('one'): s.attack(u, *((w[1], w[0]) if w else (e, k))); u.pop('one', 0); return
            alive = len(s.killed)
            for _ in range(40):
                z = s.breaker(u) if any(x.get('cast') for x in s.E) else None
                if z: k, e, w = z[0], z[1], None
                m = s.one_use(u, w[1] if w else e, w[0] if w else k)
                if m is None and (w or k): m = s.one_use(u, e, None) if not z else None  # no time for the skill, but for a shot
                L = [x for x in s.up(s.E) if x['d'] <= max([u['rng']] + [q.get('rng', 0) for q in u.get('sk', {}).values() if q.get('p')])]
                if m is None or not L or u.get('cast') or u['hp'] <= 0 or u['clk'] <= 1e-9: break
                if e['hp'] > 0 and len(s.killed) == alive and not z and (not k or u['sp'] >= s.cost(u, u['sk'][k])): continue  # nothing has changed: the same again
                alive = len(s.killed); e = min(L, key=lambda x: x['hp']); k = s.best(u, e); w = s.wide(u, L, e, k) if s.wide_ok and len(L) > 1 else None
    def order(s, u, o):
        """'Skill>A', 'shoot>A', 'wait', 'back 10', 'Heal>Name'"""
        u.setdefault('clk', 1)
        if ' + ' in o:  # 'Arrow Shower>A + Double Strafe>B': in this order, the last one until the time is over
            P = [q.strip() for q in o.split(' + ')]
            for i, q in enumerate(P):
                if u['clk'] <= 1e-9 or u['hp'] <= 0 or u.get('cast'): return
                u['once'] = i < len(P) - 1; s.order(u, q); u.pop('once', 0)
            return
        name, _, t = o.partition('>'); name = name.strip(); t = t.strip()
        if name.startswith('drag'):  # 'drag>A' or 'drag Arrow Shower>A'
            if not u.get('bow'): s.log is None or s.say(f"{u['n']} can't do that without a bow")
            elif {'slow', 'root'} & set(u['ail']): s.log is None or s.say(f"{u['n']} can't walk away now")
            else: u['one'] = s.drag(u)
            name = name[4:].strip() or 'shoot'
        if name in ('wait', '') and s.care and u.get('r') == 'support': s.auto(u); return  # a supporter who has no order of her own looks after heals and buffs
        if name in ('wait', '', 'still'): return
        if name.startswith('back'):
            g = int((name.split() + ['10'])[1])
            for e in s.up(s.E): e['d'] += g
            for z in s.traps: z['at'] += g
            s.log is None or s.say(f"{u['n']} steps back {g}"); return
        k = u.get('sk', {}).get(name); al = {w['n']: w for w in s.A}; en = {e['n']: e for e in s.E}; en.update({e['n'].split()[-1]: e for e in s.E if len(s.E) > 1})
        if k and s.cost(u, k) > u['sp']: s.log is None or s.say(f"{u['n']} has not enough SP for {name}"); return
        if k and s.on and u.get('cdn', {}).get(name, 0) > 0: s.log is None or s.say(f"{u['n']}: {name} is not ready yet"); return
        if k and ('hl' in k or 'heal' in k):
            for _ in range(1 if u.get('once') or k.get('cast') else 9):
                if u['clk'] < .5 - 1e-9 or u['sp'] < s.cost(u, k) / 2: break
                s.heal(u, al.get(t) or en.get(t) or u, k)
            return
        if k and ('v' in k or 'wel' in k):
            if u['clk'] >= .5 - 1e-9: s.buff(u, s.up(s.A) if k.get('all') else [al.get(t) or u], name, k); u['clk'] -= .5
            return
        if k and k.get('trap'):  # 'Trap', 'Trap>4' or 'Trap>5,4,3': up to three in one action
            for q in ([int(x) for x in t.replace(' ', '').split(',') if x.isdigit()] or [5])[:3]:
                if u['sp'] < s.cost(u, k) or not s.lay(u, name, k, q): break
            return
        if k and set(k) & set(s.KINDS):
            to = [al[x.strip()] for x in t.split(',') if x.strip() in al] or ([w for w in s.up(s.A) if w is not u] if 'cover' in k else [w for w in s.A if w['hp'] <= 0] if 'rise' in k else [u])
            s.aid(u, name, k, to, en.get(t) if en.get(t, {}).get('hp', 0) > 0 else min(s.up(s.E), key=lambda x: x['d'], default=None)); return
        e = en.get(t) or min(s.up(s.E), key=lambda x: x['d'], default=None)
        if e and e['hp'] <= 0: e = min(s.up(s.E), key=lambda x: x['d'], default=None)
        if e: s.attack(u, e, name if k else None, not u.get('once'))
        u.pop('one', 0)
    def gap(s, e, w):
        """steps between a monster and somebody: whoever fights close stands beside it"""
        if w is not s.A[0] and 'pos' not in w and not w.get('bow') and w.get('r') != 'support': return min(2, e['d'])
        return abs(e['d'] - (0 if w is s.A[0] else w.get('pos', 3)))
    def pick(s, e, t, far):
        """which of its own skills a monster uses now: by its chance, its pause, its HP, and only near or only from afar as in the original"""
        L = [k for k in e['mv'] if k.get('auto') and 'call' not in k and 'up' not in k and 'fx' not in k and 'prot' not in k and 'heal' not in k and 'pneu' not in k]
        if not L or 'silence' in e['ail'] and (L := [k for k in L if not k.get('mag')]) == []: return None
        g = s.gap(e, t); R.shuffle(L)
        for k in L:
            if s.n < e.get('mcd', {}).get(k['n'], 0) or k.get('w') == ('near' if far else 'far') or k.get('hp', 100) < 100 * e['hp'] / e['x']['mhp']: continue
            if 'leap' in k and (not far or 'root' in e['ail']) or far and 'leap' not in k and max(k.get('rng', 0), k.get('near', 0)) < g or 'by' in k and (k['by'] == 'far') != (t['rng'] > 5): continue
            if chance(k['p']): e.setdefault('mcd', {})[k['n']] = s.n + k['cd']; return k
        return None
    def selfish(s, e):
        """what a monster does for itself besides its attacks: heal, get stronger, guard, call helpers"""
        for k in e['mv']:
            if not k.get('auto') or not ('call' in k or 'up' in k or 'fx' in k or 'prot' in k or 'heal' in k or 'pneu' in k): continue
            if s.n < e.get('mcd', {}).get(k['n'], 0) or k.get('hp', 100) < 100 * e['hp'] / e['x']['mhp'] or 'silence' in e['ail'] and 'call' not in k: continue
            if 'call' in k:
                L = [x for x in s.up(s.E) if x.get('kid') == e['n']]
                if len(L) > k['when'] or not e['boss'] and e.get('calls', 0) >= 2: continue
                e['calls'] = e.get('calls', 0) + 1
                for i in range(k['k'] - len(L)): x = mob({'row': k['call'][i % len(k['call'])], 'mv': [], 'k': 0}); x.update(kid=e['n'], d=e['d'] + 3 + i, exp=[0, 0], drops=[], grp=1); x['n'] += f" {e['calls']}{chr(65 + i)}"; s.E.append(x)
                s.log is None or s.say(f"{e['n']} CALLS HELPERS: {k['k'] - len(L)}")
            elif not chance(k['p']): continue
            elif 'heal' in k: v = e['x']['mhp'] * (1 if e['boss'] else 5 if e['mini'] else 10) // 100; e['hp'] = min(e['x']['mhp'], e['hp'] + v); s.log is None or s.say(f"{e['n']} heals itself +{v}")
            else:
                if any(q[0] == k['n'] for q in e.get('mb', [])): continue
                if 'up' in k: w, v = k['up']; v = v if w == 'aps' else int(e['x']['atk'] * v / 100); e['x'][w] += v; w == 'atk' and e['x'].update(matk=e['x']['matk'] + v)
                elif 'fx' in k: w, v = k['fx']; e['x'].setdefault('fx', {})[w] = v
                else: w, v = ('prot', k['prot']) if 'prot' in k else ('pneu', 1); e[w] = v
                e.setdefault('mb', []).append([k['n'], w, v, k['rd'] + 1]); s.log is None or s.say(f"{e['n']}: {k['n']}, {k['rd']} rounds")
            e.setdefault('mcd', {})[k['n']] = s.n + (max(3, k['cd']) if 'heal' in k else k['cd'])
    def fades(s, e):
        for q in list(e.get('mb', [])):
            q[3] -= 1
            if q[3] > 0: continue
            e['mb'].remove(q); w, v = q[1:3]
            if w in ('atk', 'aps'): e['x'][w] -= v; w == 'atk' and e['x'].update(matk=e['x']['matk'] - v)
            elif w in ('prot', 'pneu'): e.pop(w, None)
            else: e['x']['fx'].pop(w, None)
    def deed(s, e, t, mv, spot=None):
        """one skill of a monster from foes.json, on everybody it reaches"""
        if 'leap' in mv:
            if 'root' not in e['ail']: d = 2; e['d'] = d if not s.traps else s.trapped(e, e['d'], d); s.log is None or s.say(f"{e['n']} stands beside {t['n']} at once ({mv['n']})")
            return
        g = s.gap(e, t) if spot is None else spot
        L = [w for w in s.up(s.A) if s.gap(e, w) <= mv['near']] if 'near' in mv else [w for w in s.up(s.A) if abs(s.gap(e, w) - g) <= mv['gr']] if 'gr' in mv else [t] if t['hp'] > 0 else []
        if not L: s.log is None or s.say(f"{e['n']}: {mv['n']} hits nobody")
        for w in L:
            got = 0; sv = w['x']['hd']
            if mv.get('pierce'): w['x']['hd'] = 0
            for _ in range(mv.get('hits', 1) if mv['x'] else 0): got += s.strike(e, w, mv['x'] * (BOSSX if e['boss'] and not mv.get('big') else 1), name=' ' + mv['n'], k={'el': mv.get('el'), 'sure': mv.get('sure')}, mag=mv.get('mag', 0))
            w['x']['hd'] = sv
            if w['hp'] <= 0 or not (got or not mv['x'] and (mv.get('near') or mv.get('rng') or chance(s.hitc(e, w)))): continue
            a = mv.get('st')
            if a and not chance(w['x']['s']['INT' if a == 'sleep' else 'LUK' if a == 'curse' else 'VIT']) and not chance(w['x'].get('tag', {}).get('Resist', {}).get(a, 0)): w['ail'][a] = max(w['ail'].get(a, 0), mv.get('rd', 1) + (a not in STOPS)); s.log is None or s.say(f"{w['n']}: {a}"); (a in STOPS and w.get('cast')) and s.broken(w, a)
            if mv.get('drain') and got: e['hp'] = min(e['x']['mhp'], e['hp'] + got * mv['drain'] // 100)
            if mv.get('sp'): w['sp'] = max(0, w['sp'] - w['x']['msp'] * mv['sp'] // 100)
            if mv.get('wipe') and w['buffs']: w['buffs'] = [b for b in w['buffs'] if b.get('long')]; w['x'] = derive(w); w['hp'] = min(w['hp'], w['x']['mhp']); s.log is None or s.say(f"{w['n']} loses all buffs")
            if mv.get('br') and not any(b['n'] == mv['n'] for b in w['buffs']): q, v = mv['br']; w['buffs'].append(dict(n=mv['n'], v={q: -int(w['x']['hd' if q == 'DEF' else 'atk'] * v / 100)}, left=4)); w['x'] = derive(w); s.log is None or s.say(f"{w['n']}: {q} -{v}%, 3 rounds")
        if mv.get('push') and t in L: e['d'] += mv['push']
        if mv.get('die'): e['hp'] = 0; s.log is None or s.say(f"{e['n']} is gone")
    def monster(s, e, over):
        L = s.up(s.A)
        if not L or e.get('quiet'): return
        t = next((w for w in L if w['n'] == (over.get('t') or e.get('t'))), None) or R.choice([w for w in L if w.get('r') != 'support'] or L)
        reach = e['rng']; st = 5 if 'slow' in e['ail'] else e['step']; now = e.get('now')
        if over.get('wait'): return
        own = bool(e['mv'] and e['mv'][0].get('auto'))
        if own and now:
            mv = next((m for m in e['mv'] if m['n'] == over.get('mv')), None)
            if mv: s.deed(e, t, mv, e.pop('spot', None))
            return
        if own: s.selfish(e)
        if (e['boss'] or e['mini']) and e['d'] > reach and t is not s.A[0] and s.gap(e, t) <= 2: reach = e['d']  # somebody who fights close holds a big one where it stands
        far = s.pick(e, t, 1) if own and e['d'] > reach else None if own else next((m for m in e['mv'] if m.get('rng', 0) >= e['d'] and (over.get('mv') == m['n'] or chance(m.get('p', 25 if e['mini'] else 10)))), None) if e['d'] > reach and not now else None  # a move that reaches farther than its bite
        if e['d'] > reach and not far and not now:
            if 'root' in e['ail']: return
            d = max(min(reach, e['d']), e['d'] - st); e['d'] = d if not s.traps or e.get('fly') else s.trapped(e, e['d'], d)
            if e['hp'] <= 0 or any(e['ail'].get(q) for q in STOPS): return
            if e['d'] > reach: s.log is None or s.say(f"{e['n']} comes closer ({e['d']} steps)"); return
        for i in range(e['x']['aps']):
            if t['hp'] <= 0 or e['hp'] <= 0: return
            mv = (far or s.pick(e, t, 0) if i == 0 else None) if own else far or next((m for m in e['mv'] if over.get('mv') == m['n']), None) or next((m for m in e['mv'] if chance(m.get('p', 25 if e['mini'] else 10))), None)
            if not mv: s.strike(e, t, 100); continue
            if mv.get('cast') and s.on and not now:
                if 'silence' in e['ail']: continue
                e['cast'] = dict(n=mv['n'], t=t['n'], left=mv['cast'], of=mv['cast'], ns=int(bool(mv.get('nostop') or e['boss'] and not mv.get('stop'))), never=int(bool(mv.get('nostop')))); s.log is None or s.say(f"{e['n']} begins to cast {mv['n']} on {t['n']}, it goes off in round {s.n + mv['cast']}"); e['spot'] = s.gap(e, t); return
            if own:
                s.deed(e, t, mv)
                if far: return
                continue
            got = 0; sv = t['x']['hd']
            if mv.get('pierce'): t['x']['hd'] = 0
            for w in (s.up(s.A) if mv.get('all') else [t]):
                for _ in range(mv.get('hits', 1)): got += s.strike(e, w, mv.get('x', 100), name=' ' + mv['n'], k={'el': mv.get('el')}, mag=mv.get('mag', 0))
            t['x']['hd'] = sv
            a = mv.get('st')
            if got and a and t['hp'] > 0:
                rs = t['x']['s']['INT' if a == 'sleep' else 'LUK' if a == 'curse' else 'VIT']
                if not chance(rs) and not chance(t['x'].get('tag', {}).get('Resist', {}).get(a, 0)): t['ail'][a] = mv.get('rd', 1) + (a not in STOPS); s.log is None or s.say(f"{t['n']}: {a}")
            if mv.get('drain') and e['hp'] > 0: e['hp'] = min(e['x']['mhp'], e['hp'] + int(got * mv['drain'] / 100))
            if mv.get('push'): e['d'] += mv['push']
            if far or now: return
    def recall(s, u, act):
        """the helper shoots every round, also while the hero is stunned or asleep"""
        m = u.get('memory', {})
        if m.get('on', 0) > 0 and s.up(s.E):
            # n = arrows a round, two = each at another enemy when there is one, pure = ignores DEF, sure = can't miss, hits = blows it takes for others, cd = minutes
            # again = a kill lets it shoot once more, once a round; stun = percent, the target loses its next action (not bosses); mend = percent of max HP back for whom it saves
            goal = next((x for x in s.E if x['hp'] > 0 and x['n'] == act.get(u['n'], '').partition('>')[2].strip()), None); hit = []; more = m.get('again', 0)
            for i in range(m.get('n', 1) + more):
                if i >= m.get('n', 1) and not any(x['hp'] <= 0 for x in s.E if x['n'] in hit): break
                L = [x for x in s.up(s.E) if not m.get('two') or x['n'] not in hit] or s.up(s.E)
                if not L: break
                e = goal if goal in L else min(L, key=lambda x: x['d']); hit.append(e['n']); sv = e['x']['hd'], e['x']['sd']
                if m.get('pure'): e['x']['hd'] = e['x']['sd'] = 0
                a = max([a for a in u.get('ar', []) if a[1] > 0] or [['', 0, '', 0]], key=lambda a: s.raw(u, e, m['p'], a, None, 0, 0)); g = dict(u, n='Memory'); s.strike(g, e, m['p'], a, {q: m[q] for q in ('sure', 'stun') if m.get(q)} or None, b=0)
                if m.get('pure'): e['x']['hd'], e['x']['sd'] = sv
    def round(s, act=None, quick=None, over=None, spark=None, memory=None):
        s.n += 1; s.on = 1; act = act or {}; over = over or {}
        for e in s.up(s.E):
            g = e.get('big')
            if not g: continue
            # asleep = so many rounds at the start, away {every, rd} = something pulls it away again and again; in both nobody is hit, and `back` percent more damage to it
            z = g.get('asleep', 0); g['asleep'] = max(0, z - 1); w = g.get('away'); g['cnt'] = g.get('cnt', 0) + (1 if not z and w else 0)
            e['quiet'] = int(bool(z or w and g['cnt'] >= w.get('every', 8) and g['cnt'] % w.get('every', 8) < w.get('rd', 2)))
            if e['quiet']: s.log is None or s.say(f"{e['n']} " + ('is still asleep' if z else 'runs after the noise'))
        for u in s.up(s.A):
            u['hp'] = min(u['x']['mhp'], u['hp'] + u['x']['hpr']); u['sp'] = min(u['x']['msp'], u['sp'] + u['x']['spr'])
            if spark == u['n']: ignite(u); s.log is None or s.say(f"{u['n']}: Spark")
            if memory == u['n']: u['memory'].update(on=u['memory']['rd'], left=u['memory'].get('cd', 120), took=0); s.log is None or s.say('Memory stands beside ' + u['n'])
            q = (quick or {}).get(u['n'])
            if q:
                if q.get('hp'): v = int(q['hp'] * (100 + 2 * u['x']['s']['VIT']) / 100 * (100 + s.fx(u, 'Item%')) / 100); v = boost(v, s.sparkb(u)); u['hp'] = min(u['x']['mhp'], u['hp'] + v); s.log is None or s.say(f"{u['n']} uses {q['n']} +{v} HP")
                if q.get('sp'): v = int(q['sp'] * (100 + u['x']['s']['INT']) / 100 * (100 + s.fx(u, 'ItemSP%')) / 100); v = boost(v, s.sparkb(u)); u['sp'] = min(u['x']['msp'], u['sp'] + v); s.log is None or s.say(f"{u['n']} uses {q['n']} +{v} SP")
                for c in q.get('cure', []): u['ail'].pop(c, None)
                if q.get('v') or q.get('wel'):  # a potion, scroll or candy that works for `rd` rounds; a boost makes it last longer and give more HP and SP back
                    b = s.sparkb(u); u['buffs'] = [w for w in u['buffs'] if w['n'] != q['n']] + [dict(n=q['n'], v={x: boost(v, b) if x in ('Regen%', 'HPr', 'SPr') else v for x, v in q.get('v', {}).items()}, left=boost(q.get('rd', 1), b), **({'wel': q['wel']} if q.get('wel') else {}))]; u['x'] = derive(u); s.log is None or s.say(f"{u['n']} uses {q['n']}")
                if q.get('more'): drink(u, dict(q, h=q.get('h', 2) * (100 + s.sparkb(u)) / 100)); s.log is None or s.say(f"{u['n']} drinks {q['n']}")
        for u in sorted(s.up(s.A) + s.up(s.E), key=lambda x: (-x['x']['agi'], not x['ally'])):
            if u['hp'] <= 0: continue
            z = next((q for q in STOPS if u['ail'].get(q)), None)
            if z:
                u['ail'][z] -= 1; s.log is None or s.say(f"{u['n']} can't act ({z})")
                if u['ail'][z] <= 0: del u['ail'][z]
                if u.get('cast'): s.broken(u, z)
                if u['ally']: s.recall(u, act)
                continue
            if u['ally']: u['clk'] = 1 + max(-3, min(.6, u['clk'] if 'clk' in u else R.uniform(0, .45)))
            c = u.get('cast')
            if c and 'need' in c:
                if act.get(u['n'], 'wait').partition('>')[0].strip() not in ('wait', '', c['n']): u.pop('cast'); c = None
                else:
                    s.fire(u); s.recall(u, act)
                    if u.get('cast') or u['clk'] <= 1e-9: continue
                    c = None
            if c and u['ally'] and act.get(u['n'], 'wait').partition('>')[0].strip() not in ('wait', '', c['n']): u.pop('cast'); c = None  # another order: she lets go of it
            if c:
                c['left'] -= 1; z = 'silence' in u['ail']
                if z: s.broken(u, 'silence')
                elif c['left'] <= 0:
                    u.pop('cast'); u['now'] = 1
                    if u['ally']: u['one'] = 1; s.order(u, c['n'] + '>' + c['t']); u.pop('one', None)
                    else: s.monster(u, dict(mv=c['n'], t=c['t']))
                    u.pop('now')
                if z or c['left'] <= 0: c = None
            if not u['ally']:
                if c: s.log is None or s.say(f"{u['n']} is still casting {c['n']}")
                else:
                    for _ in range(u['big'].get('acts', 1) if 'big' in u else 1): s.monster(u, over.get(u['n'], {}))
                continue
            if not s.up(s.E) and u['n'] not in act: continue
            if c: s.log is None or s.say(f"{u['n']} is still casting {c['n']}"); (u.get('fc') and s.up(s.E) and s.normals(u, min(s.up(s.E), key=lambda x: x['d']), u['x']['aps']))
            else: s.order(u, act[u['n']]) if u['n'] in act else s.auto(u)
            s.recall(u, act)
        s.on = 0
        for u in s.A + s.E:
            if u.get('shut'): u['shut'] -= 1
            if u.get('mb'): s.fades(u)
            if u.get('rip'): u['rip'] -= 1
            if u['hp'] <= 0: continue
            if u.get('burn'): v = max(1, int(u['burn'][0] * onto('fire', u))); u['burn'][1] -= 1; s.hurt(None, u, v); (u['burn'][1] <= 0) and u.pop('burn', None)
            if 'poison' in u['ail'] and u['hp'] > 0: s.hurt(None, u, max(1, u['x']['mhp'] // 50), ' (poison)')
            for q in list(u['ail']):
                if q not in STOPS:
                    u['ail'][q] -= 1
                    if u['ail'][q] <= 0: del u['ail'][q]
            if u['ally']:
                q = u.get('spark')
                if q and q.get('on', 0) > 0 and q.get('warm'):  # `warm`: percent of max HP for everybody on that side, each round
                    for w in s.up(s.A): w['hp'] = min(w['x']['mhp'], w['hp'] + w['x']['mhp'] * q['warm'] // 100)
                tick(u, 1); continue
            for q in list(u.get('deb', [])):
                q['left'] -= 1
                if q['left'] <= 0:
                    u['deb'].remove(q)
                    for z, v in q['d'].items(): u['x'][z] -= v
        return s
    def over(s, everybody=0): return not s.up(s.E) or not s.up([u for u in s.A if everybody or u.get('r') != 'support'])

slots = lambda n: re.sub(r'\[(\d)/\d\]', r'[\1]', n)  # 'Pike [2/4]' in a drop list: 2 open slots now, 4 at most
def up(n): q = re.search(r'\[(\d)/(\d)\]', n); return f'can go up to {q[2]} slots' if q and q[1] != q[2] else ''
def ignite(u):
    """the boost starts: 3 rounds, its cooldown, and what its level gives back at once (`back` percent of max HP and SP)"""
    q = u['spark']; q.update(on=3, tot=3, left=q.get('cd', 30)); f = q.get('back', 0)
    if f: u['hp'] = min(u['x']['mhp'], u['hp'] + u['x']['mhp'] * f // 100); u['sp'] = min(u['x']['msp'], u['sp'] + u['x']['msp'] * f // 100)
def drink(u, q):
    """a speed potion: chance for one more normal attack, `h` hours; a new one takes the place of the old one"""
    u['buffs'] = [b for b in u['buffs'] if 'More' not in b['v']] + [dict(n=q['n'], v={'More': q['more']}, left=int(q.get('h', 2) * 720), long=1)]; u['x'] = derive(u)

def bufv(u, k): return sum(b['v'].get(k, 0) for b in u.get('buffs', []))
def tick(u, n):
    """n rounds pass for buffs, Spark and Memory"""
    ch = False
    for b in u['buffs']: b['left'] -= n
    if any(b['left'] <= 0 for b in u['buffs']): u['buffs'] = [b for b in u['buffs'] if b['left'] > 0]; ch = True
    if ch: u['x'] = derive(u); u['hp'] = min(u['hp'], u['x']['mhp']); u['sp'] = min(u['sp'], u['x']['msp'])
    for k in u.get('cdn', {}): u['cdn'][k] = max(0, u['cdn'][k] - n)
    for k in ('bar', 'wall', 'cover'):
        if k in u:
            u[k]['left'] -= n
            if u[k]['left'] <= 0: del u[k]
    for k in ('spark', 'memory'):
        if k in u:
            if u[k].get('on', 0) > 0: u[k]['on'] = max(0, u[k]['on'] - n)
            u[k]['left'] = max(0, u[k].get('left', 0) - n / 12)

def quick_fight(P, M, res=0, dist=20, cap=60, guard=0):
    b = Battle(P, M, dist, res); b.wide_ok = len(M) > 1; b.kite = 1
    for u in P: u.pop('cast', None)
    if b.wide_ok:  # party roles: whoever fights close holds the group, the others shoot
        f = [u for u in P if u.get('r') != 'support' and u['hp'] > 0]; h = next((u for u in f if u.get('hold')), None) or (max([u for u in f if not u.get('bow')] or [None], key=lambda u: u['x']['mhp'] if u else 0) if len(f) > 1 else None)
        for e in M:
            if h: e['t'] = h['n']
    for u in P:  # a trapper gets the ground ready before the first shot: one round for up to three traps
        if u.get('lay') and u['lay'][0] in u.get('sk', {}) and u['hp'] > 0 and u.get('tr') and not all(e['fly'] or e['still'] or e['rng'] > 5 for e in M):
            nm, c = u['lay']; k = u['sk'][nm]
            for i in range(c):
                if u['sp'] - b.cost(u, k) < u.get('keep', res) * u['x']['msp'] or not b.lay(u, nm, k, 5 - i): break
                b.n += i == 0; b.traps[-1]['r'] = 0
    while not b.over() and b.n < cap and not (guard and any(u['hp'] < u['x']['mhp'] * guard for u in P if u.get('r') != 'support')): b.round()
    for z in b.traps: next(w for w in P if w['n'] == z['by'])['tr'] += 1  # what nobody stepped on is picked up
    return b

# ---------------------------------------------------------------- checks
def curve(r):
    for (a, x), (b, y) in zip(CURVE, CURVE[1:]):
        if r <= b: return PACE * (x + (y - x) * (max(r, a) - a) / (b - a))
def group_time(r, g, m, w=0):
    """seconds for one fight and the search before it: r rounds against g monsters. Gathering costs time, long fights too. w = percent faster on foot"""
    t = 3600 / curve(r) + (((12 if m['crowd'] else 18) * (g - 1) + 20 * max(0, r - 8)) / PACE if g > 1 else 0)
    return t - max(0, t - 5 * r) * WALK * (1 - 100 / (100 + w)) if w else t
def limit(m):
    """kills an hour one place gives, for everybody together"""
    return (200 if m['crowd'] else 170) / (2 if m['sc'] else 1)
def styles(P, m, order=None, res=None, danger=0):
    """[(monsters at once, kills an hour with rests, grade, loss, fall)], the one to take first. order: None = the fastest safe one, 1 = one by one, 4 = groups of 4, 'groups' = the best group"""
    f = [u for u in P if u.get('r') != 'support']; H = len(P) > len(f); area = any(k.get('area') and k.get('manual') != 2 and not k.get('trap') for u in f for k in u.get('sk', {}).values()); out = []
    top = m['grp']; L = [min(top, max(1, int(order)))] if isinstance(order, (int, float)) else [1] if top < 2 or not area and order != 'groups' else list(range(1, top + 1))
    for g in L:
        if g == 1: gr, l, q = grade(P, m)
        else:
            l, q, w = risk(P, m, res=.33, n=300, size=g, stop=6); gr = 1 if l <= 1 / 3 and q <= .02 else 2 if H and q <= .001 else 3
            if gr == 1 and H and risk(f, m, n=200, size=g)[1] > .02: gr = 2
            if len(L) > 1 and (q > .002 or l > .6 if H else l > .25 or q > .002 or w > .02): break  # by herself she takes only groups that are clearly safe
        rs = res if res is not None else [0, 1 / 3, .5, .5][max(gr, 2 if danger else 0)]
        k, r = pace([dict(u) for u in P], m, rs, m['sc'], 40 if g > 1 else 60, g); t = 3600 * g / k; u = max(f, key=lambda u: u['x']['mhp'] / u['x']['hpr'])
        if not H: t += max(0, l * u['x']['mhp'] - u['x']['hpr'] * t / 5) / (2 * u['x']['hpr']) * 5
        out.append((g, min(3600 * g / t, limit(m)), gr, l, q))
    c = [o for o in out if o[0] > 1 or order != 'groups'] or out; one = out[0]
    c = [o for o in c if o[2] < (2 if order is None and one[2] < 2 else 3)] or c[:1]
    b = max(c, key=lambda o: o[1])
    if order is None and b[0] > 1 and one[0] == 1 and b[1] < one[1] * 1.05: b = one
    return [b] + [o for o in out if o is not b]
def pace(P, m, res, sc, n=120, g=1):
    """kills per hour: average rounds per kill at the speed the SP recovery allows"""
    P = [live(u) for u in P]; kph = 60; w = min([u['x']['walk'] for u in P if u.get('r') != 'support'] or [0])  # together: as fast as the slowest one
    for u in P: u['sp'] = u['x']['msp'] * max(res, .2); u['fix'] = dict(u.get('fix', {}), mhp=10 ** 7); u['buffs'] = []; u['x']['mhp'] = 10 ** 7; u.pop('memory', None)
    for step in range(4):
        r = 0; sec = 3600 * g / kph * (2 if sc else 1); N = n * (1 + step)
        for _ in range(N):
            for u in P: u['hp'] = u['x']['mhp']; u['ail'] = {}; u.pop('spark', None)
            ar = [clone(u.get('ar')) for u in P]; tr = [u.get('tr') for u in P]; b = quick_fight(P, gang(m, g), res); r += b.n
            for u, a, z in zip(P, ar, tr):
                if a: u['ar'] = a
                if z: u['tr'] = z
                u['sp'] = min(u['x']['msp'], u['sp'] + u['x']['spr'] * max(0, sec / 5 - b.n))
        now = curve(r / N) if g == 1 and not w else 3600 * g / group_time(r / N, g, m, w); kph = (kph + now) / 2 if step < 3 else now
    return kph / (2 if sc else 1), r / N
def risk(P, m, res=.33, n=500, extra=0, size=1, stop=1e9):
    """average loss of one fight in parts of max HP for the weakest fighter, and how often somebody falls (starts at 50 to 100% HP, at 70 to 100% with a healer). stop = more falls than this and the answer is no whatever comes: 150 fights are enough then"""
    P = [u if 'x' in u else live(u) for u in P]; loss = fall = 0; worst = 0
    for i in range(n):
        if fall > stop and i >= 150: n = i; break
        Q = clone(P); h = R.uniform(.7 if any(u.get('r') == 'support' for u in P) else .5, 1)
        for u in Q: u['hp'] = int(u['x']['mhp'] * h); u['ail'] = {}; u['took'] = 0; u.pop('spark', None); u['sp'] = u['x']['msp'] * R.uniform(max(.35, res), 1)
        E = gang(m, size) if size > 1 else [clone(m)] + [clone(m) for _ in range(extra)]; quick_fight(Q, E, res)
        f = [u for u in Q if u.get('r') != 'support']; l = max(u['took'] / u['x']['mhp'] for u in f); loss += l; worst += l > 1 / 3; fall += any(u['hp'] <= 0 for u in f)
    return loss / n, fall / n, worst / n
SEEN = {}  # checks of this hunt: the same people at the same level against the same monster are not checked twice
def known(P, m, extra):
    """everything a danger check depends on; HP and SP don't count, the check rolls its own"""
    a = lambda u: next(((x[0], min(x[1], 300)) for x in u.get('ar', []) if x[1] > 0), None) if u.get('bow') else None
    return m['n'], m['lv'], m.get('strong'), m.get('k', 0) >= 500, extra, tuple((u['n'], u['lv'], u.get('r'), u.get('busy', 1), u.get('keep'), str(u.get('lay')), min(u.get('tr') or 0, 3), a(u), tuple(b['n'] for b in u.get('buffs', []))) for u in P)
def grade(P, m, extra=0):
    k = known(P, m, extra)
    if k not in SEEN: SEEN[k] = grade_(P, m, extra)
    return SEEN[k]
def grade_(P, m, extra=0):
    """0 easy, 1 fine, 2 fine only with the healer, 3 too strong"""
    f = [u for u in P if u.get('r') != 'support']; l, q, w = risk(f, m, extra=extra, stop=10)
    if l < .1 and q <= .002 and not extra and (not any(u.get('sk') for u in f) or risk([dict(u, sk={}) for u in f], m, n=200)[0] < .1):  # easy = also when the SP is gone
        if not m.get('wild'): return 0, l, q
        l2, q2, w = risk(f, m, extra=1)  # aggressive ones often come in pairs
        if l2 <= .25 and q2 <= .005: return 0, l, q
    if l <= 1 / 3 and q <= .02: return 1, l, q
    if len(P) > len(f):
        l2, q2, w = risk(P, m, res=.5, n=1000, extra=extra, stop=1)
        if q2 <= .001: return 2, l2, q2
        return 3, l2, q2
    return 3, l, q
def trapping(P, m, base, res=None, danger=0):
    """which trap, how many of them and how many monsters at once: (kills an hour, trap, number, group, loss) when that is clearly better than `base` = the best entry of styles without traps, else None"""
    best = None; f = [u for u in P if u.get('tr')]
    if not f or m['fly'] or m['still'] or m['rng'] > 5: return None
    u = f[0]
    for n, k in u['sk'].items():
        if not k.get('trap') or k.get('manual'): continue
        for g in sorted({min(g, m['grp']) for g in (1, 3, 4, 5, 6, base[0], m['grp'])} if k.get('area') else {1}):
            for c in (1, 2, 3) if not k.get('root') else (1,):
                u['lay'] = [n, c]; o = styles(P, m, g, res, danger)[0]
                if o[2] <= max(1, base[2]) and (g == 1 or o[3] <= .25 and o[4] <= .002) and (best is None or o[1] > best[0]): best = (o[1], n, c, g, o[3], o[2], o[4])
    u.pop('lay', None)
    return best if best and (best[0] > base[1] * 1.05 or best[0] > base[1] * .97 and best[4] < base[3] - .08) else None
WORD = ['easy', 'fine, take care', 'fine only with the healer', 'too strong']

# ---------------------------------------------------------------- EXP and drops
def party_share(P, also=0):
    """part of a kill's EXP for each member: +20% per extra member, split evenly; every level of distance over 15 cuts it by 10%, down to a fifth. also = more people who are there and take their share, but are not in the engine"""
    n = len(P) + also; over = max(u['lv'] for u in P) - min(u['lv'] for u in P) - 15
    return (1 + .2 * (n - 1)) / n * max(.2, 1 - .1 * max(0, over))
def gapf(lv, ml, special=0):  # +5% a level above, at most 15 levels for ordinary monsters, 20 for strong ones, mini-bosses and bosses
    g = lv - ml
    return 0 if g >= 20 else .5 if g >= 10 else min(2 if special else 1.75, 1 - g * .05) if g < 0 else 1
def gain(u, m, share, G):
    f = gapf(u['lv'], m['lv'], m.get('strong') or m.get('mini') or m.get('boss') or m.get('special'))
    if m.get('mini') or m.get('boss'): f = max(f, 1)  # however far below: bosses always full, strong and named ones never under half
    elif m.get('strong') or m.get('special'): f = max(f, .5)
    b = m['exp'][0] * f * share if f else 1; j = m['exp'][1] * f * share if f else 1
    q = u.get('add', {}); z = tagged(q).get('EXP') if q else None; z = sum(v for w, v in z.items() if suits(w, m, m['x']['el'], u, 0, u['lv'])) if z else 0
    z += bufv(u, 'EXP%'); b *= (100 + q.get('EXP%', 0) + z) / 100; j *= (100 + q.get('EXP%', 0) + z + q.get('JobEXP%', 0) + bufv(u, 'JobEXP%')) / 100
    G['b'] += b; G['j'] += j; u['exp'] = u.get('exp', 0) + b; u['jexp'] = u.get('jexp', 0) + j; up = 0
    while u['exp'] >= 200 * u['lv'] ** 2 and u['lv'] < 99: u['exp'] -= 200 * u['lv'] ** 2; G['pt'] += u['lv'] // 5 + 3; u['lv'] += 1; up = 1
    while u['jexp'] >= 150 * u['jlv'] ** 2 and u['jlv'] < u.get('jcap', 50): u['jexp'] -= 150 * u['jlv'] ** 2; u['jlv'] += 1; G['sk'] += 1
    if up and 'x' in u: u['x'] = derive(u); u['hp'] = u['x']['mhp']; u['sp'] = u['x']['msp']
    return up
# worth more than 30,000 between people: at the lowest chance these drop at .05% and not .1% (not from mini-bosses and bosses). The same list as DEAR in market.js
DEAR = set(("Eye of Dullahan|Release of Wish|Kapha Card|Miyabi Doll Card|Firelock Soldier Card|Shinobi Card|The Paper Card|Tengu Card|Hermit Plant Card|Zipper Bear Card|Enchanted Peach Tree Card|Bloody Butterfly Card|Evil Nymph Card|Zhu Po Long Card|Green Maiden Card|Yao Jun Card|Mao Guai Card|Tamruan Card|Lesavka Card|Mavka Card|Kikimora Card|Baba-Yaga Card|Piranha Card|Iara Card|Headless Mule Card|Rafflesia Arnoldi Card|Comodo Card|Cendrawasih Card|Banaspaty Card|Jejeling Card|Manananggal Card|Wakwak Card|Tikbalang Card|Bungisngis Card|Siorava Card|Stone Shooter Card|Wild Rose Card|Parasite Card|Heirozoist Card|Disguise Card|Dullahan Card|Ruri Card|Bloody Murderer Card|Flame Skull Card|Ragged Zombie Card|Zombie Slaughter Card|Banshee Card|Necromancer Card|Sedora Card|Sropho Card|Pot Dofle Card|King Dramoh Card|"
            "Metaling Card|Porcellio Card|Noxious Card|Obsidian Card|Alice Card|Harpy Card|Kaho Card|Deleter Card|Alicel Card|Aliot Card|Breeze Card|Remover Card|Kavach Icarus Card|Errende Ebecee Card|Wickebine Tres Card|Eremes Guile Card|Cecil Damon Card|Kathryne Keyron Card|Margaretha Sorin Card|Howard Alt-Eisen Card|Seyren Windsor Card|Lady Solace Card|Ferus Card|Acidus Card|Frus Card|Incubus Card|Succubus Card|Gust Bow [2/2]|Earth Bow [2/2]|Odin's Blessing [1]|"
    + 'Abysmal Knight Card|Alarm Card|Alligator Card|Andre Card|Archer Skeleton Card|Argiope Card|Assaulter Card|Baby Hatii Card|Baphomet Jr. Card|Bathory Card|Creamy Card|Deviruchi Card|Dragon Tail Card|Dustiness Card|Elder Willow Card|Evil Druid Card|Frilldora Card|Greatest General Card|Heater Card|High Orc Card|Horn Card|Hunter Fly Card|Hydra Card|Injustice Card|Jakk Card|Joker Card|Khalitzburg Card|Majoruros Card|Mantis Card|Marc Card|Matyr Card|Medusa Card|Minorous Card|Mobster Card|Nightmare Card|Nine Tail Card|Orc Baby Card|Pasana Card|Peco Peco Card|Permeter Card|Phen Card|Pirate Skeleton Card|Raydric Card|Rideword Card|Side Winder Card|Skeleton Worker Card|Soldier Skeleton Card|Solider Card|Verit Card|Whisper Card|Yoyo Card|Zerom Card|Zombie Prisoner Card|'
    + "Apple of Archer|Arbalest [2/2]|Arc Wand [2/2]|Battle Hook|Bible [2/2]|Blue Bow [2/2]|Book [2/3]|Bow Thimble|Burning Bow [2/2]|Buster [2/2]|Chain Mail [1]|Chain [2/3]|Claw [2/2]|Claymore [2/2]|Curved Sword [2/2]|Desert Leather Armor [1]|Desert Leather Robe [1]|Desert Leather Suits [1]|Falken Blitz [2/2]|Flamberge [2/2]|Frozen Bow [2/2]|Full Plate [1]|Gentleman's Staff [2/3]|Glaive [2/3]|Guitar [1/1]|Gumoongoh [2/2]|Harp [2/2]|Healing Staff|Hunter Bow [1/1]|Jur [2/3]|Katar [2/2]|Lightning Bow [2/2]|Lucius's Fierce Armor [1]|Magician Hat|Mirror Shield [1]|Nepenthes Bow [2/2]|Ninja Suit|Partizan [2/2]|Prisoner's Chain [2/2]|Quiet Greaves [1]|Rante Whip [1/1]|Reed Sceptre [2/2]|Renown Archer's Gloves|Rider Insignia [1]|Saint's Robe [1]|Saphien's Armor [1]|Shield [1]|Stiletto [2/3]|Sword Mace [1/1]|Tail Whip [2/2]|Thunder Hammer [2/3]|Tights [1]|Tsurugi [2/2]|Two-Handed Sword [2/2]|Vecer Axe [2/2]").split('|'))
def table(m):
    L = m['lv']; o = [list(d) for d in m['drops']]
    if m['mini']: o = [[a, max(10, b), c] for a, b, c in o]
    elif not m.get('boss'): o = [[a, .05 if b == .1 and a in DEAR else b, c] for a, b, c in o]
    if not m['still']: o.append(['Fly Wing', .5, 1])
    o.append([m['cn'], 1 if m['mini'] else .05 if m['cn'] in DEAR else .1, 1])
    if L >= 10: o.append(['Old Blue Box', .05, 1])
    if L >= 15: o.append(['Overseas Care Package', .02, 1])
    if L >= 30: o.append(['Old Purple Box', .02, 1])
    if m.get('strong'): o.append(['Blacksmith Blessing', 1.02, 1])
    if m['mini']: o.append(['Blacksmith Blessing', 100, 1])
    return o
def drops(m, D, more=0):
    """more = percent on every chance (`Drop%` of the hero)"""
    new = []
    for _ in range(5 if m.get('strong') else 1):
        for n, p, c in table(m):
            if chance(p * (1.05 if m['k'] >= 2000 and p >= 20 else 1) * (100 + more) / 100):
                D[n] = D.get(n, 0) + c; new.append((n, p))
    return new
def carded(F, m, D):
    """what cards add to a kill (`Loot X`: chance in percent, `Loot plant>X` only from that race); several fighters: each kill is one of theirs"""
    new = []
    for u in F:
        for w, v in (u['x'].get('tag') or {}).get('Loot', {}).items():
            a, _, n = w.rpartition('>')
            if (not a or suits(a.lower(), m, m['x']['el'], u, 0, u['lv'])) and chance(v / len(F)): D[n] = D.get(n, 0) + 1; new.append((n, v))
    return new
HERB = re.compile(r'(Red|Green|Blue|Yellow|White) Herb')
HEAVY = {**dict.fromkeys(('Well-baked Cookie', 'Piece of Cake', 'Meat', 'Milk', 'Bread', 'Fresh Fish', 'Strawberry', 'Mastela Fruit', 'Royal Jelly', 'Yggdrasil Leaf'), 3), **dict.fromkeys(('Candy', 'Apple', 'Banana', 'Carrot', 'Potato', 'Orange', 'Grape', 'Empty Bottle'), 2), **dict.fromkeys(('Candy Cane', 'Melon', 'Coconut', 'Grape Juice'), 4), **dict.fromkeys(('Pumpkin', 'Big Fish', 'Old Frying Pan', 'Mountain Root'), 5), **dict.fromkeys(('Honey', 'Yggdrasil Seed', 'Yggdrasil Berry'), 10), 'Blue Herb': 7, 'White Herb': 7, 'Yellow Herb': 5}  # what weighs more than 1; `w` in the order goes first
def weight(n, W): return W[n] if n in W else HEAVY[n] if n in HEAVY else 7 if 'Potion' in n else 3 if HERB.search(n) else 1

# ---------------------------------------------------------------- hunt
def fit(Q, m):
    """whoever shoots takes the arrows that hurt this kind most (kinds with fewer than 60 left stay behind)"""
    m = clone(m); b = Battle(Q, [m], 10, 0)  # a copy: Battle writes the distance into it
    for u in Q:
        if u.get('bow') and u.get('ar'): u['ar'] = sorted(u['ar'], key=lambda a: -b.raw(u, m, 100, a) if a[1] >= 60 else 0)
def threat(P, J):
    """how many of a kind, noticed how late, are a real danger for whoever fights well: the best arrows, area skills, walking back before slow ones. About 3 of 10 such fights end with somebody down (`goal`), and nobody falls in the first round. The land picks the kind, this only counts"""
    n = J.get('tries', 120); goal = J.get('goal', 30); best = None; mk = lambda o: stronger(mob(o), o['strong']) if isinstance(o, dict) and o.get('strong') else mob(o); D = [J['d']] if 'd' in J else [3, 10, 18]
    for c in ([J['n']] if 'n' in J else range(1, J.get('max', 8) + 1)):
        hard = 1
        for d in D:
            fall = me = first = 0; left = after = 0
            for _ in range(n):
                Q = [live(u) for u in clone(P)]; [u.pop('memory', None) for u in Q]; E = [mk(J['mob']) for _ in range(c)] + [mk(o) for o in J.get('plus', [])]
                for e in E: e['d'] = d
                b = Battle(Q, E, d, 0); b.wide_ok = len(E) > 1; b.kite = 1; fit(Q, E[0]); len(Q) > 1 and b.ready(); h = Q[0]; sp = 'spark' in h and h['spark'].get('left', 0) <= 0 and J.get('spark', 1)
                while not b.over(1) and b.n < 60:
                    b.round(spark=h['n'] if sp and b.n == 0 else None)
                    if b.n == 1: first += any(u['hp'] <= 0 for u in Q); after += max(0, h['hp']) / h['x']['mhp']
                fall += any(u['hp'] <= 0 for u in Q); me += h['hp'] <= 0; left += max(0, h['hp']) / h['x']['mhp']
            r = [100 * x / n for x in (fall, me, first, left, after)]; print(f"{c}, {d} steps away: somebody falls {r[0]:.0f}%, {P[0]['n']} {r[1]:.0f}%, in the first round {r[2]:.0f}%, HP left at the end {r[3]:.0f}%, after one round {r[4]:.0f}%")
            if r[2] < 1 and r[0] <= goal + 15 and (best is None or abs(r[0] - goal) <= abs(best[2] - goal)): best = (c, d, r[0])
            hard = hard and (r[0] > goal + 15 or r[2] >= 1)
            if r[0] < 1: break  # farther away is only easier
        if hard: break
    if 'n' in J: return
    print('TAKE: ' + (f'{best[0]}, noticed at {best[1]} steps ({best[2]:.0f}%)' + (', weaker than a real danger: another kind that lives there (faster, shooting, stronger), or no fight; never raise their numbers' if best[2] < goal - 20 else '') if best else 'none, one alone is too strong to fight: a thing to see, hide from or go round'))
def encounter(h, danger=0):
    f = min(1, h / 4); x = R.random() * 100; s, d = (20, 15) if danger else (WX.get('scene', 12), WX.get('danger', 5))
    return 'REAL DANGER' if x < d * f else 'SCENE' if x < (d + s) * f else 'minor event' if x < (d + s + 35) * f else ''
def trip(J, S={}):
    """a journey on foot with jumps (Fly Wing, Teleport), one roll for each half day of the way: 1 to 19 jumps for everybody (10 on average), and that part takes 30% less time. Nobody goes ahead: when one has too few left, all walk this part. days = the way on foot, faster walking already in; who = {name: wings at most, or null for a skill}.
    Everybody lands alone: in each part each one has a 5% chance (`den`) to come down among 2 to 4 monsters. `mob` = an aggressive kind that lives there (none = a harmless land): they act once before the next jump takes her away"""
    d = J['days']; W = {k: [v, 0] for k, v in J['who'].items()}; n = math.ceil(d * 2 - 1e-9); T = 0; out = []; den = J.get('den', 5) if J.get('mob') else 0; P = {u['n']: u for u in [S.get('hero') or {'n': ''}] + S.get('party', [])}; stop = ''
    for i in range(n):
        f = min(1, d * 2 - i); q = {k: max(1, round(R.randint(1, 19) * f)) for k in W}; ok = all(v[0] is None or v[0] - v[1] >= q[k] for k, v in W.items())
        bad = []
        if ok:
            for k in W: W[k][1] += q[k]
            for k in W:
                if not chance(den * f): continue
                if k not in P: raise ValueError(f'{k} is not in the state: set first')
                u = live(dict(P[k], hp=1e9)); M = [mob(J['mob']) for _ in range(R.randint(2, 4))]; b = Battle([u], M)
                for e in M:
                    e['d'] = 1; u['hp'] > 0 and b.monster(e, {})
                hold = any(u['ail'].get(x) for x in STOPS); out_ = W[k][0] is None or W[k][0] > W[k][1]; W[k][1] += out_ and u['hp'] > 0 and not hold
                bad.append(f"{k} lands among {len(M)} {M[0]['kind']}: HP {max(0, u['hp'])}/{u['x']['mhp']}, " + ('FALLEN, alone' if u['hp'] <= 0 else "can't act, play it" if hold else 'jumps away' if out_ else 'no jump left, play it'))
                if not bad[-1].endswith('away'): stop = bad[-1]
        z = R.random() * 100; e = encounter(4 * f) if ok else next((w for x, w in ((3, 'REAL DANGER'), (15, 'SCENE'), (40, 'minor event')) if z < x * f), ''); T += f * (.7 if ok else 1) / 2
        out.append(f"part {i + 1}: " + (', '.join(f'{k} {v} jumps' for k, v in q.items()) if ok else 'on foot, not enough jumps left') + ''.join(' | ' + x for x in bad) + (f' | {e}' if e else '') + f' | {T:.1f} days so far')
        if stop: out.append(f'STOP: {stop}'); break
    print(*out, sep='\n'); print(f"TRIP: {T:.1f} days instead of {d:g} | " + ', '.join(f"{k} used {v[1]}" + (f", {v[0] - v[1]} left" if v[0] is not None else f" ({v[1] * J.get('sp', 10)} SP)") for k, v in W.items()))
def recover(c, rounds, k0):
    for u in c['P']:
        k = k0 / u.get('busy', 1)
        u['hp'] = min(u['x']['mhp'], u['hp'] + u['x']['hpr'] * rounds * k); u['sp'] = min(u['x']['msp'], u['sp'] + u['x']['spr'] * rounds * k); u['ail'] = {}; tick(u, rounds / u.get('busy', 1))
def upkeep(P, part=.6):
    """what the supporters keep running on the whole party in a long hunt: buffs {c, v, rd, all}, in the order of the row, for at most `part` of the SP that comes back"""
    out = []; F = [u for u in P if u.get('r') != 'support']; have = set(); kinds = set()
    def give(u, k):
        for q, v in k.get('v', {}).items(): d = u.setdefault('bon' if q in STAT else 'add', {}); d[q] = stride(d.get(q, 0), v) if q == 'Walk' else d.get(q, 0) + v
        if k.get('wel'): u['endow'] = k['wel']
        u['x'] = derive(u)
    # fighters: a singer who fights keeps one song up for everybody, "self":1 = a stance or a quickening for himself
    for h in F:
        free = h['x']['spr'] * part; spent = 0; sang = 0
        for n, k in h.get('sk', {}).items():
            g = k.get('song')
            if not (g and not sang and g not in kinds or not g and (k.get('self') or k.get('all') and (k.get('v') or k.get('wel')))) or not k.get('rd') or k.get('manual') or k.get('use') or n in have: continue
            one = k['c'] / k['rd']
            if spent + one > free + 1e-9: continue
            z = g or k.get('all'); spent += one; T = F if z else [h]; out.append(f"{h['n']} keeps up {n}" + (' for everybody' if z and len(F) > 1 else ''))
            if z: have.add(n)
            if g: sang = 1; kinds.add(g)
            for u in T: give(u, k)
        if spent: h.setdefault('add', {}); h['add']['SPr'] = h['add'].get('SPr', 0) - round(spent); h['x'] = derive(h)
    for h in [u for u in P if u.get('r') == 'support']:
        free = h['x']['spr'] * part; spent = 0; sang = 0
        for n, k in h.get('sk', {}).items():
            if not (k.get('v') or k.get('wel')) or not k.get('rd') or n in have or k.get('manual') or k.get('use') or k.get('song') and (sang or k['song'] in kinds): continue
            one = k['c'] / k['rd']; T = F if k.get('all') else (sorted(F, key=lambda u: -u['x']['atk']) + ([h] if k.get('me') else []))[:int((free - spent) / one + 1e-9)]
            if not T or (one if k.get('all') else one * len(T)) > free - spent + 1e-9: continue
            spent += one if k.get('all') else one * len(T); have.add(n)
            if k.get('song'): sang = 1; kinds.add(k['song'])
            out.append(f"{h['n']} keeps up {n} on " + ', '.join(u['n'] for u in T))
            for u in T: give(u, k)
        if spent: h.setdefault('add', {}); h['add']['SPr'] = h['add'].get('SPr', 0) - round(spent); h['x'] = derive(h)
    return out
def jumped(sec, rounds, sc):
    """seconds from kill to kill when she jumps (Fly Wing, Teleport) instead of walking on: 40% of the search is saved, 60% where the monster is scarce"""
    f = rounds * 5; return f + max(0, sec - f) * (.4 if sc else .6)
def hunts(S, J):
    """several kinds in one hunt: `kinds` = [{"mob":{...},"part":2,...}], part = its share of the time, anything else in a row goes before the order. One after the other, one report"""
    K = J['kinds']; T = J.get('h', 8); tot = sum(k.get('part', 1) for k in K); J = {k: v for k, v in J.items() if k != 'kinds'}; out = []; wt = J.get('wt'); base = [dict(q) for q in ([J['use']] if isinstance(J.get('use'), dict) else J.get('use', []))]; pot = [dict(q) for q in ([J['pot']] if isinstance(J.get('pot'), dict) else J.get('pot', []))]
    for i, k in enumerate(K):
        j = dict(J, **{a: b for a, b in k.items() if a != 'part'}, h=T * k.get('part', 1) / tot)
        if i and j.get('enc', 1): j['enc'] = j.get('enc', 1) if T > 4 and sum(x.get('part', 1) for x in K[:i]) / tot * T >= 4 > sum(x.get('part', 1) for x in K[:i - 1]) / tot * T else 0  # one check for each half day, not for each kind
        if wt: j['wt'] = wt
        if base: j['use'] = base
        if pot: j['pot'] = pot
        o = io.StringIO()
        with contextlib.redirect_stdout(o): hunt(S, j)
        t = o.getvalue(); q = re.search(r'^HR\((.*)\)$', t, re.M); print(f"--- {i + 1} of {len(K)}, {j['h']:.1f} h"); print('\n'.join(l for l in t.splitlines() if not l.startswith('HR('))); 
        if not q: break
        r = json.loads(q[1]); out.append(r); w = next((x for x in r['res'] if x[0] == 'Weight'), None); wt = [w[2], w[3]] if w else wt
        for u in base + pot:
            z = next((x for x in r['res'] if x[0] == u['n'] + ('' if u.get('who', S['hero']['n']) == S['hero']['n'] else f" ({u['who']})")), None); s = re.search(re.escape(f"STILL WORKING: {u['n']} ({u.get('who', S['hero']['n'])}), ") + r'([\d.]+) h', t); u['have'] = z[2] if z else u.get('have', 0); u.pop('on', 0); u.pop('now', 0)
            if s: u['on'] = float(s[1])
        if r['stop'] != 'time is over': print(f"THE HUNT STOPPED at {j['mob'].get('name') or 'kind ' + str(i + 1)}: the rest was not played"); break
    if len(out) < 2:
        if out: print('HR(' + json.dumps(out[0], ensure_ascii=False) + ')')
        return
    A, Z = out[0], out[-1]; I_ = lambda s: int(re.sub(r'\D', '', s) or 0); c = lambda n: sum(I_(x[1]) for r in out for x in r['cards'] if x[0] == n); m = sum(int(a) * 60 + int(b) for r in out for a, b in re.findall(r'(\d+) h (\d+) min', r['cards'][0][1]))
    def add(f, key=lambda x: x[0]):
        D = {}
        for r in out:
            for x in r[f]:
                if key(x) in D: D[key(x)][1] += x[1]
                else: D[key(x)] = list(x)
        return sorted(D.values(), key=lambda x: -x[1])
    res = {}
    for r in out:
        for x in r['res']:
            if x[0] in res: res[x[0]][2:] = x[2:]
            else: res[x[0]] = list(x)
    lv = {}
    for r in out:
        for a, b, d in r['lv']: lv[a] = [a, lv.get(a, [a, b])[1], d]
    pa = [list(x) for x in Z['party']]
    for x, y in zip(pa, A['party']):
        x[1] = [y[1][0]] + list(x[1][1:]); p = lambda s: re.findall(r'(Base|Job) Lv (\d+)(?: → (\d+))?', s); x[2] = ', '.join(f"{n} Lv {a}" + (f" → {e or d}" if (e or d) != a else '') for (n, a, _), (_, d, e) in zip(p(y[2]), p(x[2])))
    bars = [list(b) for b in Z['bars']]
    for i, b in enumerate(bars): b[4] = sum(r['bars'][i][4] for r in out)
    print('ALL TOGETHER'); print('HR(' + json.dumps(dict(Z, h='Hunt: ' + ', '.join(r['kills'][0][0] if r['kills'] else '?' for r in out), cards=[['Time', f'{m // 60} h {m % 60} min', ''], ['Kills', str(c('Kills')), f"{c('Kills') / max(.02, m / 60):.0f} an hour"], ['Base EXP', f"{c('Base EXP'):,}", ''], ['Job EXP', f"{c('Job EXP'):,}", '']], lv=list(lv.values()), bars=bars, kills=add('kills'), drops=add('drops'), res=list(res.values()), party=pa), ensure_ascii=False) + ')')

def hunt(S, J):
    m0 = mob(J['mob']); W = [S['hero']] + [u for u in S.get('party', []) if u['n'] in J.get('with', [])]; P = [live(u) for u in W]
    me = P[0]; F = [u for u in P if u.get('r') != 'support']; H = [u for u in P if u.get('r') == 'support']
    if J.get('ar'): bagar = me['ar']; me['ar'] = sorted([a for a in bagar if a[0] in J['ar']], key=lambda a: J['ar'].index(a[0]))
    for u in F:
        if J.get('skills') == 0: u['sk'] = {}
    N = len(P); far = J.get('share', 1) == 0; share = party_share(P, J.get('also', 0))
    ups = upkeep(P) if J.get('upkeep', 1) else []
    if ups: print('SUPPORT: ' + '; '.join(ups))
    G1 = {}
    # several fighters, one supporter: she stays in the middle and goes to whoever needs her ("stay" = only with this one)
    stay = J.get('stay')
    if stay and stay not in [u['n'] for u in F]: raise ValueError(f'{stay} is no fighter in this hunt')
    def look():
        for h in H: h['busy'] = 1 if stay else len(F)
        return {u['n']: grade([u] + (H if not stay or u['n'] == stay else []), m0) for u in F}
    G1 = look()
    if len(F) > 1 and H and not stay and any(x[0] == 3 for x in G1.values()):
        stay = max(G1, key=lambda n: G1[n][1]); G2 = look()
        if any(x[0] == 3 for x in G2.values()): stay = None
        else: G1 = G2
    for h in H: h['busy'] = 1
    mode = J.get('mode') or ('spread' if len(F) > 1 and all(g[0] < 3 for g in G1.values()) else 'together')
    if len(F) == 1: mode = 'alone'
    allg = grade(P, m0) if mode != 'spread' else None  # everybody on one monster: only asked when they do stay together
    g = max(x[0] for x in G1.values()) if mode == 'spread' else allg[0]
    print(f"CHECK {m0['n']}: {WORD[g]}; " + '; '.join(f"{n} loses {x[1]:.0%} per fight, falls {x[2]:.1%}" for n, x in (G1.items() if mode == 'spread' else {'party': allg}.items())))
    if mode == 'spread':
        Gs = [[u] + (H if not stay or u['n'] == stay else []) for u in F]
        for h in H: h['busy'] = 1 if stay else len(F)
        if H and len(F) > 1: print('SPREAD: ' + ', '.join(h['n'] for h in H) + (f' stays with {stay}' if stay else ' stays in the middle and goes to whoever needs help'))
    else: Gs = [P]
    jump = dict(J['jump']) if J.get('jump') else None
    if jump:
        if any(any(u is me for u in q) and len(q) > 1 for q in Gs): raise ValueError('a jump takes only the hero along: jump alone or with fighters who spread out, and no supporter beside the hero')
        jump.update(left=jump.get('have', 10 ** 9), used=0)
    ordg = J.get('group'); picks = []
    for q in Gs:
        o = styles(q, m0, 1 if jump and q[0] is me else ordg, J.get('res'), J.get('danger'))
        z = trapping(q, m0, o[0], J.get('res'), J.get('danger')) if J.get('traps', 1) and not jump and (ordg is None or ordg == 'groups') else None
        if z:
            w = next(u for u in q if u.get('tr')); w['lay'] = [z[1], z[2]]; print(f"TRAPS {w['n']}: {z[2]} {z[1]} before each fight, " + ('one by one' if z[3] == 1 else f'groups of {z[3]}') + f", {z[0]:.0f} an hour and {z[4]:.0%} of the HP a fight, instead of {o[0][1]:.0f} and {o[0][3]:.0%}"); o = [(z[3], z[0], z[5], z[4], z[6])] + o
        picks.append(o[0][0]); g = max(g, o[0][2]) if o[0][0] > 1 else g
        if len(o) > 1 or o[0][0] > 1 or ordg == 'groups': print('STYLE ' + q[0]['n'] + ': ' + ('one by one' if o[0][0] == 1 else f'groups of {o[0][0]}') + ' | ' + ', '.join(f"{'one by one' if a == 1 else a} {b:.0f} an hour, costs {l:.0%}" for a, b, _, l, _ in sorted(o)) + (' | no group is safe' if ordg == 'groups' and o[0][0] == 1 else ''))
    if isinstance(ordg, (int, float)) and ordg > m0['grp']: print(f"No more than {m0['grp']} of this kind can be gathered here")
    res = J['res'] if 'res' in J else [0, 1 / 3, .5, .5][max(g, 2 if J.get('danger') else 0)]
    if g == 3 and not J.get('force'): print('NOT STARTED: too strong for a time skip. Ask the player, or send "force":1'); return
    if mode == 'spread' and 'res' not in J:
        for u in F: u['keep'] = [0, 1 / 3, .5, .5][max(G1[u['n']][0], 2 if J.get('danger') else 0)]
    hb = Battle(P, [clone(m0)])
    # rest line: the player's own, else half, or enough for two and a half hits when that is more
    line = lambda u: u['x']['mhp'] * (J['rest'] / 100 if 'rest' in J else max(.5, min(.8, (2.5 if max(picks) == 1 else 1.2 * max(picks)) * hb.raw(hb.E[0], u, 100) / u['x']['mhp'])))
    # alone: when normal shots only would be risky, she waits for the SP of two skills before the next fight
    need = {}
    for u in F:
        kk = [k['c'] for k in u.get('sk', {}).values() if 'p' in k and not k.get('manual') and not k.get('trap')]
        need[u['n']] = min(u['x']['msp'] * .6, 2 * min(kk)) if kk and not any(any(x is u for x in q) and any(x.get('r') == 'support' for x in q) for q in Gs) and risk([dict(u, sk={})], m0, n=200)[0] > .08 else 0
    days = J.get('days', 1); T = J.get('h', 8) * 3600; stop = 'time is over'; D = {}; K = {}; ev = []; G = {u['n']: dict(b=0, j=0, pt=0, sk=0) for u in P}
    b0 = {u['n']: (u['lv'], u['jlv'], u['hp'], u['sp']) for u in P}; ar0 = {a[0]: a[1] for a in me.get('ar', [])}; tr0 = {u['n']: u['tr'] for u in P if 'tr' in u}; had = set(J.get('had', [])) | set(S.get('had', [])) | {'Fly Wing'}
    beat = set()
    k0 = m0['k']; cardseen = J.get('card', 0); wt = J.get('wt'); used = 0; rest = 0; walk = []; cap = limit(m0); low = {u['n']: 1 for u in F}; sparks = 0
    pots = J.get('pot', []); pots = [dict(q, who=q.get('who', me['n']), left=q['have']) for q in ([pots] if isinstance(pots, dict) else pots)]
    timed = J.get('use', []); timed = [dict(q, who=q.get('who', me['n']), left=q['have']) for q in ([timed] if isinstance(timed, dict) else timed)]  # {n, h, have, v or wel}: works `h` hours, taken again when it ends, never for less than half of its time
    for q in timed:
        if q['who'] not in [u['n'] for u in F]: raise ValueError(f"{q['who']} is no fighter in this hunt")
        fields(q.get('v'), q['n'])
    for q in timed + pots:  # on: hours that one from before this hunt still works
        if q.get('on'): u = next(u for u in F if u['n'] == q['who']); u['buffs'].append(dict(n=q['n'], v=dict(q.get('v') or {'More': q.get('more', 0)}), left=int(q['on'] * 720), long=1, **({'wel': q['wel']} if q.get('wel') else {}))); u['x'] = derive(u)
    cures = J.get('heal', []); cures = [dict(q, used=0) for q in ([cures] if isinstance(cures, dict) else cures)]  # {n, hp, have, at}: drunk instead of sitting down, only when the player allows it
    for q in pots:
        if q['who'] not in [u['n'] for u in F]: raise ValueError(f"{q['who']} is no fighter in this hunt")
    for day in range(days):
        if day:
            for u in P: u['buffs'] = [b for b in u['buffs'] if not b.get('long')]; u['x'] = derive(u); u['hp'] = u['x']['mhp']; u['sp'] = u['x']['msp']
        end = T; half = 0
        if J.get('enc', 1):
            for i in range(math.ceil(T / 14400)):
                hh = min(4, T / 3600 - 4 * i); e = encounter(hh, J.get('danger'))
                if e == 'minor event': ev.append(f'day {day + 1}, part {i + 1}: minor event')
                elif e: end = int((4 * i + R.random() * hh) * 3600); half = e; break
        C = [dict(P=q, t=0, k=0, key=None, g=z) for q, z in zip(Gs, picks)]; brk = None
        while not brk:
            c = min(C, key=lambda x: x['t'])
            if c['t'] >= end: break
            fs = [u for u in c['P'] if u.get('r') != 'support']
            for q in pots:
                u = next((u for u in fs if u['n'] == q['who']), None)
                if u and q['left'] > 0 and T - c['t'] > 1800 and not any('More' in b['v'] for b in u['buffs']): drink(u, q); q['left'] -= 1
            for q in timed:
                u = next((u for u in fs if u['n'] == q['who']), None)
                if u and q['left'] > 0 and (q.get('now') or T - c['t'] >= q['h'] * 1800) and not any(b['n'] == q['n'] for b in u['buffs']): u['buffs'].append(dict(n=q['n'], v=dict(q.get('v', {})), left=int(q['h'] * 720), long=1, **({'wel': q['wel']} if q.get('wel') else {}))); u['x'] = derive(u); q['left'] -= 1
            key = tuple((u['lv'], next((a[0] for a in u.get('ar', []) if a[1] > 4), ''), tuple(sorted(b['n'] for b in u['buffs'] if b.get('long') and ('More' in b['v'] or b.get('wel')))), bool(u.get('tr'))) for u in fs)
            if key != c['key']: c['key'] = key; c['kph'], c['r'] = pace([dict(u, buffs=[b for b in u['buffs'] if b.get('long')]) for u in c['P']], m0, res, m0['sc'], 120 if c['g'] == 1 else 40, c['g']); c['kph'] *= 1 + (me.get('add', {}).get('Kills%', 0) if any(u is me for u in c['P']) else 0) / 100
            tot = sum(x.get('kph', 0) for x in C); kph = c['kph'] * min(1, cap / tot if tot else 1)
            if fs[0] is me and me.get('bow') and not any(a[1] > 0 for a in me['ar']): brk = 'no arrows left'; break
            sp = me.get('spark')
            if c['P'][0] is me and sp and sp.get('left', 0) <= 0 and J.get('spark', J.get('h', 8) >= 2) and T - c['t'] > 3600: ignite(me); sparks += 1
            w = [u for u in fs if u['sp'] < need[u['n']] and u['x']['spr'] > 0]
            if w: n = max(math.ceil((need[u['n']] - u['sp']) / (2 * u['x']['spr'])) for u in w); recover(c, n, 2); c['t'] += n * 5; rest += n * 5
            m = clone(m0); q = c['P']; size = max(1, min(c['g'], J.get('goal', 10 ** 9) - K.get(m0['kind'], 0))); M = gang(m0, size)
            if m['lv'] >= 10 and not m['mini'] and R.random() < size / J.get('strong', WX.get('strong', 300)):
                s = stronger(m); q = P if mode != 'alone' else c['P']; x = 3 if s['strong'] == 'Ringleader' else 0
                w = s['strong'], tuple((u['n'], u.get('busy', 1), next((z[0] for z in u.get('ar', []) if z[1] > 60), '')) for u in q)
                if w not in beat and grade(q, s, x)[0] >= (2 if not H else 3): walk.append(s['n']); c['t'] += 300; continue
                beat.add(w)  # once fine, it stays fine for the rest of the hunt: levels only go up
                size = 1; M = [s] + [clone(m) for _ in range(x)]
            for u in q: u['took'] = 0
            hop = jump and c['P'][0] is me and jump['left'] > 0 and (not jump.get('sp') or me['sp'] >= jump['sp'] + min([2 * k['c'] for k in me.get('sk', {}).values() if 'p' in k and not k.get('manual') and not k.get('trap')] or [0]))  # two attack skills stay possible
            if hop:
                jump['left'] -= 1; jump['used'] += 1; me['sp'] -= jump.get('sp', 0)
                if m0.get('wild') and len(M) == 1 and not M[0].get('strong') and chance(5): M = gang(m0, 2); size = 2  # lands between two
            h0 = [u['hp'] for u in fs]; b = quick_fight(q, M, res, 20, guard=.25); c['k'] += len(b.killed)
            for u in fs: low[u['n']] = min(low[u['n']], u['hp'] / u['x']['mhp'])
            rare = None
            for d in b.killed:
                nm = d['n'] if d.get('strong') else m0['kind']; K[nm] = K.get(nm, 0) + 1; m0['k'] += 1
                for u in P if not far else fs:
                    gain(u, d, party_share(P, J.get('also', 0)) if not far else 1 / len(fs), G[u['n']])
                nd = drops(d, D, me.get('add', {}).get('Drop%', 0) + sum(bufv(u, 'Drop%') for u in fs) / len(fs)) + carded(fs, d, D)
                if m0['k'] == 2000 and not cardseen and k0 < 2000 and not D.get(m0['cn']): D[m0['cn']] = 1; nd.append((m0['cn'], .1))
                for n, p in nd:
                    used += weight(n, J.get('w', {})) / (N if J.get('split', 1) else 1)
                    if (p <= .5 or n.endswith(' Card')) and n not in had: rare = n; had.add(n)
            bad = [u for u, h in zip(fs, h0) if h - u['hp'] > u['x']['mhp'] / 3 and u['hp'] < u['x']['mhp'] / 3]
            sec = 3600 * size / kph; sec = jumped(sec, b.n, m0['sc']) if hop else sec; idle = max(0, sec / 5 - b.n); c['t'] += max(sec, b.n * 5)
            low4 = [u['n'] for u in q if u.get('r') != 'support' and u['hp'] < u['x']['mhp'] * .25]
            if not b.over() and low4: brk = f"{', '.join(low4)} got away from a fight at a quarter of the HP"; break
            if any(u['hp'] <= 0 for u in fs): brk = 'SOMEBODY FELL: ' + ', '.join(u['n'] for u in fs if u['hp'] <= 0); break
            recover(c, idle, 1)
            for h in c['P']:
                if h.get('r') != 'support': continue
                kk = next((k for k in h['sk'].values() if 'hl' in k or 'heal' in k), None)
                while kk and h['sp'] >= 2 * kk['c']:
                    w = [x for x in fs if x['hp'] < x['x']['mhp'] * .7]
                    if not w: break
                    b.heal(h, min(w, key=lambda x: x['hp'] / x['x']['mhp']), kk)
            for q in cures:
                for u in fs:
                    if q.get('who', u['n']) != u['n']: continue
                    while q['used'] < q['have'] and u['hp'] < (u['x']['mhp'] * q['at'] / 100 if 'at' in q else line(u)): u['hp'] = min(u['x']['mhp'], u['hp'] + int(q['hp'] * (100 + 2 * u['x']['s']['VIT']) / 100 * (100 + u['x']['fx'].get('Item%', 0)) / 100)); q['used'] += 1
            w = [u for u in fs if u['hp'] < line(u)]
            if w:
                n = max(math.ceil((u['x']['mhp'] * .9 - u['hp']) / (2 * u['x']['hpr'])) for u in w); recover(c, n, 2); c['t'] += n * 5; rest += n * 5
            if bad and J.get('hard', 1): brk = 'one fight cost ' + bad[0]['n'] + ' more than a third of the HP and left less than a third'; break
            if rare and J.get('stoprare', 1): brk = 'rare find: ' + slots(rare); break
            if wt and wt[0] + used >= wt[1]: brk = 'the bag is full'; break
            if K.get(m0['kind'], 0) >= J.get('goal', 1e9): brk = 'goal reached'; break
        t = min(end if not brk else max(c['t'] for c in C), T)
        if brk or half: stop = brk or half; break
    hrs = day * T / 3600 + t / 3600
    n = N if J.get('split', 1) else 1; mine = {}; pr = J.get('price', {})
    for k, v in D.items():
        q = v // n + (R.random() < (v % n) / n)
        if q: mine[k] = q
    # state back
    for u, w in zip(P, W):
        for f in ('lv', 'jlv'): w[f] = u[f]
        w['exp'] = int(u['exp']); w['jexp'] = int(u['jexp']); x = derive(w); w['hp'] = min(int(u['hp']), x['mhp']); w['sp'] = min(int(u['sp']), x['msp'])
        if 'ar' in u: w['ar'] = bagar if u is me and J.get('ar') else u['ar']
        if 'tr' in u: w['tr'] = u['tr']
        for f in ('spark', 'memory'):
            if f in u: w[f] = dict(u[f], on=0, left=round(u[f].get('left', 0)))
    S['had'] = sorted(had)
    S['hero']['pts'] = S['hero'].get('pts', 0) + G[me['n']]['pt']; S['hero']['skp'] = S['hero'].get('skp', 0) + G[me['n']]['sk']
    tm = f"{int(hrs)} h {int(hrs * 60 % 60)} min"; kills = sum(K.values())
    print(f"STOP: {stop} after {tm} | {kills} kills, {kills / max(.01, hrs):.0f} an hour | {mode}{'' if max(picks) == 1 else ', groups of ' + '/'.join(map(str, picks))}, SP kept {res:.0%} | rests {rest / 60:.0f} min | Spark x{sparks} | lowest HP " + ', '.join(f"{a} {v:.0%}" for a, v in low.items()))
    for q in cures: print(f"POTIONS: {q['n']} {q['used']} used, {q['have'] - q['used']} left")
    if jump: print(f"JUMPS: {jump['used']}" + (f", {jump['left']} left" if 'have' in jump else ''))
    trs = [(u['n'], tr0[u['n']], u['tr']) for u in P if tr0.get(u['n']) != u.get('tr')]
    if trs: print('TRAPS USED: ' + ', '.join(f'{a} {b - c}, {c} left' for a, b, c in trs))
    if ev: print('EVENTS: ' + '; '.join(ev))
    if walk: print('WALKED ROUND (too strong): ' + ', '.join(walk))
    if n > 1: print('ALL LOOT: ' + ', '.join(f'{k} {v}' for k, v in D.items()))
    print(f"KILL COUNT {m0['kind']}: {k0} -> {m0['k']}" + ''.join(f' | step {s} reached' for s in (100, 500, 2000) if k0 < s <= m0['k']))
    a, z = b0[me['n']], me; J_ = lambda x: json.dumps(x, ensure_ascii=False)
    lvs = [[q, x, y] for q, x, y in (('Base Lv', a[0], z['lv']), ('Job Lv', a[1], z['jlv'])) if x != y]
    dr = sorted(mine.items(), key=lambda q: -q[1]); rr = {n_ for n_, p, _ in table(m0) if p <= .5 and n_ != 'Fly Wing'}
    ars = [['' + x[0], ar0[x[0]], x[1]] for x in me.get('ar', []) if ar0.get(x[0]) != x[1]]
    print('HR(' + J_(dict(h=f"{m0['kind']} hunt" + ('' if picks[0] == 1 else f", in groups of {picks[0]}"), me=[me['n'], me.get('job', ''), me['lv'], me['jlv']],
        cards=[['Time', tm, ''], ['Kills', str(kills), f"{kills / max(.01, hrs):.0f} an hour"], ['Base EXP', f"{G[me['n']]['b']:,.0f}", ''], ['Job EXP', f"{G[me['n']]['j']:,.0f}", '']], lv=lvs,
        bars=[['Base EXP', int(me['exp']), 200 * me['lv'] ** 2, 'amber', int(G[me['n']]['b'])], ['Job EXP', int(me['jexp']), 150 * me['jlv'] ** 2, 'blue', int(G[me['n']]['j'])]],
        kills=[[k, v] + (['strong one'] if k != m0['kind'] else []) for k, v in K.items()],
        drops=[['[!' + slots(k) + ']' if k in rr else slots(k), v, up(k), None] + ([pr[k]] if k in pr else []) for k, v in dr],
        res=[['HP', a[2], int(me['hp']), me['x']['mhp']], ['SP', a[3], int(me['sp']), me['x']['msp']]] + ars + ([[jump.get('n', 'Fly Wing'), jump['have'], jump['left']]] if jump and 'have' in jump else []) + [['Trap' + ('' if a_ == me['n'] else f' ({a_})'), b_, c_] for a_, b_, c_ in trs] + [[q['n'] + ('' if q['who'] == me['n'] else f" ({q['who']})"), q['have'], q['left']] for q in pots + timed] + [[q['n'], q['have'], q['have'] - q['used']] for q in cures if q['used']] + ([['Weight', int(wt[0]), int(round(wt[0] + used)), int(wt[1])]] if wt else []),
        party=[[u['n'], [b0[u['n']][2], int(u['hp']), u['x']['mhp']], f"Base Lv {b0[u['n']][0]}" + (f" → {u['lv']}" if u['lv'] != b0[u['n']][0] else '') + f", Job Lv {b0[u['n']][1]}" + (f" → {u['jlv']}" if u['jlv'] != b0[u['n']][1] else ''), ''] for u in P[1:]],
        stop=stop, n=[])) + ')')
    for q in timed + pots:
        z = next((b['left'] for u in F if u['n'] == q['who'] for b in u['buffs'] if b['n'] == q['n'] and b.get('long')), 0)
        if z > 60: print(f"STILL WORKING: {q['n']} ({q['who']}), {z / 720:.1f} h left. The next hunt of this day gets \"on\":{z / 720:.1f} in this row")
    print(f"HERO now: Base Lv {me['lv']} EXP {int(me['exp']):,} / {200 * me['lv'] ** 2:,}, Job Lv {me['jlv']} EXP {int(me['jexp']):,} / {150 * me['jlv'] ** 2:,}, new stat points {G[me['n']]['pt']}, new skill points {G[me['n']]['sk']}")
    for u in P[1:]: print(f"{u['n']} now: Base Lv {u['lv']} EXP {int(u['exp']):,}, Job Lv {u['jlv']} EXP {int(u['jexp']):,}, new points {G[u['n']]['pt']} / {G[u['n']]['sk']}, HP {int(u['hp'])}, SP {int(u['sp'])}")

# ---------------------------------------------------------------- fight, played round by round
def pack(b): return dict(care=b.care, A=b.A, E=b.E, n=b.n, res=b.res, used=b.used, killed=[e['n'] for e in b.killed], traps=b.traps)
def unpack(o):
    b = Battle(o['A'], o['E'], res=o['res']); b.n = o['n']; b.care = o.get('care', 0); b.used = o.get('used', []); b.traps = o.get('traps', []); b.killed = [e for e in b.E if e['n'] in o['killed']]; return b
def moves(b, u):
    """what the panel shows of everybody: w = steps a round, r = reach, aps = attacks a round, m = percent for one more, st = never walks"""
    x = u['x']; stop = any(u['ail'].get(q) for q in STOPS); a = 0 if stop else x['aps'] * (u.get('big') or {}).get('acts', 1)
    if u['ally']: o = dict(w=0 if stop or 'root' in u['ail'] else b.legs(u), r=u['rng'], aps=a, m=round(x['more']))
    else: o = dict(w=0 if stop or 'root' in u['ail'] else 5 if 'slow' in u['ail'] and u['step'] else u['step'], r=u['rng'], aps=a, st=int(u['still']))
    return {k: v for k, v in o.items() if v or k in ('w', 'aps')}
def apart(u, h):
    """steps between somebody and the helper of h. Places on one line: the hero 0, plus = towards the enemies, minus = behind; the helper stands beside the hero until she is sent somewhere"""
    return abs((0 if u is h else u.get('pos', 3)) - h.get('memory', {}).get('at', 0))
def place(b, J):
    """where friends and the helper stand, {"at": {"Friend": 14, "Healer": -6, "Memory": 8}}: stays until it is changed, 3 when nobody says anything"""
    h = b.A[0]
    if J.get('memory') and 'memory' in h: h['memory']['at'] = 0
    for n, d in (J.get('at') or {}).items():
        u = h['memory'] if n == 'Memory' and 'memory' in h else next((u for u in b.A[1:] if u['n'] == n), None)
        if u is None: raise ValueError(f'{n} is not with the hero in this fight')
        u['at' if u is h.get('memory') else 'pos'] = int(d)  # `at` of a person is the line for healing, the place is `pos`
def panel(h):  # more damage in percent, for the battle panel: `More X`, and `Dmg%` = everything, which the panel knows as ranged for a bow
    q = h.get('add', {}); v = {k[5:]: x for k, x in q.items() if k.startswith('More ')}
    if q.get('Dmg%') and h.get('bow'): v['ranged'] = round((100 + v.get('ranged', 0)) * (100 + q['Dmg%']) / 100 - 100, 1)
    return v
def view(b):
    near = b.A[0].get('memory', {}).get('near', 10)
    x = lambda u: ', '.join([f'{k} {v}' for k, v in u['ail'].items()] + [f"{q['n']} {q['left']}" for q in u['buffs']] + (['burning'] if u.get('burn') else []) + ([f"barrier {u['bar']['hp']} for {u['bar']['left']}"] if u.get('bar') else []) + ([f"wall {u['wall']['hits']} for {u['wall']['left']}"] if u.get('wall') else []) + ([f"covered by {u['cover']['by']} {u['cover']['left']}"] if u.get('cover') else []) + ([f"next hit x{u['mark']}"] if u.get('mark') else []) + [f"{q['n']} {q['left']}" for q in u.get('deb', [])] + ([f"casting {u['cast']['n']}, {u['cast']['left']} to go"] if u.get('cast') else []) + [f'{q} ready in {n:.0f}' for q, n in u.get('cdn', {}).items() if n > 0])
    print(f'-- round {b.n}' + (' | traps: ' + ', '.join(f"{z['n']} {z['at']} steps away" for z in b.traps) if b.traps else ''))
    for u in b.A: print(f"{u['n']}: HP {int(u['hp'])}/{u['x']['mhp']} SP {int(u['sp'])}/{u['x']['msp']} ATK {u['x']['atk']} Hit {u['x']['hit']} {x(u)}" + (f" | Spark {u['spark'].get('on', 0)} rounds, ready in {u['spark'].get('left', 0):.0f} min" if 'spark' in u else '') + (f" | {u['ar'][0][0]} {u['ar'][0][1]}" if u.get('ar') else '')
        + ' | widget ' + json.dumps([u['n'], u.get('job', ''), [int(u['hp']), u['x']['mhp']], [int(u['sp']), u['x']['msp']], 'fallen' if u['hp'] <= 0 else ', '.join(list(u['ail']) + ['casting'] * bool(u.get('cast'))), f"Lv {u['lv']}", [['Cast', u['cast']['of'] - u['cast']['left'] + 1, u['cast']['of'], 'purple']] if u.get('cast') else [], None if u is b.A[0] else abs(u.get('pos', 3)), dict(moves(b, u), b=[[q['n'], q['left']] for q in u['buffs'] if not q.get('long')], **({'far': 1} if 'memory' in b.A[0] and apart(u, b.A[0]) > near else {}))], ensure_ascii=False))
    h = b.A[0]; m = h.get('memory', {})
    if m.get('on', 0) > 0: print(f"Memory: {m['on']} rounds, {m.get('hits', 1) - m.get('took', 0)} blows left, stands {abs(m.get('at', 0)) or 1} steps from {h['n']}")
    print('widget me ' + json.dumps(dict(atk=h['x']['atk'], matk=h['x']['matk'], hit=h['x']['hit'], **({'vs': panel(h)} if panel(h) else {}), **({'pair': h['pair']} if h.get('pair') else {})), ensure_ascii=False))
    for e in b.E:
        t = e['x']; print(f"{e['n']}: HP {int(e['hp'])}/{t['mhp']} {x(e)}" + (f", {e['d']} steps" if e['hp'] > 0 else ', dead') + ' | widget ' + json.dumps([e['n'], f"{e['el']} · {e['size']} · {e['race']}", [int(e['hp']), t['mhp']], None, 'dead' if e['hp'] <= 0 else ', '.join(list(e['ail']) + ['casting'] * bool(e.get('cast'))), f"Lv {e['lv']}", [['Cast', e['cast']['of'] - e['cast']['left'] + 1, e['cast']['of'], 'purple']] if e.get('cast') else [], e['d'], dict(d=[t['hd'], t['sd']], md=[t['hm'], t['sm']], el=e['el'], f=t['flee'], **moves(b, e))], ensure_ascii=False))
def finish(S, b, J):
    P = [u for u in b.A if not u.get('guest')]; sh = party_share(P, J.get('also', S.get('battle', {}).get('also', 0)))  # guest: a called helper, takes no EXP and is gone after the fight
    for z in b.traps: next(w for w in P if w['n'] == z['by'])['tr'] += 1
    D = {}; G = {u['n']: dict(b=0, j=0, pt=0, sk=0) for u in P}
    for e in b.killed:
        for u in P:
            if u['hp'] > 0: gain(u, e, sh, G[u['n']])
        drops(e, D, S['hero'].get('add', {}).get('Drop%', 0)); carded([u for u in P if u.get('r') != 'support'], e, D)
    print('DROPS: ' + (', '.join(f'{k} {v}' for k, v in D.items()) or 'nothing'))
    for u in P:
        w = S['hero'] if S['hero']['n'] == u['n'] else next(q for q in S['party'] if q['n'] == u['n'])
        for f in ('lv', 'jlv', 'exp', 'jexp', 'hp', 'sp', 'ar', 'tr', 'spark', 'memory'):
            if f in u: w[f] = int(u[f]) if isinstance(u[f], float) else u[f]
        x = derive(w); w['hp'] = min(w['hp'], x['mhp']); w['sp'] = min(w['sp'], x['msp'])
        g = G[u['n']]; print(f"{u['n']}: +{g['b']:.0f} base, +{g['j']:.0f} job EXP, now Base Lv {u['lv']} ({int(u['exp']):,} / {200 * u['lv'] ** 2:,}), Job Lv {u['jlv']} ({int(u['jexp']):,} / {150 * u['jlv'] ** 2:,}), new points {g['pt']} / {g['sk']}, HP {int(u['hp'])}, SP {int(u['sp'])}")
    S.pop('battle', None)

def dice(t):
    q = re.match(r'(\d*)d(\d+)([+-]\d+)?$', t); L = [R.randint(1, int(q[2])) for _ in range(int(q[1] or 1))]; return L, sum(L) + int(q[3] or 0)

def main(v):
    SEEN.clear()
    c = v[0] if v else 'help'; t = v[1] if len(v) > 1 else '{}'
    if t.startswith('@'): t = open(t[1:], encoding='utf8').read()
    J = json.loads(t) if t.lstrip().startswith('{') else {}
    if J.get('seed') is not None: R.seed(J['seed'])
    if c == 'roll': print(*[f'{x}: {dice(x)}' for x in v[1:]], sep='\n'); return
    if c == 'enc': WX.update((json.load(open(FILE, encoding='utf8')).get('wx') or {}) if os.path.exists(FILE) else {}); print(encounter(float(v[1]) if len(v) > 1 else 4, 'danger' in v) or 'quiet'); return
    if c == 'road': x = R.random() * 100; print('REAL DANGER' if x < 3 else 'SCENE' if x < 15 else 'minor event' if x < 40 else 'quiet'); return
    if c == 'try': n = int(v[1]); p = 95 if 'spark' in v else 50; print(f'{sum(chance(p) for _ in range(n))} of {n} tries gave a point'); return
    if c == 'loot':
        D = {}; m = mob(J['mob']); m = stronger(m) if J.get('strong') else m
        for _ in range(J.get('n', 1)): drops(m, D)
        print(D or 'nothing'); return
    S = json.load(open(FILE, encoding='utf8')) if os.path.exists(FILE) else {}
    if c == 'trip': trip(J, S); return
    if c == 'undo': os.replace(FILE + '.old', FILE); print('back to the state before the last order'); return
    old = json.dumps(S, ensure_ascii=False)
    if c == 'set':
        for k, x in J.items():
            if k == 'party' and 'party' in S and not J.get('new'): S['party'] = [q for q in S['party'] if q['n'] not in [y['n'] for y in x]] + x
            elif k == 'hero' and 'hero' in S: S['hero'].update(x)
            elif k != 'new': S[k] = x
    WX.clear(); WX.update(S.get('wx') or {})
    P = [S['hero']] + S.get('party', []) if 'hero' in S else []
    if not P and c in ('check', 'hunt', 'fight', 'pass', 'threat'): raise ValueError('no hero yet, use set first')
    for n in J.get('with', []):
        if n not in [u['n'] for u in P]: raise ValueError(f'{n} is not in the party')
    if c in ('round', 'end') and 'battle' not in S: raise ValueError('no fight is running')
    if c in ('check', 'hunt', 'fight', 'threat'): auras([u for u in P if u is P[0] or u['n'] in J.get('with', [])])
    elif c in ('set', 'show', 'pass'): [auras([u]) for u in P]
    if c in ('set', 'show'):
        for u in P:
            miss = [k for k in ('n', 'lv', 'jlv', 'st', 'hpf', 'spf') if k not in u]
            if miss: raise ValueError(f"{u.get('n')}: missing {miss}")
            fields(u.get('add'), u['n']); fields(u.get('aura'), u['n'] + ', aura'); [fields(k.get('v'), f"{u['n']}, {n}") for n, k in u.get('sk', {}).items()]
            x = derive(u); print(f"{u['n']} Lv {u['lv']}/{u['jlv']}: HP {min(u.get('hp', 1e9), x['mhp'])}/{x['mhp']} SP {min(u.get('sp', 1e9), x['msp'])}/{x['msp']} ATK {x['atk']} MATK {x['matk']} DEF {x['hd']}+{x['sd']} MDEF {x['hm']}+{x['sm']} Hit {x['hit']} Flee {x['flee']} Crit {x['crit']}% attacks {x['aps']} ({x['more']:.0f}% for one more) back per round {x['hpr']} HP {x['spr']} SP" + (f" on foot {x['walk']:+.0f}%" if x['walk'] else ''))
            if u.get('aura'): print(f"  {u['n']} gives everybody who is with him or her: " + ', '.join(f'{k} {v:+}' for k, v in u['aura'].items()))
    elif c == 'check':
        m = mob(J['mob']); Q = [live(u) for u in P if u is P[0] or u['n'] in J.get('with', [])]; fit(Q, m); print(*upkeep(Q), sep='\n') if J.get('upkeep', 1) and len(Q) > 1 else 0; g = grade(Q, m, J.get('more', 0)); k, r = pace([dict(u) for u in Q], m, [0, 1 / 3, .5, .5][g[0]], m['sc'])
        if 'group' in J:
            for a, b, w, l, f in sorted(styles(Q, m, J['group'] or None)): print(f"{'one by one' if a == 1 else f'groups of {a}'}: {WORD[w]}, costs {l:.0%}, {b:.0f} kills an hour with rests")
        print(f"{m['n']}: {WORD[g[0]]}. A fight costs {g[1]:.0%} of max HP, somebody falls in {g[2]:.1%}. {r:.1f} rounds each, {k:.0f} kills an hour"); return
    elif c == 'threat': threat([u for u in P if u is P[0] or u['n'] in J.get('with', [])], J); return
    elif c == 'hunt': (hunts if J.get('kinds') else hunt)(S, J)
    elif c == 'fight':
        E = []
        for i, o in enumerate(J['mobs']):
            e = mob(o, o.get('n') if isinstance(o, dict) else None)
            if len(J['mobs']) > 1 and not (isinstance(o, dict) and o.get('n')): e['n'] += ' ' + chr(65 + i)
            if isinstance(o, dict):
                if o.get('strong'): e = stronger(e, o['strong'])
                if 'd' in o: e['d'] = o['d']
                if 'hp' in o: e['hp'] = o['hp']
            E.append(e)
        b = Battle([live(u) for u in P if u is P[0] or u['n'] in J.get('with', [])], E, J.get('d', 20), J.get('res', 0)); place(b, J); J.get('buffs', 1) and b.ready(); S['battle'] = pack(b); view(b)
        if J.get('also'): S['battle']['also'] = J['also']
    elif c == 'round':
        b = unpack(S['battle']); b.log = []; al = {u['n']: u for u in b.A}; place(b, J)
        for q in ('spark', 'memory'):
            if J.get(q) in (1, True): J[q] = b.A[0]['n']
            if not J.get(q): J[q] = None; continue
            if q not in al.get(J[q], {}): raise ValueError(f'{J[q]} has no {q} in this fight')
            if al[J[q]][q].get('left', 0) > 0: raise ValueError(f"{q} is not ready, {al[J[q]][q]['left']:.0f} min left")
        for q, ok in (('act', al), ('q', al), ('mob', {e['n'] for e in b.E})):
            for n in J.get(q) or {}:
                if n not in ok: raise ValueError(f'{n} is not in this fight ({", ".join(ok)})')
        for n, q in (J.get('q') or {}).items(): fields(q.get('v'), q.get('n', n))
        for n, o in (J.get('act') or {}).items():
            q = o.partition('>')[0].replace('drag', '').strip()
            if al[n].get('cdn', {}).get(q, 0) > 0: raise ValueError(f"{q} is not ready, {al[n]['cdn'][q]:.0f} rounds left")
        for n, g in (J.get('big') or {}).items():  # changes a big monster in the middle of the fight: cold water {"acts": 1}, noise {"away": {...}}
            e = next((e for e in b.E if e['n'] == n), None)
            if not e: raise ValueError(f'{n} is not in this fight')
            e.setdefault('big', {}).update({k: v for k, v in g.items() if k not in ('aps', 'mv')})
            if 'aps' in g: e['x']['aps'] = g['aps']  # attacks a round
            if 'mv' in g: e['mv'] = [g['mv']] if isinstance(g['mv'], dict) else g['mv'] or []  # another special move, 0 = none
        auto = [dict(q, used=0) for q in ([J['auto']] if isinstance(J.get('auto'), dict) else J.get('auto') or [])]
        for i in range(J.get('n', 1)):
            if b.over(1): break
            for u in b.up(b.A) if auto else []:
                q = next((q for q in auto if q['used'] < q['have'] and q.get('who', u['n']) == u['n'] and u['hp'] < u['x']['mhp'] * q.get('at', 50) / 100), None)
                if q and u['n'] not in (J.get('q') or {}): J['q'] = dict(J.get('q') or {}, **{u['n']: {'n': q['n'], 'hp': q['hp']}}); q['used'] += 1
            if J.get('ar'): b.A[0]['ar'].sort(key=lambda a: a[0] != J['ar'])
            b.round(J.get('act'), J.get('q'), J.get('mob'), J.get('spark'), J.get('memory')); J['spark'] = J['memory'] = J['q'] = None
        print('\n'.join(b.log)); [print(f"POTIONS: {q['n']} {q['used']} used, {q['have'] - q['used']} left") for q in auto]; view(b); S['battle'] = dict(pack(b), **({'also': S['battle']['also']} if S['battle'].get('also') else {}))
        if b.over(1) and any(u['hp'] > 0 for u in b.A): finish(S, b, J)
    elif c == 'end': finish(S, unpack(S['battle']), J)
    elif c == 'pass':
        n = int(J.get('min', 0) * 12)
        for u in P:
            x = derive(u); k = 2 / (1 - S['hero'].get('add', {}).get('Rest%', 0) / 100) if J.get('sit') else 1; f = J.get('bed')
            u['hp'] = x['mhp'] if f else int(min(x['mhp'], u.get('hp', x['mhp']) + x['hpr'] * n * k)); u['sp'] = x['msp'] if f else int(min(x['msp'], u.get('sp', x['msp']) + x['spr'] * n * k))
            for q in ('spark', 'memory'):
                if q in u: u[q]['left'] = 0 if f else max(0, round(u[q].get('left', 0) - n / 12))
            print(f"{u['n']}: HP {u['hp']}, SP {u['sp']}")
    else: print(__doc__ + '\nset show check hunt fight round end pass loot roll enc road trip try undo'); return
    if J.get('dry'): print('(dry run, nothing kept)'); return
    if c != 'show':
        new = json.dumps(S, ensure_ascii=False); json.loads(new)
        for name, text in ([(FILE + '.old', old)] if os.path.exists(FILE) else []) + [(FILE, new)]:
            with open(name + '.tmp', 'w', encoding='utf8') as f: f.write(text)
            os.replace(name + '.tmp', name)
if __name__ == '__main__':
    # everything is printed at the end: a reader that stops early (head) must never stop the saving
    import io, contextlib
    out = io.StringIO(); bad = 0
    try:
        with contextlib.redirect_stdout(out): main(sys.argv[1:])
    except Exception as e:
        if os.environ.get('RPG_DEBUG'): sys.stdout.write(out.getvalue()); raise
        out.write(f'ERROR, nothing was changed: {type(e).__name__}: {e}. Check the names and the table row.\n'); bad = 1
    try: sys.stdout.write(out.getvalue()); sys.stdout.flush()
    except BrokenPipeError: os.dup2(os.open(os.devnull, os.O_WRONLY), sys.stdout.fileno())
    sys.exit(bad)
