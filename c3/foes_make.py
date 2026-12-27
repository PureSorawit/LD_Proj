"""makes foes.json: name -> skills, from the skill list of the original game, fitted to our rounds of 5 seconds"""
import yaml,collections,json,re,math
P='/home/claude/ra/rathena/db/re/'
db=yaml.safe_load(open(P+'mob_db.yml'))['Body']; byid={m['Id']:m for m in db}
sk=collections.defaultdict(list)
for l in open(P+'mob_skill_db.txt',encoding='utf8'):
    c=l.rstrip('\n').split(',')
    if c[0].isdigit(): sk[int(c[0])].append(c)
A={}
def el(n,e,nm): A[n]=lambda l:dict(n=nm,el=e,x=min(100+25*(l-1),175))
for n,e,nm in (('GROUND','earth','Earth attack'),('FIRE','fire','Fire attack'),('WATER','water','Water attack'),('WIND','wind','Wind attack'),('POISON','poison','Poison attack'),('HOLY','holy','Holy attack'),('DARKNESS','shadow','Shadow attack'),('UNDEAD','undead','Undead attack'),('TELEKINESIS','ghost','Ghost attack')): el(f'NPC_{n}ATTACK',e,nm)
def st(n,nm,s,rd,x=100): A[n]=lambda l:dict(n=nm,x=x,st=s,rd=rd)
st('NPC_STUNATTACK','Stun attack','stun',1); st('NPC_SILENCEATTACK','Silence attack','silence',2); st('NPC_BLINDATTACK','Blind attack','blind',2); st('NPC_CURSEATTACK','Curse attack','curse',2); st('NPC_SLEEPATTACK','Sleep attack','sleep',2); st('NPC_POISON','Poison','poison',3); st('TF_POISON','Envenom','poison',3,120); st('NPC_PETRIFYATTACK','Stone attack','freeze',1); st('NPC_BLEEDING','Deep wound','poison',3); st('TF_SPRINKLESAND','Sand attack','blind',2,130)
def add(i_,**k): A[i_]=lambda l,k=k:dict(k)
add('NPC_CRITICALSLASH',n='Critical slash',x=120,pierce=1); add('NPC_CRITICALWOUND',n='Critical wound',x=130); A['NPC_GUIDEDATTACK']=lambda l:dict(n='Guided attack',x=min(100+15*(l-1),160),sure=1)
A['NPC_COMBOATTACK']=lambda l:dict(n='Combo',x=60,hits=min(l+2,4)); add('NPC_RANDOMATTACK',n='Wild attack',x=130); add('NPC_PIERCINGATT',n='Piercing attack',x=110,pierce=1)
add('NPC_MENTALBREAKER',n='Mental break',x=100,sp=15); add('NPC_LICK',n='Lick',x=50,sp=15,st='stun',rd=1); add('NPC_BLOODDRAIN',n='Blood drain',x=100,drain=100); add('NPC_ENERGYDRAIN',n='Energy drain',x=100,mag=1,drain=100); add('NPC_VAMPIRE_GIFT',n='Vampire gift',x=120,near=5,drain=50)
for n,nm in (('ARMORBRAKE','Armor break'),('SHIELDBRAKE','Shield break'),('HELMBRAKE','Helm break')): add('NPC_'+n,n=nm,x=130,br=['DEF',25])
add('NPC_WEAPONBRAKER',n='Weapon break',x=130,br=['ATK',15]); add('RG_STRIPARMOR',n='Strip armor',x=0,br=['DEF',30]); add('RG_STRIPWEAPON',n='Strip weapon',x=0,br=['ATK',25]); add('ST_FULLSTRIP',n='Full strip',x=0,br=['DEF',40])
A['SM_BASH']=lambda l:dict(n='Bash',x=min(100+30*l,250)); A['MC_MAMMONITE']=lambda l:dict(n='Mammonite',x=min(100+30*l,280)); A['SM_MAGNUM']=lambda l:dict(n='Magnum Break',x=min(100+15*l,220),near=3,push=3,el='fire')
A['AS_SONICBLOW']=lambda l:dict(n='Sonic Blow',x=min(20+3*l,40),hits=8); add('NPC_SPLASHATTACK',n='Splash attack',x=110,near=2); add('KN_BRANDISHSPEAR',n='Brandish Spear',x=220,near=3); add('KN_BOWLINGBASH',n='Bowling Bash',x=230,near=2,push=3); add('LK_SPIRALPIERCE',n='Spiral Pierce',x=60,hits=5,rng=5)
add('KN_SPEARSTAB',n='Spear Stab',x=170,push=4,rng=5); add('KN_PIERCE',n='Pierce',x=80,hits=3); add('KN_SPEARBOOMERANG',n='Spear Boomerang',x=180,rng=14); add('NPC_RANGEATTACK',n='Ranged attack',x=100,rng=14); add('AC_DOUBLE',n='Double Strafe',x=95,hits=2,rng=20); add('AC_SHOWER',n='Arrow Shower',x=130,rng=20,gr=3,push=2); add('AC_CHARGEARROW',n='Charge Arrow',x=150,rng=20,push=6); add('SN_SHARPSHOOTING',n='Focused Arrow Strike',x=220,rng=20); add('AS_GRIMTOOTH',n='Grimtooth',x=140,rng=10,gr=2); add('TF_THROWSTONE',n='Stone Fling',x=60,rng=14)
add('CR_SHIELDCHARGE',n='Smite',x=130,st='stun',rd=1,push=5); add('CR_HOLYCROSS',n='Holy Cross',x=100,hits=2,el='holy',st='blind',rd=2); add('CR_GRANDCROSS',n='Grand Cross',x=200,near=3,el='holy',big=1); add('NPC_GRANDDARKNESS',n='Grand Darkness',x=200,near=4,el='shadow',big=1); add('NPC_DARKCROSS',n='Dark Cross',x=100,hits=2,el='shadow',st='curse',rd=2); add('RG_INTIMIDATE',n='Snatch',x=160); add('NPC_PULSESTRIKE',n='Pulse Strike',x=130,near=6,push=4); add('ASC_METEORASSAULT',n='Meteor Assault',x=200,near=3,st='blind',rd=2); add('ASC_BREAKER',n='Soul Destroyer',x=220,rng=14)
def bolt(n,nm,e): A[n]=lambda l:dict(n=nm,x=min(60+15*l,200),mag=1,el=e,rng=14,mc=1)
bolt('MG_FIREBOLT','Fire Bolt','fire'); bolt('MG_COLDBOLT','Cold Bolt','water'); bolt('MG_LIGHTNINGBOLT','Lightning Bolt','wind'); bolt('WZ_EARTHSPIKE','Earth Spike','earth'); bolt('MG_SOULSTRIKE','Soul Strike','ghost'); bolt('WZ_WATERBALL','Water Ball','water'); bolt('WZ_JUPITEL','Jupitel Thunder','wind'); bolt('NPC_DARKSTRIKE','Dark Strike','shadow'); bolt('NPC_DARKTHUNDER','Dark Thunder','shadow'); bolt('NPC_MAGICALATTACK','Magic attack',None); bolt('MG_NAPALMBEAT','Napalm Beat','ghost'); bolt('HW_NAPALMVULCAN','Napalm Vulcan','ghost')
def gr(i_,nm,e,x,**k): A[i_]=lambda l:dict(n=nm,x=x,mag=1,el=e,rng=14,gr=3,mc=1,**k)
gr('MG_FIREBALL','Fire Ball','fire',130); gr('MG_THUNDERSTORM','Thunder Storm','wind',150); gr('WZ_HEAVENDRIVE',"Heaven's Drive",'earth',160); gr('WZ_FIREPILLAR','Fire Pillar','fire',150); gr('WZ_METEOR','Meteor Storm','fire',250,big=1); gr('WZ_VERMILION','Lord of Vermilion','wind',250,big=1); gr('WZ_STORMGUST','Storm Gust','water',250,big=1,st='freeze',rd=1); gr('NPC_COMET','Comet',None,280,big=1)
add('WZ_SIGHTRASHER',n='Sightrasher',x=150,mag=1,el='fire',near=5); add('WZ_FROSTNOVA',n='Frost Nova',x=110,mag=1,el='water',near=3,st='freeze',rd=1); add('MG_FROSTDIVER',n='Frost Diver',x=110,mag=1,el='water',rng=14,st='freeze',rd=1,mc=1)
for n,nm,e in (('DARKBREATH','Dark Breath','shadow'),('FIREBREATH','Fire Breath','fire'),('DARKNESSBREATH','Darkness Breath','shadow')): add('NPC_'+n,n=nm,x=240,el=e,rng=14,sure=1,big=1)
add('NPC_HELLJUDGEMENT',n="Hell's Judgement",x=260,near=10,el='shadow',st='curse',rd=2,big=1); add('NPC_EARTHQUAKE',n='Earthquake',x=100,hits=3,near=12,pierce=1,big=1,nostop=1)
for n,nm,s,rd in (('SILENCE','Wide silence','silence',2),('SLEEP','Wide sleep','sleep',1),('CURSE','Wide curse','curse',2),('STUN','Wide stun','stun',1),('FREEZE','Wide freeze','freeze',1),('STONE','Wide petrify','freeze',1),('BLEEDING','Wide bleeding','poison',3)): add('NPC_WIDE'+n,n=nm,x=0,near=8,st=s,rd=rd)
add('NPC_DRAGONFEAR',n='Dragon Fear',x=0,near=8,st='silence',rd=2); add('MG_STONECURSE',n='Stone Curse',x=0,rng=4,st='freeze',rd=1); add('PR_LEXDIVINA',n='Lex Divina',x=0,rng=14,st='silence',rd=2); add('AL_DECAGI',n='Decrease AGI',x=0,rng=14,st='slow',rd=3); add('WZ_QUAGMIRE',n='Quagmire',x=0,rng=14,gr=3,st='slow',rd=2); add('BS_HAMMERFALL',n='Hammer Fall',x=40,near=4,st='stun',rd=1); add('NPC_STOP',n='Stop',x=0,rng=10,st='root',rd=1); add('PF_SPIDERWEB',n='Spider Web',x=0,rng=10,st='root',rd=2); add('SA_DISPELL',n='Dispell',x=0,rng=14,wipe=1)
add('MO_BODYRELOCATION',n='Snap',leap=1); add('NPC_SELFDESTRUCTION',n='Self-destruction',x=260,near=3,die=1,nocd=1)
add('AL_HEAL',n='Heal',heal=1); add('NPC_POWERUP',n='Power Up',up=['atk',40],rd=4); add('BS_MAXIMIZE',n='Maximize Power',up=['atk',15],rd=4)
for n,nm in (('NPC_AGIUP','Agi Up'),('AL_INCAGI','Increase AGI'),('KN_TWOHANDQUICKEN','Two-Hand Quicken'),('BS_ADRENALINE','Adrenaline Rush'),('NPC_SPEEDUP','Speed Up')): add(n,n=nm,up=['aps',1],rd=3)
add('CR_AUTOGUARD',n='Guard',fx=['Block',25],rd=4); add('CR_REFLECTSHIELD',n='Reflect Shield',fx=['Reflect',20],rd=6)
for n,nm,v,r in (('HP_ASSUMPTIO','Assumptio',30,4),('NPC_KEEPING','Keeping',50,2),('NPC_DEFENDER','Defender',35,3),('NPC_BARRIER','Barrier',50,2),('NPC_STONESKIN','Stone Skin',40,3)): add(n,n=nm,prot=v,rd=r)
add('AL_PNEUMA',n='Pneuma',pneu=1,rd=1)
ALIAS={'Petite (sky)':1156,'Petite (earth)':1155,'Goblin (knife)':1122,'Goblin (flail)':1123,'Goblin (hammer)':1125,'Male Thief Bug':1054,'Picky in the shell':1050,'Marduk (floor 3)':1140}
def scale(m,cap=999):
    L=min(m['Level'],cap); ag=-(-L//2); el=(m.get('Element') or 'Neutral').lower(); el={'dark':'shadow'}.get(el,el)
    race=(m.get('Race') or 'Formless').lower(); race={'demihuman':'demi-human'}.get(race,race)
    return f"| {m['Name']} | {L} | {round(.5*(40+8*L+1.6*L*L))} | {round(6+2.5*L+.03*L*L)} | {L} + {L//2} | {ag} | {el}, {(m.get('Size') or 'Small').lower()}, {race} | {10+6*L} / {round(.6*(10+6*L))} | aggressive | Jellopy 1 |"
def moves(m):
    out={}; boss=m.get('MvpExp',0)>0
    for c in sk[m['Id']]:
        name=c[1].split('@')[1]; state=c[2]; l=int(c[4]); rate=int(c[5])/10000; ms=int(c[6]); dl=int(c[7]); cond=c[10]; cv=c[11] if len(c)>11 else ''
        if name=='NPC_SUMMONSLAVE' and cond in('slavele','onspawn','always'):
            ids=[int(x) for x in c[12:17] if x.strip().isdigit()]; hs=[byid[i] for i in ids if i in byid and byid[i].get('Hp',0)>0]
            if hs and cond!='onspawn': out['CALL']=dict(n='Call',call=[scale(h,m['Level']) for h in {h['Id']:h for h in hs}.values()][:3],k=min(l,5 if boss else 3),when=min(int(cv) if cv.isdigit() else 2,5 if boss else 1),p=100,cd=max(2,round(dl/5000)))
            continue
        if name not in A or state in('idle','walk','loot') and name not in('HP_ASSUMPTIO',): continue
        if cond in('skillused','casttargeted','rudeattacked','groundattacked','masterhpltmaxrate','masterattacked','friendstatuson','alchemist') : continue
        if c[9]=='friend' and name=='AL_HEAL' and name in out: continue
        k=A[name](l); far=state in('chase','follow','any','anytarget','berserk') ; near=state in('attack','angry','any','anytarget','berserk','idle','dead')
        if state=='dead': continue
        tries=max(1,5000/max(500,m.get('AttackDelay',1500))); p=100*(1-(1-min(rate,1))**tries)
        if k.pop('mc',0) and (ms>=1000 or k['x']>=180) or k.get('big') or k.get('leap') or name in('NPC_SELFDESTRUCTION','SN_SHARPSHOOTING','LK_SPIRALPIERCE') and ms: k['cast']=1
        k.pop('big',None) if not boss else 0
        k.pop('nocd',None); k['p']=round(min(p,100)); k['cd']=max(1,min(24,round(dl/5000)))
        if cond=='myhpltmaxrate' and cv.isdigit(): k['hp']=int(cv)
        elif name=='AL_HEAL': k['hp']=60
        if cond=='longrangeattacked': k['by']='far'
        if cond=='closedattacked': k['by']='close'
        o=out.get(name)
        if o: far=far or o['far']; near=near or o['nr']; k=o if o['p']>=k['p'] else k
        k['far']=int(far and ('rng' in k or 'leap' in k or 'near' in k and k['near']>=8)); k['nr']=int(near); out[name]=k
    L=[]
    for k in out.values():
        if 'call' in k: L.append(k); continue
        if not k['far'] and not k['nr']: continue
        if k['far'] and k['nr']: del k['nr'],k['far']; k['w']='both'
        else: k['w']='far' if k['far'] else 'near'; del k['nr'],k['far']
        L.append({a:b for a,b in k.items() if b is not None})
    return L
F={}
for m in db:
    if m['Id']>2500 or m.get('Hp',0)<20 or m.get('Attack',0)<=0: continue
    n=m['Name']; v=moves(m)
    if v and n not in F: F[n]=v
for a,i in ALIAS.items():
    v=moves(byid[i]); 
    if v: F[a]=v
json.dump(F,open('/home/claude/ld_proj/c3/foes.json','w'),separators=(',',':'),ensure_ascii=False)
print(len(F),sum(map(len,F.values())),len(open('/home/claude/ld_proj/c3/foes.json').read()))
for n in ('Golden Thief Bug','Baphomet','Minorous','Matyr','Angeling','Mummy','Verit','Marc','Strouf'): print(n,json.dumps(F.get(n))[:1100])
