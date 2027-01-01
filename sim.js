/* Rye or Die: the simulation. No page, no sound, no drawing, no clock: the same file runs in the browser and in Node.
 A run is changed only by step(), give(), reroll(), skip() and levelUp(). The same seed, view and inputs give the same run in the same JavaScript engine.
 Everything worth showing is reported through the optional callbacks in `on`; they must not change the run, except that `level` may open a choice. */
(function(root,make){const m=make();if(typeof module=='object'&&module.exports)module.exports=m;else root.RyeSim=m})(globalThis,function(){
'use strict';
const PI=Math.PI,TAU=PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v;
/* ---------- data ---------- */
const WP={
kosa:{n:'Kosa',d:'Široký sek před tebou.',ev:'slivovice',en:'Smrtka',ed:'Seká dokola a pije krev.',s:l=>({dmg:18+7*l,cd:1.12-.07*l,r:48+6*l})},
sekery:{n:'Sekery',d:'Vyletí, prosekají se skrz a vrátí se.',ev:'toporo',en:'Mýtina',ed:'Osm obřích seker do všech stran.',s:l=>({dmg:12+5*l,cd:1.7-.1*l,n:1+(l>>1)})},
cepy:{n:'Cepy',d:'Ostnaté koule krouží kolem tebe.',ev:'brousek',en:'Mlátička',ed:'Dva prstence, které se nezastaví.',s:l=>({dmg:9+4*l,n:1+Math.ceil(l*.7),r:38+4*l})},
vidle:{n:'Vidle',d:'Rychlé rány tam, kam míříš.',ev:'ctyrlistek',en:'Peklo z vidlí',ed:'Nekonečný vějíř skrz celou hordu.',s:l=>({dmg:11+4*l,cd:.85-.07*l,n:1+(l>>1),p:1+l})},
smola:{n:'Vařící smola',d:'Rozleje hořící louže mezi nepřátele.',ev:'cesnek',en:'Očistec',ed:'Hoří ti země pod nohama všude, kudy jdeš.',s:l=>({dmg:5+2.2*l,cd:3.2-.2*l,n:1+(l>>1),r:22+3*l,t:3+.3*l})},
perun:{n:'Perun',d:'Blesky trhají náhodné cíle.',ev:'podkova',en:'Hněv Perunův',ed:'Bouře, která nepřestává.',s:l=>({dmg:22+9*l,cd:1.9-.14*l,n:1+l,r:16+2*l})},
mlyn:{n:'Mlýnský kámen',d:'Převálcuje všechno v cestě.',ev:'chleba',en:'Rozemleto',ed:'Tři obří kameny drtí celé pole.',s:l=>({dmg:26+10*l,cd:3.3-.22*l,n:1+(l>>2),r:11+l})},
zvon:{n:'Zvon',d:'Rázová vlna odhodí hordu od tebe.',ev:'boty',en:'Umíráček',ed:'Každý úder zlomí a zpomalí celé okolí.',s:l=>({dmg:14+6*l,cd:3-.2*l,r:58+9*l})},
srpy:{n:'Skákavé srpy',d:'Přeskakují z nepřítele na nepřítele.',ev:'rukavice',en:'Žně',ed:'Skáčou, dokud je koho kosit.',s:l=>({dmg:16+7*l,cd:1.5-.1*l,n:1+(l>>1),j:4+l})},
hromnice:{n:'Hromničky',d:'Svíce na zemi, která vybuchne pod nepřítelem.',ev:'ruzenec',en:'Hromobití',ed:'Každý výbuch přivolá blesky.',s:l=>({dmg:24+10*l,cd:1.9-.13*l,r:26+3*l,n:1+(l>>2)})},
vcely:{n:'Včely',d:'Roj si cíle hledá sám.',ev:'kalendar',en:'Rozzuřený roj',ed:'Dvojnásobný roj, který zpomaluje.',s:l=>({dmg:5+2.2*l,cd:3.6-.2*l,n:2+l,t:3})},
kohout:{n:'Červený kohout',d:'Běhá mezi nepřáteli a zapaluje pole.',ev:'zastera',en:'Požár',ed:'Celé hejno a všude oheň.',s:l=>({dmg:8+3*l,cd:4-.25*l,n:1+(l>>2),t:3+.3*l})},
meluzina:{n:'Meluzína',d:'Poryv větru odnese a zpomalí hordu.',ev:'kolovrat',en:'Vichřice',ed:'Vítr fouká do všech stran naráz.',s:l=>({dmg:10+4*l,cd:2.2-.14*l,n:1+(l>>2),r:13+2*l})}};
const LB={dmg:'Poškození',cd:'Prodleva',r:'Dosah',n:'Počet',p:'Průraz',j:'Skoky',t:'Trvání'};
const PS={slivovice:['Slivovice','+12 % poškození'],brousek:['Brousek','Útoky o 7 % častěji'],boty:['Vysoké boty','+8 % rychlost chůze'],chleba:['Bochník','+20 zdraví a doléčení'],podkova:['Podkova','+35 % dosah sběru'],toporo:['Dlouhé topůrko','+9 % velikost útoků'],ctyrlistek:['Čtyřlístek','+7 % šance na kritický zásah'],cesnek:['Česnek','Hojení 0,5 za vteřinu a o 1 menší zranění'],
rukavice:['Kožené rukavice','Kritický zásah o 25 % silnější'],ruzenec:['Růženec','+12 % štěstí'],kalendar:['Stoletý kalendář','+8 % zkušeností'],zastera:['Kovářská zástěra','O 2 menší zranění'],kolovrat:['Kolovrat','Louže, kameny, včely a kohouti vydrží o 12 % déle']};
const CH={znec:['Žnec','znec','kosa','Kosa, +20 zdraví',0],drev:['Dřevorubec','drev','sekery','Sekery, +10 % poškození',200],kov:['Kovářka','kov','cepy','Cepy, +12 % rychlost',500]};
// permanent stats: name, effect of one level, max level, base price (see upCost in game.js), icon
const UP={
sila:['Síla','+8 % poškození',5,40,'pest'],
utok:['Rychlost útoku','Útoky o 5 % častěji',5,45,'brousek'],
krt:['Kritický zásah','+3 % šance na kritický zásah',5,35,'terc'],
kdm:['Drtivost','Kritický zásah o 30 % silnější',4,40,'lebka'],
obl:['Velikost útoků','+7 % velikost útoků',5,45,'toporo'],
trv:['Výdrž útoků','Louže, kameny a vidle vydrží o 12 % déle',4,30,'hodiny'],
poc:['Počet střel','+1 kus u každé zbraně, kosa seká i dozadu',2,400,'trojce'],
zdr:['Zdraví','+12 zdraví',6,30,'srdce'],
reg:['Regenerace','Hojení 0,2 za vteřinu',5,35,'cesnek'],
arm:['Zbroj','O 1 menší zranění',3,90,'stit'],
ryc:['Rychlost','+4 % rychlost chůze',5,30,'boty'],
mag:['Přitažlivost','+20 % dosah sběru',4,25,'podkova'],
ste:['Štěstí','Víc kořisti, lepší truhly a občas čtvrtá karta',5,50,'ctyrlistek'],
gro:['Chamtivost','+12 % grošů',5,45,'gros'],
xp:['Učenlivost','+7 % zkušeností',5,50,'kniha'],
hod:['Nová volba','+1 přehození karet za hru',3,60,'kostka'],
ziv:['Druhý dech','Jednou za hru vstaneš z mrtvých',1,400,'svice']};
// hp, speed, damage, xp tier value, radius, blood colour flag
const EN={imp:[9,40,5,1,6],umr:[15,33,6,1,6],bub:[26,28,8,2,7],blu:[12,58,5,1,6],vlk:[30,66,8,2,8],vod:[46,30,8,3,8],hej:[85,31,12,4,9],cert:[130,43,14,6,9],snop:[1,0,0,0,7],pol:[1,38,22,60,16],mur:[9,46,4,1,6],div:[34,62,8,2,7],par:[62,24,10,3,9],jez:[52,30,9,3,8],san:[150,40,14,6,10],klek:[1,40,24,60,16]};
/* ---------- maps ----------
 hp, dmg, gold: multipliers of the map, waves: [minute, {enemy: weight}], big: giants, later ones come later,
 bosses: [second, enemy, name, health]; the last one ends the run. */
const MAPS={
pole:{n:'Žitné pole',hp:1,dmg:1,gold:1,big:['bub','vlk','hej','cert'],bosses:[[180,'vlk','Vlčí král',38],[360,'vod','Starý hastrman',75],[540,'cert','Luciper',110],[720,'pol','Polednice',1]],
 waves:[[0,{imp:1}],[.7,{imp:5,umr:3}],[1.7,{umr:5,imp:4,bub:3}],[2.8,{umr:4,vlk:3,bub:3}],[3.8,{blu:5,bub:4,imp:6}],[5,{vlk:5,vod:2,umr:8}],[6.2,{hej:3,imp:12,blu:3}],[7.5,{vod:3,vlk:5,umr:8,hej:2}],[8.8,{cert:3,imp:12,blu:4}],[10,{cert:4,hej:4,vlk:6,umr:8}],[11,{cert:5,vod:3,imp:14,hej:4,blu:4}]]},
hvozd:{n:'Černý hvozd',hp:1.2,dmg:1.1,gold:1.3,big:['div','par','hej','jez'],bosses:[[180,'par','Pařezí děd',24],[360,'jez','Ježibaba',60],[540,'san','Trojhlavá saň',80],[720,'klek','Klekánice',1]],
 waves:[[0,{mur:1}],[.7,{mur:5,umr:2}],[1.7,{umr:5,mur:5,par:2}],[2.8,{div:4,umr:5,par:2}],[3.8,{blu:4,mur:8,jez:1}],[5,{div:5,umr:8,jez:2}],[6.2,{par:5,mur:12,hej:2}],[7.5,{jez:3,div:6,umr:8,hej:2}],[8.8,{par:5,blu:5,mur:12,hej:3}],[10,{div:8,jez:3,hej:5,umr:8}],[11,{san:3,mur:14,hej:4,div:6,jez:2}]]}};
const LAST=Object.fromEntries(Object.values(MAPS).map(m=>[m.bosses.at(-1)[1],1])),SHOOT={vod:1,jez:1},WEAVE={blu:1,mur:1},SUMMON={pol:'umr',vlk:'vlk',klek:'mur',par:'mur',san:'div'},SLOTS=5; // SLOTS: weapons, and also items, that a hero can carry
const SPD=[.5,1,1.5,2,3,5],GB=[1,1,1.1,1.2,1.4,1.8];
const DT=1/60,REV=2.5,GW=64,CS=24,need=l=>5+l*9+l*l*1.5|0;
function mon(e){return e.boss?e.ty+'!':e.ty}
/* ---------- one run ----------
 heroes: [{ch, up, pool}, ...] one to four players, ch: hero, up: bought upgrades (ch, up and pool alone mean one player), pool: keys of weapons and items that cards may offer (none: all),
 map: a key of MAPS, seed: 32-bit number,
 split: every hero has a screen of their own (hero.view, otherwise view) instead of one shared screen,
 view: {w, h} in world pixels: the screen all heroes share, it also sets the spawn ring and lightning range,
 opt: {auto, bonus} pick cards automatically and the coin multiplier. view and opt are read live.
 G.pl holds the heroes, the rest of G is shared: horde, experience, level, coins. Callbacks about a hero get that hero as the last argument. */
function createRun({ch='znec',up={},pool,heroes=[{ch,up,pool}],map='pole',split=false,demo=false,seed=1,view={w:480,h:270},opt={auto:0,bonus:1},on={}}={}){
// mulberry32; effects must use their own random numbers, never this one
let rs=seed>>>0;const R=()=>{rs=rs+0x6D2B79F5|0;let t=Math.imul(rs^rs>>>15,1|rs);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0];
const head=new Int32Array(GW*GW).fill(-1),nxt=new Int32Array(12000);
const MAP=MAPS[map],FIN=MAP.bosses.at(-1);
const G={map,tick:0,demo,cap:1,auto:0,t:0,cx:0,cy:0,pl:[],lvl:1,xp:0,kills:0,gold:0,cents:0,dmgBy:{},E:[],big:[],pr:[],eb:[],gm:[],pk:[],pool:[],sp:0,next:75,bossI:0,boss:null,won:false,over:false,kt:{},by:'',s:{crit:0,max:0,taken:0,way:0,amok:0,boss:0,big:0,prop:0,gems:0,wind:0}};
// the bare hero is weak on purpose: stats bought in the smithy make the difference
// H is the hero whose turn it is: everything a weapon, a hit or a card does belongs to H
let H=null,ids=0;const N=heroes.length;let MORE,TOUGH,TITAN;const crowd=n=>{MORE=1+.8*(n-1);TOUGH=1+.6*(n-1);TITAN=1+.8*(n-1)};crowd(N);
// the middle and size of the screen that hero H looks at
const eyeX=()=>split?H.x:G.cx,eyeY=()=>split?H.y:G.cy,see=h=>split&&h.view||view,OC=['oc','oc1','oc2','oc3'];
const base=(ch,up)=>{const U=k=>up[k]||0;return{hp:55+(ch=='znec'?20:0)+12*U('zdr'),dmg:.72+(ch=='drev'?.1:0)+.08*U('sila'),sp:68*(1+(ch=='kov'?.12:0)+.04*U('ryc')),mag:26*(1+.2*U('mag')),gold:1+.12*U('gro'),cd:1.15*.95**U('utok'),ar:.88+.07*U('obl'),cr:.02+.03*U('krt'),kd:2+.3*U('kdm'),dur:1+.12*U('trv'),n:U('poc'),reg:.2*U('reg'),arm:U('arm'),luck:1+.1*U('ste'),xp:1+.07*U('xp')};};
function calc(){const p=H.P,b=H.b,l=k=>p[k]||0;H.m={dmg:b.dmg+.12*l('slivovice'),cd:b.cd*.93**l('brousek'),sp:b.sp*(1+.08*l('boty')),hp:b.hp+20*l('chleba'),mag:b.mag*(1+.35*l('podkova')),ar:b.ar+.09*l('toporo'),cr:b.cr+.07*l('ctyrlistek'),kd:b.kd+.25*l('rukavice'),dur:b.dur+.12*l('kolovrat'),n:b.n,luck:b.luck+.12*l('ruzenec'),xp:b.xp+.08*l('kalendar'),reg:b.reg+.5*l('cesnek'),arm:b.arm+l('cesnek')+2*l('zastera')}}
/* ---------- spawning ---------- */
const hpM=()=>{const m=G.t/60;return(1+m*.26+(m>3?(m-3)**1.6:0))*TOUGH*MAP.hp};
function mk(type,x,y,sc=1,hp=1){const d=EN[type],e={ty:type,x,y,vx:0,vy:0,id:ids=ids+1&65535,hp:d[0]*hpM()*hp,sp:d[1]*rr(.85,1.15),dmg:d[2]*(.55+G.t/280)*MAP.dmg,xp:d[3],r:d[4]*sc,sc,fl:0,oc:0,ph:R()*9,dead:0,slow:0,cd:rr(2,5),prop:type=='snop'};e.mh=e.hp;if(e.r>12||e.prop)G.big.push(e);G.E.push(e);return e}
const ring=()=>{if(split)return ringOf();const a=R()*TAU,d=Math.hypot(view.w,view.h)/2+18+R()*40;return[G.cx+Math.cos(a)*d,G.cy+Math.sin(a)*d]};
// just off the screen of a random standing hero, and if possible off the screens of the others
function ringOf(){const st=G.pl.filter(stand),o=st[R()*st.length|0]||G.pl[0],v=see(o);let x,y,n=0;do{const a=R()*TAU,d=Math.hypot(v.w,v.h)/2+18+R()*40;x=o.x+Math.cos(a)*d;y=o.y+Math.sin(a)*d}while(n++<6&&st.some(h=>h!=o&&Math.abs(h.x-x)<see(h).w/2+10&&Math.abs(h.y-y)<see(h).h/2+20));return[x,y]}
function wtype(){const m=G.t/60;let w=MAP.waves[0][1];for(const[a,b]of MAP.waves)if(m>=a)w=b;let s=0;for(const k in w)s+=w[k];s*=R();for(const k in w)if((s-=w[k])<0)return k;return Object.keys(w)[0]}
const spawn=()=>{const[x,y]=ring();return mk(wtype(),x,y)};
const target=()=>Math.min(6000,Math.min(2500,45+(G.t/60)*170+(G.t/60)**2*4)*G.cap*MORE);
function director(dt){const n=G.E.length,T=target();
 G.sp-=dt;if(G.sp<=0){G.sp=.25;let k=Math.min(9+G.t/7|0,T-n|0);for(;k>0;k--)spawn();
  if(R()<.012+G.t/50000&&n<T+80){const a=R()*TAU,d=Math.hypot(view.w,view.h)/2+30,ty=wtype(),[x,y]=split?ringOf():[G.cx+Math.cos(a)*d,G.cy+Math.sin(a)*d];for(let i=0;i<26+G.t/20;i++)mk(ty,x+rr(-50,50),y+rr(-50,50))}
  if(G.big.filter(e=>e.prop).length<7&&R()<.12){const[x,y]=ring();mk('snop',x,y)}}
 if(G.t>=G.next&&!demo){G.next+=75;const[x,y]=ring(),e=mk(pick(MAP.big.slice(0,2+(G.t/240|0))),x,y,2,11+G.t/10);e.sp*=.9;e.xp=20;e.chest=1}
 const B=MAP.bosses[G.bossI];
 if(B&&G.t>=B[0]&&!demo){G.bossI++;boss(B)}
 else if(G.bossI>3&&!G.boss&&G.t>G.nb&&!demo)boss(FIN)}
function boss(B){const last=B[1]==FIN[1],[x,y]=ring(),e=mk(B[1],x,y,last?1.6:3,B[3]);if(last)e.hp=e.mh=95000*(G.t/720)**3*TITAN*MAP.hp;e.r=last?20:22;e.boss=B[2];e.chest=1;e.xp=60;e.cd=2;e.sp=cl(e.sp,44,52);G.boss=e;if(!G.big.includes(e))G.big.push(e);on.boss?.(e)}
/* ---------- damage ---------- */
const am=()=>H.amT>0,stand=h=>!h.down;
function hit(e,d,src,kx=0,ky=0){if(e.dead)return;d*=H.m.dmg*(am()?2:1);let c=R()<H.m.cr;if(c)d*=H.m.kd;d*=rr(.88,1.12);e.hp-=d;if(c)G.s.crit++;if(d>G.s.max)G.s.max=d;const D=Math.min(d,e.hp+d);G.dmgBy[src]=(G.dmgBy[src]||0)+D;H.dmg+=D;if(e.sc==1)e.fl=.09;else if(e.fl<-.22)e.fl=.05;const k=e.boss?0:e.sc>1?.25:1;e.vx+=kx*k;e.vy+=ky*k;on.hit?.(e,d,c,kx,ky,H);
 if(e.hp<=0)die(e,kx,ky)}
function die(e,kx,ky){e.dead=1;if(e.prop){G.s.prop++;const r=R(),t=r<.55-.1*H.m.luck?'gros':r<.75?'kolac':r<.88?'podkova':'medovina';G.pk.push({t,x:e.x,y:e.y});on.smash?.(e);return}
 G.kills++;H.kills++;G.kt[mon(e)]=(G.kt[mon(e)]||0)+1;if(e.boss)G.s.boss++;else if(e.chest)G.s.big++;
 if(!H.down&&!am()&&++H.amok>=H.amN){H.amok=0;H.amN=H.amN*1.22+25;amokGo()}
 if(e.xp){const v=e.xp;if(G.gm.length>240){let q=G.gm[0],m=1e9;for(const o of G.gm){const d=(o.x-e.x)**2+(o.y-e.y)**2;if(d<m){m=d;q=o}}q.v+=v}else G.gm.push({id:ids=ids+1&65535,x:e.x,y:e.y,v,f:0})}
 if(R()<.045*H.m.luck/(1+G.kills/400))G.pk.push({t:'gros',x:e.x,y:e.y});
 if(e.chest)G.pk.push({t:'truhla',x:e.x,y:e.y});
 on.die?.(e,kx,ky);
 if(e.boss){G.boss=null;G.nb=G.t+180;if(e.ty==FIN[1]){G.gold+=150*MAP.gold|0;if(!G.won){G.won=true;G.winT=1.6}}}}
function amokGo(){G.s.amok++;H.amT=7;on.amok?.(H)}
function hurt(d,by){if(H.hurt>0||H.inv>0||demo||G.over||H.down)return;d=Math.max(1,d-H.m.arm);if(am())d*=.5;G.s.taken+=Math.min(d,H.hp);H.hp-=d;H.hurt=.24;H.fl=.12;on.hurt?.(d,H);
 if(H.hp>0&&H.hp<H.m.hp*.25&&!am()&&G.t>=(H.rageAt||0)){H.rageAt=G.t+60;amokGo()}
 if(H.hp<=0){if(H.life){H.life--;G.s.wind++;H.hp=H.m.hp*.6;H.inv=3;on.wind?.(H);nova(170,120,320,'zvon')}else{H.hp=0;H.down=1;H.rev=0;H.amT=0;G.by=by;if(G.pl.some(stand))on.down?.(H);else{G.over=true;G.endT=1.3;on.dead?.(H)}}}}
// a downed hero gets up when a standing one stays close for REV seconds
function revive(dt){const o=G.pl.find(o=>!o.down&&(o.x-H.x)**2+(o.y-H.y)**2<900);H.rev=o?H.rev+dt:Math.max(0,H.rev-dt*.5);if(H.rev<REV)return;H.down=0;H.hp=H.m.hp*.5;H.inv=2.5;nova(110,60,260,'zvon');on.up?.(H,o)}
/* ---------- queries ---------- */
// The grid wraps around, so heroes can be any distance apart; whoever reads it checks the real distance.
const M=GW-1,cell=(x,o)=>Math.floor((x-o)/CS);
function grid(){head.fill(-1);const E=G.E,ox=split?0:G.cx-GW*CS/2,oy=split?0:G.cy-GW*CS/2;for(let i=0;i<E.length;i++){const e=E[i];if(e.r>12||e.prop)continue;const k=(cell(e.y,oy)&M)*GW+(cell(e.x,ox)&M);nxt[i]=head[k];head[k]=i}G.ox=ox;G.oy=oy}
function near(x,y,r,f){for(const e of G.big)if(!e.dead&&(e.x-x)**2+(e.y-6*e.sc-y)**2<(r+e.r)**2)f(e);
 const q=r+9,a0=cell(x-q,G.ox),a1=Math.min(a0+M,cell(x+q,G.ox)),b0=cell(y-q,G.oy),b1=Math.min(b0+M,cell(y+q+6,G.oy));
 for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++)for(let i=head[(b&M)*GW+(a&M)];i>=0;i=nxt[i]){const e=G.E[i];if(e&&!e.dead&&(e.x-x)**2+(e.y-6-y)**2<(r+e.r)**2)f(e)}}
function nearest(){let b=null,m=1e9;for(const e of G.E){if(e.dead||e.prop)continue;const d=(e.x-H.x)**2+(e.y-H.y)**2;if(d<m){m=d;b=e}}return b}
function nova(r,d,kb,src){on.nova?.(H.x,H.y-6,r);near(H.x,H.y-6,r,e=>{const a=Math.atan2(e.y-H.y,e.x-H.x);hit(e,d,src,Math.cos(a)*kb,Math.sin(a)*kb);if(H.ev.zvon)e.slow=2})}
/* ---------- weapons ---------- */
const wst=k=>{const s=WP[k].s(H.W[k]);if(s.n)s.n+=H.m.n;if(s.t)s.t*=H.m.dur;return s};
const aimA=()=>H.aim?Math.atan2(H.aim[1],H.aim[0]):H.na&&!H.na.dead?Math.atan2(H.na.y-H.y,H.na.x-H.x):Math.atan2(H.fy,H.fx);
const shot=(k,a,sp,o)=>{if(G.pr.length<320)G.pr.push({k,h:H,id:ids=ids+1&65535,x:H.x,y:H.y-8,a,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,rot:a,hs:new Set(),t:0,sc:1,...o})};
function slash(a,r,arc,d,heal){let h=0;near(H.x,H.y-6,r,e=>{const b=Math.atan2(e.y-H.y,e.x-H.x);let q=Math.abs(b-a)%TAU;if(q>PI)q=TAU-q;if(q<arc||(e.x-H.x)**2+(e.y-H.y)**2<300){h++;hit(e,d,'kosa',Math.cos(b)*110,Math.sin(b)*110)}});if(heal)H.hp=Math.min(H.m.hp,H.hp+Math.min(h,12)*.25);on.slash?.(a,r,arc,h,H)}
const FIRE={
kosa(s,ev,l){const a=aimA(),r=s.r*H.m.ar;if(ev)slash(a,r*1.35,PI,s.dmg*2.1,1);else{slash(a,r,1.15,s.dmg);if(l>3||H.m.n)slash(a+PI,r*.85,1,s.dmg*.7)}},
sekery(s,ev){const a=aimA(),n=ev?8+H.m.n:s.n;for(let i=0;i<n;i++)shot('sekery',ev?a+i*TAU/n:a+(i-(n-1)/2)*.42,230,{d:s.dmg*(ev?2:1),r:8*H.m.ar*(ev?1.7:1),life:1.5,p:999,back:1,sc:H.m.ar*(ev?1.7:1),spin:16})},
vidle(s,ev){const a=aimA(),n=ev?9+H.m.n:s.n;for(let i=0;i<n;i++)shot('vidle',a+(i-(n-1)/2)*(ev?.13:.16),330,{d:s.dmg*(ev?1.5:1),r:6*H.m.ar,life:1.2*H.m.dur,p:ev?999:s.p,sc:H.m.ar*.9})},
mlyn(s,ev){const a=aimA(),n=ev?3+H.m.n:s.n;for(let i=0;i<n;i++)shot('mlyn',a+i*TAU/Math.max(n,2)*(ev?1:.5),120,{d:s.dmg*(ev?1.7:1),r:s.r*H.m.ar*(ev?1.9:1),life:3.4*H.m.dur,p:999,re:.45,sc:s.r*H.m.ar*(ev?1.9:1)/8,spin:7,kb:140,bnc:1})},
smola(s,ev){if(ev){G.pool.push({h:H,x:H.x,y:H.y,r:s.r*H.m.ar*1.1,d:s.dmg*1.9,t:4*H.m.dur,q:0});return}for(let i=0;i<s.n;i++){const e=near1();G.pool.push({h:H,x:e?e.x:H.x+rr(-90,90),y:e?e.y:H.y+rr(-60,60),r:s.r*H.m.ar,d:s.dmg,t:s.t,q:0})}},
perun(s,ev){const n=ev?s.n*2:s.n;for(let i=0;i<n;i++){const e=near1();if(!e)break;on.bolt?.(e.x,e.y);near(e.x,e.y-6,s.r*H.m.ar*(ev?1.4:1),q=>hit(q,s.dmg*(ev?1.4:1),'perun',0,0))}},
srpy(s,ev){const n=ev?s.n+2:s.n,a=aimA();for(let i=0;i<n;i++)shot('srpy',a+(i-(n-1)/2)*.5,270,{d:s.dmg*(ev?2:1),r:11*H.m.ar,life:ev?3.6:2.6,p:ev?s.j*3:s.j,ch:1,sc:H.m.ar*.9,spin:18})},
hromnice(s,ev){const n=ev?s.n+1:s.n;for(let i=0;i<n;i++){const a=R()*TAU,d=i?rr(24,64):rr(0,22);shot('hromnice',0,0,{x:H.x+Math.cos(a)*d,y:H.y+Math.sin(a)*d,d:s.dmg*(ev?1.5:1),r:9,mine:s.r*H.m.ar*(ev?1.35:1),ev,life:9*H.m.dur,p:0,sc:1})}},
vcely(s,ev){const n=ev?s.n*2:s.n;for(let i=0;i<n;i++)shot('vcely',i*TAU/n,ev?215:175,{d:s.dmg*(ev?1.5:1),r:5*H.m.ar,life:s.t*rr(.9,1.1),p:999,hm:ev?7:5,re:.45,slow:ev?1:0,sc:.62*H.m.ar,kb:20})},
kohout(s,ev){const n=ev?s.n+3:s.n;for(let i=0;i<n;i++)shot('kohout',R()*TAU,ev?135:112,{y:H.y,d:s.dmg*(ev?1.6:1),r:8*H.m.ar,life:s.t,p:999,hm:4,re:.5,fire:ev?17:12,sc:ev?1.15:1,kb:40})},
meluzina(s,ev){const n=ev?8+H.m.n:s.n,a=aimA();for(let i=0;i<n;i++)shot('meluzina',ev?a+i*TAU/n:a+(i-(n-1)/2)*.5,175,{d:s.dmg*(ev?1.5:1),r:s.r*H.m.ar*(ev?1.25:1),life:1.15*H.m.dur,p:999,slow:1.6,kb:190,sc:s.r*H.m.ar*(ev?1.25:1)/9,spin:9})},
zvon(s,ev){nova(s.r*H.m.ar*(ev?1.5:1),s.dmg*(ev?2:1),230,'zvon');on.bell?.()}};
// a shot that looks for its own target: sickles (ch) go to the nearest enemy not hit yet, bees and roosters (hm) turn towards theirs
function seek(p,dt){const v=Math.hypot(p.vx,p.vy);if(!p.g||p.g.dead||p.hs.has(p.g)){p.g=null;p.w=(p.w||0)-dt;if(p.ch&&!p.hs.size&&p.t<.35)return;if(p.w<=0){p.w=.08;let m=1e9;near(p.x,p.y,p.ch?95:150,e=>{if(e.prop||p.hs.has(e))return;const d=(e.x-p.x)**2+(e.y-6-p.y)**2;if(d<m){m=d;p.g=e}});if(p.ch&&!p.g&&p.hs.size){p.life=Math.min(p.life,p.t+.15);return}}}
 if(p.fire&&(p.f=(p.f||.1)-dt)<=0){p.f=.22;if(G.pool.length<160)G.pool.push({h:H,k:p.k,x:p.x,y:p.y,r:p.fire*H.m.ar,d:p.d*.6,t:1.5,q:0})}
 const o=p.g||(p.hm?{x:H.x+Math.cos(p.t*3+p.id)*50,y:H.y+Math.sin(p.t*3+p.id)*40}:null);if(!o)return;const a=Math.atan2(o.y-6-p.y,o.x-p.x);if(p.ch)p.a=a;else{let q=(a-p.a)%TAU;if(q>PI)q-=TAU;if(q<-PI)q+=TAU;p.a+=cl(q,-p.hm*dt,p.hm*dt)}p.vx=Math.cos(p.a)*v;p.vy=Math.sin(p.a)*v}
function blast(p){on.nova?.(p.x,p.y-4,p.mine);near(p.x,p.y-4,p.mine,e=>{const a=Math.atan2(e.y-p.y,e.x-p.x);hit(e,p.d,p.k,Math.cos(a)*130,Math.sin(a)*130)});if(p.ev)for(let i=0;i<3;i++){const e=near1();if(!e)break;on.bolt?.(e.x,e.y);near(e.x,e.y-6,18*H.m.ar,q=>hit(q,p.d*.8,p.k))}}
function near1(){const E=G.E;for(let i=0;i<14&&E.length;i++){const e=pick(E);if(!e.dead&&!e.prop&&Math.abs(e.x-eyeX())<see(H).w*.48&&Math.abs(e.y-eyeY())<see(H).h*.47)return e}return null}
function weapons(dt){const oc=OC[H.i],cdm=H.m.cd/(am()?1.6:1);for(const k in H.W){const l=H.W[k],s=wst(k),ev=H.ev[k];
 if(k=='cepy'){const n=s.n+(ev?2:0),sp=ev?4.6:3.1;H.orb+=dt*sp*(am()?1.5:1);const rs=ev?[s.r,s.r*1.75]:[s.r];rs.forEach((r,q)=>{for(let i=0;i<n;i++){const a=(q?-1:1)*H.orb+i*TAU/n,x=H.x+Math.cos(a)*r*H.m.ar,y=H.y-6+Math.sin(a)*r*H.m.ar;if((G.tick+i)%2==0)near(x,y,8*H.m.ar,e=>{if(e[oc]>G.t)return;e[oc]=G.t+.32*H.m.cd;hit(e,s.dmg*(ev?1.7:1),k,(e.x-H.x)*2.2,(e.y-H.y)*2.2)})}});continue}
 H.cd[k]=(H.cd[k]??.3)-dt;if(H.cd[k]<=0){H.cd[k]=(k=='smola'&&ev?.28:ev?s.cd*.8:s.cd)*cdm;FIRE[k](s,ev,l)}}}
/* ---------- cards and chests ---------- */
function options(){const g=H,o=[],nw=Object.keys(g.W).length,np=Object.keys(g.P).length;const can=k=>!g.can||g.can.has(k);for(const k in WP){const l=g.W[k];if(l?l<6:nw<SLOTS&&can(k))o.push([k,1,l||0,l?2:1.1])}for(const k in PS){const l=g.P[k];if(l?l<5:np<SLOTS&&can(k)){const pair=Object.keys(g.W).some(w=>WP[w].ev==k);o.push([k,0,l||0,(l?1.3:1)*(pair?1.6:1)])}}return o}
function draft(n){const o=options(),r=[];while(r.length<n&&o.length){let s=o.reduce((a,b)=>a+b[3],0)*R(),i=0;while((s-=o[i][3])>0&&i<o.length-1)i++;r.push(o.splice(i,1)[0])}return r}
const give=([k,w])=>{const g=H;if(w){g.W[k]=(g.W[k]||0)+1}else{g.P[k]=(g.P[k]||0)+1;calc();if(k=='chleba')g.hp=Math.min(g.m.hp,g.hp+45)}on.inv?.(H)};
// one pending level of hero i: picks a card itself in auto mode, otherwise leaves the cards in H.offer and returns true
function levelUp(i=0){H=G.pl[i];const d=draft(R()<(H.m.luck-1)*.6?4:3);H.q--;if(!d.length){G.gold+=10;H.hp=Math.min(H.m.hp,H.hp+15);return false}
 if(opt.auto||G.auto||H.auto){d.sort((a,b)=>b[1]*2+b[2]*.3-a[1]*2-a[2]*.3);give(d[0]);on.auto?.(d[0],H);return false}H.offer=d;on.level?.(d,H);return true}
// what hero i does with the offered cards: choose takes card k; none of them does anything without an offer
function choose(k,i=0){H=G.pl[i];const c=H.offer?.[k];if(!c)return false;H.offer=null;give(c);return true}
function reroll(i=0){H=G.pl[i];if(!H.rer||!H.offer)return null;H.rer--;return H.offer=draft(H.offer.length)}
function skip(i=0){H=G.pl[i];if(!H.offer)return false;H.offer=null;G.gold+=5;return true}
// the coins are shared and every hero gets upgrades from the chest, not only the one who opened it
function chest(){const by=H;coins(20*H.b.gold*opt.bonus*MAP.gold);for(const g of G.pl){if(g.gone)continue;H=g;const ev=Object.keys(g.W).find(k=>g.W[k]>=6&&!g.ev[k]&&g.P[WP[k].ev]),res=[];
 if(ev){g.ev[ev]=1;on.inv?.(H)}else for(let i=R()<.08*H.m.luck?5:R()<.25*H.m.luck?3:1;i>0;i--){const o=options().filter(o=>o[2]);const x=o.length?pick(o):null;if(!x){G.gold+=25;continue}res.push(x);give(x)}
 on.chest?.(res,ev,!!(opt.auto||G.auto||H.auto),H)}H=by}
// coins are whole numbers; the fraction from bonuses waits in G.cents for the next pickup
function coins(v){v+=G.cents;const n=Math.floor(v+1e-9);G.cents=Math.max(0,v-n);G.gold+=n}
function take(k){on.pick?.(k.t,H);G.s[k.t]=(G.s[k.t]||0)+1;if(k.t=='gros')coins((5+G.t/80)*H.b.gold*opt.bonus*MAP.gold);if(k.t=='kolac')H.hp=Math.min(H.m.hp,H.hp+H.m.hp*.35);if(k.t=='podkova')for(const m of G.gm)m.f=Math.max(1,m.f);if(k.t=='medovina')amokGo();if(k.t=='truhla'&&!demo)chest()}
/* demo hero */
function bot(){let x=0,y=0;near(H.x,H.y,64,e=>{if(e.prop)return;const dx=H.x-e.x,dy=H.y-e.y,d=dx*dx+dy*dy+30;x+=dx/d;y+=dy/d});for(const b of G.eb){const dx=H.x-b.x,dy=H.y-b.y,d=dx*dx+dy*dy+20;if(d<2500){x+=dx/d*2;y+=dy/d*2}}const a=G.t*.5;x+=Math.cos(a)*.06;y+=Math.sin(a)*.06;let q=null,m=9e3;for(const g of G.gm){const d=(g.x-H.x)**2+(g.y-H.y)**2;if(d<m){m=d;q=g}}for(const g of G.pk){q=(g.x-H.x)**2+(g.y-H.y)**2<4e4?g:q}if(q){const d=Math.hypot(q.x-H.x,q.y-H.y)||1;x+=(q.x-H.x)/d*.12;y+=(q.y-H.y)/d*.12}const l=Math.hypot(x,y)||1;return[x/l,y/l]}
/* ---------- simulation step ---------- */
// inp: {x, y, aim}, the walking direction and an optional aiming direction; an array of them for more players
function walk(inp,dt){const g=H;g.hurt-=dt;g.fl-=dt;g.inv-=dt;if(g.down){g.mv=false;return}if(g.amT>0)g.amT-=dt;
 g.hp=Math.min(g.m.hp,g.hp+g.m.reg*dt);
 let mx=0,my=0;if(demo||g.bot)[mx,my]=bot();else{if(inp){mx=inp.x;my=inp.y}g.aim=inp?.aim||null}const L=Math.hypot(mx,my);if(L>1){mx/=L;my/=L}g.mv=L>.1;const v=g.m.sp*(am()?1.3:1);g.x+=mx*v*dt;g.y+=my*v*dt;G.s.way+=Math.min(L,1)*v*dt;if(L>.1){g.fx=mx;g.fy=my;if(Math.abs(mx)>.1)g.face=mx<0?-1:1}}
// the shared screen glides to the middle of the standing heroes and nobody standing can leave it
function screen(st,dt){const a=st[0];if(split)return;if(N==1){G.cx=a.x;G.cy=a.y;return}let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const h of st){x0=Math.min(x0,h.x);x1=Math.max(x1,h.x);y0=Math.min(y0,h.y);y1=Math.max(y1,h.y)}
 const f=Math.min(1,dt*9);G.cx+=((x0+x1)/2-G.cx)*f;G.cy+=((y0+y1)/2-G.cy)*f;const w=view.w/2-14,u=view.h/2-34,d=view.h/2-14;
 for(const h of st){h.x=cl(h.x,G.cx-w,G.cx+w);h.y=cl(h.y,G.cy-u,G.cy+d)}}
function step(inp){const dt=DT,g=G,tick=++G.tick;if(g.over){g.endT-=dt;if(g.endT<=0&&!g.shown){g.shown=1;on.end?.(false)}return}
 g.t+=dt;const I=Array.isArray(inp)?inp:[inp],st=g.pl.filter(stand);for(H of g.pl)walk(I[H.i],dt);screen(st,dt);
 H=st[0];director(dt);grid();for(H of st){if(tick%6==0||!H.na||H.na.dead)H.na=nearest();weapons(dt)}
 if(st.length<N)for(H of g.pl)if(H.down&&!H.gone)revive(dt);
 const E=g.E,far=Math.max(...(split?st.map(see):[view]).map(v=>Math.hypot(v.w,v.h)))/2+130;
 for(let i=0;i<E.length;i++){const e=E[i];if(e.dead)continue;let h=st[0],dx=h.x-e.x,dy=h.y-e.y;if(st.length>1){let m=dx*dx+dy*dy;for(const o of st){const a=o.x-e.x,b=o.y-e.y,q=a*a+b*b;if(q<m){m=q;h=o;dx=a;dy=b}}}const d=Math.hypot(dx,dy)||1;
  if((N>1&&!split?Math.hypot(g.cx-e.x,g.cy-e.y):d)>far){if(e.prop){e.dead=1;continue}const[a,b]=ring();e.x=a;e.y=b;continue}
  if(e.prop){e.fl-=dt;continue}
  dx/=d;dy/=d;let s=e.sp;if(e.slow>0){e.slow-=dt;s*=.4}e.fl-=dt;
  if(WEAVE[e.ty]){const w=Math.sin(g.t*5+e.ph)*.9;[dx,dy]=[dx-dy*w,dy+dx*w]}
  if(SHOOT[e.ty]){if(d<120&&!e.boss)s*=.15;e.cd-=dt;if(e.cd<=0&&d<190){e.cd=e.boss?1.5:rr(3,5);const a=Math.atan2(h.y-e.y,h.x-e.x),n=e.boss?9:1;for(let q=0;q<n&&g.eb.length<140;q++){const b=a+(q-(n-1)/2)*.22;g.eb.push({id:ids=ids+1&65535,x:e.x,y:e.y-8,vx:Math.cos(b)*78,vy:Math.sin(b)*78,t:4,d:e.dmg,o:mon(e)})}}}
  else if(e.boss){e.cd-=dt;if(e.ds>0){e.ds-=dt;s*=4.2;dx=e.dx;dy=e.dy}
   if(e.cd<=0){e.st=(e.st||0)+1;const po=e.ty==FIN[1];e.cd=po?1.7:2.8;const m=e.st%3;if(m==0){if(e.ty=='klek'){const b=R()*TAU;e.x=h.x+Math.cos(b)*120;e.y=h.y+Math.sin(b)*120;dx=-Math.cos(b);dy=-Math.sin(b)}e.ds=.65;e.dx=dx;e.dy=dy}else if(m==1&&po){const n=16+(e.hp<e.mh/2?8:0);for(let q=0;q<n;q++){const b=q*TAU/n+e.st;g.eb.push({id:ids=ids+1&65535,x:e.x,y:e.y-12,vx:Math.cos(b)*92,vy:Math.sin(b)*92,t:4,d:18,k:1,o:mon(e)})}}else if(m==1&&e.ty=='san'){const a=Math.atan2(dy,dx);for(let q=0;q<15;q++){const b=a+(q%5-2)*.16+((q/5|0)-1)*.95;g.eb.push({id:ids=ids+1&65535,x:e.x,y:e.y-20,vx:Math.cos(b)*96,vy:Math.sin(b)*96,t:3.5,d:15,o:mon(e)})}}
   else for(let q=0;q<(po?34:14)&&g.E.length<3500;q++){const b=R()*TAU;mk(SUMMON[e.ty]||'imp',e.x+Math.cos(b)*40,e.y+Math.sin(b)*40)}}}
  if((i+tick)%3==0&&e.r<=12){let n=0;const a=cell(e.x,g.ox),b=cell(e.y,g.oy);for(let q=-1;q<2&&n<7;q++)for(let w=-1;w<2&&n<7;w++){const A=a+w&M,B=b+q&M;for(let j=head[B*GW+A];j>=0&&n<7;j=nxt[j]){if(j==i)continue;const o=E[j];if(!o)continue;const ex=e.x-o.x,ey=e.y-o.y,m=(e.r+o.r)*.82,D=ex*ex+ey*ey;if(D<m*m){n++;const z=Math.sqrt(D)||1,f=(m-z)*.42;e.x+=(D?ex/z:R()-.5)*f;e.y+=(D?ey/z:R()-.5)*f}}}}
  const kz=e.vx*e.vx+e.vy*e.vy>900?.25:1;e.x+=(dx*s*kz+e.vx)*dt;e.y+=(dy*s*kz+e.vy)*dt;e.vx*=.88;e.vy*=.88;
  if(d<e.r+5){H=h;hurt(e.dmg,mon(e))}}
 /* projectiles */
 for(const p of g.pr){H=p.h;p.t+=dt;if(p.ch||p.hm)seek(p,dt);p.rot=p.spin?p.rot+p.spin*dt:p.a;if(p.back){const f=1-p.t*1.9;if(f>0){p.x+=p.vx*f*dt;p.y+=p.vy*f*dt}else{if(!p.tn){p.tn=1;p.hs.clear()}const dx=H.x-p.x,dy=H.y-8-p.y,d=Math.hypot(dx,dy)||1,s=Math.min(360,-f*340);p.x+=dx/d*s*dt;p.y+=dy/d*s*dt;if(d<12)p.life=0;else p.life=9}}
  else{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.bnc){const X=p.x-eyeX(),Y=p.y-eyeY(),v=see(H);if(Math.abs(X)>v.w/2-8&&X*p.vx>0)p.vx*=-1;if(Math.abs(Y)>v.h/2-8&&Y*p.vy>0)p.vy*=-1}}
  if(p.re&&p.t>(p.nr||p.re)){p.nr=p.t+p.re;p.hs.clear()}
  if(p.mine){let on=0;if(p.t>.25)near(p.x,p.y,p.r,e=>{if(!e.prop)on=1});if(on){p.life=0;blast(p)}continue}
  near(p.x,p.y,p.r,e=>{if(p.p<0||p.hs.has(e))return;if(p.slow&&!e.boss)e.slow=Math.max(e.slow,p.slow);p.hs.add(e);const k=(p.kb||60)/Math.max(1,Math.hypot(p.vx,p.vy));hit(e,p.d,p.k,p.vx*k,p.vy*k);if(!p.ch){if(--p.p<0)p.life=0}else if(p.one!=tick){p.one=tick;if(--p.p<0)p.life=p.t}})}
 g.pr=g.pr.filter(p=>p.t<p.life);
 for(const p of g.pool){H=p.h;p.t-=dt;p.q-=dt;if(p.q<=0){p.q=.33;near(p.x,p.y-4,p.r,e=>hit(e,p.d,p.k||'smola'))}}g.pool=g.pool.filter(p=>p.t>0);
 for(const b of g.eb){b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;for(H of st)if(b.t>0&&(b.x-H.x)**2+(b.y-H.y+7)**2<72){hurt(b.d,b.o);b.t=0}}g.eb=g.eb.filter(b=>b.t>0);
 /* pickups */
 for(const m of g.gm){let h=st[0],dx=h.x-m.x,dy=h.y-6-m.y,d=Math.hypot(dx,dy)||1;for(let i=1;i<st.length;i++){const o=st[i],a=o.x-m.x,b=o.y-6-m.y,q=Math.hypot(a,b)||1;if(q<d){h=o;dx=a;dy=b;d=q}}if(d<h.m.mag)m.f=Math.max(m.f,60);if(m.f){m.f+=520*dt;m.x+=dx/d*m.f*dt;m.y+=dy/d*m.f*dt;if(d<9||d<m.f*dt){m.d=1;g.s.gems++;g.xp+=m.v*h.m.xp;on.gem?.()}}}g.gm=g.gm.filter(m=>!m.d);
 for(const k of g.pk)for(H of st)if(!k.d&&(k.x-H.x)**2+(k.y-H.y)**2<(k.t=='gros'?H.m.mag*H.m.mag*.6:260)){k.d=1;const h=H;take(k);H=h}g.pk=g.pk.filter(k=>!k.d);if(g.pk.length>60)g.pk.splice(g.pk.findIndex(k=>k.t!='truhla'),1);
 g.E=E.filter(e=>!e.dead);if(g.big.some(e=>e.dead))g.big=g.big.filter(e=>!e.dead);
 if(!demo){while(g.xp>=need(g.lvl)){g.xp-=need(g.lvl);g.lvl++;for(const h of g.pl)if(!h.gone)h.q++}for(const h of g.pl)if(h.q&&!h.offer&&!h.gone)levelUp(h.i)}else g.xp=0;
 if(g.winT>0&&(g.winT-=dt)<=0)on.end?.(true)}
heroes.forEach(({ch,up={},pool},i)=>{H={i,ch,can:pool?new Set(pool):null,x:N>1?(i-(N-1)/2)*36:0,y:0,face:1,fx:1,fy:0,mv:0,W:{[CH[ch][2]]:1},P:{},ev:{},cd:{},b:base(ch,up),hp:0,hurt:0,fl:0,inv:0,amok:0,amN:90,amT:0,rer:1+(up.hod||0),life:up.ziv||0,orb:0,q:0,offer:null,aim:null,na:null,down:0,rev:0,kills:0,dmg:0};G.pl.push(H);calc();H.hp=H.b.hp});H=G.pl[0];
if(demo){G.t=330;H.W=map=='pole'?{kosa:5,cepy:4,perun:3,sekery:4}:{kosa:5,srpy:4,vcely:4,hromnice:4};H.P={slivovice:3,toporo:2};calc();for(let i=0;i<330;i++)spawn();G.E.forEach(e=>{e.x*=rr(.35,1);e.y*=rr(.35,1)})}
// a hero whose player has left for good: nobody can revive them and the horde gets smaller
function leave(i){const h=G.pl[i];if(h.gone)return;h.gone=h.down=1;h.hp=0;h.amT=0;h.offer=null;h.q=0;crowd(Math.max(1,G.pl.filter(h=>!h.gone).length));if(!G.over&&!G.pl.some(stand)){G.over=true;G.endT=1.3;on.dead?.(h)}}
const as=f=>(h,...a)=>{H=h;return f(...a)}; // reading for the screen: wst(hero, weapon), aimA(hero)
return{G,step,leave,levelUp,choose,reroll,skip,give:as(give),wst:as(wst),aimA:as(aimA),mk,spawn,get rng(){return rs>>>0}}}
return{WP,LB,PS,CH,UP,EN,MAPS,LAST,SLOTS,SPD,GB,DT,REV,need,mon,createRun}});
