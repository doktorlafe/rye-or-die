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
zvon:{n:'Zvon',d:'Rázová vlna odhodí hordu od tebe.',ev:'boty',en:'Umíráček',ed:'Každý úder zlomí a zpomalí celé okolí.',s:l=>({dmg:14+6*l,cd:3-.2*l,r:58+9*l})}};
const LB={dmg:'Poškození',cd:'Prodleva',r:'Dosah',n:'Počet',p:'Průraz',t:'Trvání'};
const PS={slivovice:['Slivovice','+12 % poškození'],brousek:['Brousek','Útoky o 7 % častěji'],boty:['Vysoké boty','+8 % rychlost chůze'],chleba:['Bochník','+20 zdraví a doléčení'],podkova:['Podkova','+35 % dosah sběru'],toporo:['Dlouhé topůrko','+9 % velikost útoků'],ctyrlistek:['Čtyřlístek','+7 % šance na kritický zásah'],cesnek:['Česnek','Hojení 0,5 za vteřinu a o 1 menší zranění']};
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
const EN={imp:[9,40,5,1,6],umr:[15,33,6,1,6],bub:[26,28,8,2,7],blu:[12,58,5,1,6],vlk:[30,66,8,2,8],vod:[46,30,8,3,8],hej:[85,31,12,4,9],cert:[130,43,14,6,9],snop:[1,0,0,0,7],pol:[1,38,22,60,16]};
const WAVES=[[0,{imp:1}],[.7,{imp:5,umr:3}],[1.7,{umr:5,imp:4,bub:3}],[2.8,{umr:4,vlk:3,bub:3}],[3.8,{blu:5,bub:4,imp:6}],[5,{vlk:5,vod:2,umr:8}],[6.2,{hej:3,imp:12,blu:3}],[7.5,{vod:3,vlk:5,umr:8,hej:2}],[8.8,{cert:3,imp:12,blu:4}],[10,{cert:4,hej:4,vlk:6,umr:8}],[11,{cert:5,vod:3,imp:14,hej:4,blu:4}]];
const SPD=[.5,1,1.5,2,3,5],GB=[1,1,1.1,1.2,1.4,1.8];
const DT=1/60,GW=64,CS=24,need=l=>5+l*9+l*l*1.5|0;
function mon(e){return e.boss?e.ty+'!':e.ty}
/* ---------- one run ----------
 ch: hero, up: bought upgrades, seed: 32-bit number, view: {w, h} in world pixels (sets the spawn ring and lightning range),
 opt: {auto, bonus} pick cards automatically and the coin multiplier. view and opt are read live. */
function createRun({ch='znec',up={},demo=false,seed=1,view={w:480,h:270},opt={auto:0,bonus:1},on={}}={}){
// mulberry32; effects must use their own random numbers, never this one
let rs=seed>>>0;const R=()=>{rs=rs+0x6D2B79F5|0;let t=Math.imul(rs^rs>>>15,1|rs);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0];
const c=CH[ch],head=new Int32Array(GW*GW).fill(-1),nxt=new Int32Array(6000);
const G={tick:0,demo,cap:1,auto:0,t:0,ch,x:0,y:0,face:1,fx:1,fy:0,mv:0,lvl:1,xp:0,kills:0,gold:0,cents:0,W:{},P:{},ev:{},cd:{},dmgBy:{},E:[],big:[],pr:[],eb:[],gm:[],pk:[],pool:[],hurt:0,fl:0,inv:0,amok:0,amN:90,amT:0,sp:0,next:75,bossI:0,boss:null,won:false,over:false,rer:1+(up.hod||0),life:up.ziv||0,orb:0,q:0,hits:0,aim:null,na:null,kt:{},by:'',s:{crit:0,max:0,taken:0,way:0,amok:0,boss:0,big:0,prop:0,gems:0,wind:0}};
// the bare hero is weak on purpose: stats bought in the smithy make the difference
const U=k=>up[k]||0;G.b={hp:55+(ch=='znec'?20:0)+12*U('zdr'),dmg:.72+(ch=='drev'?.1:0)+.08*U('sila'),sp:68*(1+(ch=='kov'?.12:0)+.04*U('ryc')),mag:26*(1+.2*U('mag')),gold:1+.12*U('gro'),cd:1.15*.95**U('utok'),ar:.88+.07*U('obl'),cr:.02+.03*U('krt'),kd:2+.3*U('kdm'),dur:1+.12*U('trv'),n:U('poc'),reg:.2*U('reg'),arm:U('arm'),luck:1+.1*U('ste'),xp:1+.07*U('xp')};
function calc(){const p=G.P,b=G.b,l=k=>p[k]||0;G.m={dmg:b.dmg+.12*l('slivovice'),cd:b.cd*.93**l('brousek'),sp:b.sp*(1+.08*l('boty')),hp:b.hp+20*l('chleba'),mag:b.mag*(1+.35*l('podkova')),ar:b.ar+.09*l('toporo'),cr:b.cr+.07*l('ctyrlistek'),kd:b.kd,dur:b.dur,n:b.n,luck:b.luck,xp:b.xp,reg:b.reg+.5*l('cesnek'),arm:b.arm+l('cesnek')}}
/* ---------- spawning ---------- */
const hpM=()=>{const m=G.t/60;return 1+m*.26+(m>3?(m-3)**1.6:0)};
function mk(type,x,y,sc=1,hp=1){const d=EN[type],e={ty:type,x,y,vx:0,vy:0,hp:d[0]*hpM()*hp,sp:d[1]*rr(.85,1.15),dmg:d[2]*(.55+G.t/280),xp:d[3],r:d[4]*sc,sc,fl:0,oc:0,ph:R()*9,dead:0,slow:0,cd:rr(2,5),prop:type=='snop'};e.mh=e.hp;if(e.r>12||e.prop)G.big.push(e);G.E.push(e);return e}
const ring=()=>{const a=R()*TAU,d=Math.hypot(view.w,view.h)/2+18+R()*40;return[G.x+Math.cos(a)*d,G.y+Math.sin(a)*d]};
function wtype(){const m=G.t/60;let w=WAVES[0][1];for(const[a,b]of WAVES)if(m>=a)w=b;let s=0;for(const k in w)s+=w[k];s*=R();for(const k in w)if((s-=w[k])<0)return k;return'imp'}
const spawn=()=>{const[x,y]=ring();return mk(wtype(),x,y)};
const target=()=>Math.min(2500,45+(G.t/60)*170+(G.t/60)**2*4)*G.cap;
function director(dt){const n=G.E.length,T=target();
 G.sp-=dt;if(G.sp<=0){G.sp=.25;let k=Math.min(9+G.t/7|0,T-n|0);for(;k>0;k--)spawn();
  if(R()<.012+G.t/50000&&n<T+80){const a=R()*TAU,d=Math.hypot(view.w,view.h)/2+30,ty=wtype();for(let i=0;i<26+G.t/20;i++)mk(ty,G.x+Math.cos(a)*d+rr(-50,50),G.y+Math.sin(a)*d+rr(-50,50))}
  if(G.big.filter(e=>e.prop).length<7&&R()<.12){const[x,y]=ring();mk('snop',x,y)}}
 if(G.t>=G.next&&!demo){G.next+=75;const[x,y]=ring(),e=mk(pick(['bub','vlk','hej','cert'].slice(0,2+(G.t/240|0))),x,y,2,11+G.t/10);e.sp*=.9;e.xp=20;e.chest=1}
 const B=[[180,'vlk','Vlčí král',38],[360,'vod','Starý hastrman',75],[540,'cert','Luciper',110],[720,'pol','Polednice',1]][G.bossI];
 if(B&&G.t>=B[0]&&!demo){G.bossI++;boss(B)}
 else if(G.bossI>3&&!G.boss&&G.t>G.nb&&!demo)boss([0,'pol','Polednice',1])}
function boss(B){const[x,y]=ring(),e=mk(B[1],x,y,B[1]=='pol'?1.6:3,B[3]);if(B[1]=='pol'){e.hp=e.mh=95000*(G.t/720)**3;}e.r=B[1]=='pol'?20:22;e.boss=B[2];e.chest=1;e.xp=60;e.cd=2;e.sp=cl(e.sp,44,52);G.boss=e;if(!G.big.includes(e))G.big.push(e);on.boss?.(e)}
/* ---------- damage ---------- */
const am=()=>G.amT>0;
function hit(e,d,src,kx=0,ky=0){if(e.dead)return;d*=G.m.dmg*(am()?2:1);let c=R()<G.m.cr;if(c)d*=G.m.kd;d*=rr(.88,1.12);e.hp-=d;if(c)G.s.crit++;if(d>G.s.max)G.s.max=d;G.dmgBy[src]=(G.dmgBy[src]||0)+Math.min(d,e.hp+d);if(e.sc==1)e.fl=.09;else if(e.fl<-.22)e.fl=.05;const k=e.boss?0:e.sc>1?.25:1;e.vx+=kx*k;e.vy+=ky*k;on.hit?.(e,d,c,kx,ky);
 if(e.hp<=0)die(e,kx,ky)}
function die(e,kx,ky){e.dead=1;if(e.prop){G.s.prop++;const r=R(),t=r<.55-.1*G.m.luck?'gros':r<.75?'kolac':r<.88?'podkova':'medovina';G.pk.push({t,x:e.x,y:e.y});on.smash?.(e);return}
 G.kills++;G.kt[mon(e)]=(G.kt[mon(e)]||0)+1;if(e.boss)G.s.boss++;else if(e.chest)G.s.big++;
 if(!am()&&++G.amok>=G.amN){G.amok=0;G.amN=G.amN*1.22+25;amokGo()}
 if(e.xp){const v=e.xp;if(G.gm.length>240){let q=G.gm[0],m=1e9;for(const o of G.gm){const d=(o.x-e.x)**2+(o.y-e.y)**2;if(d<m){m=d;q=o}}q.v+=v}else G.gm.push({x:e.x,y:e.y,v,f:0})}
 if(R()<.045*G.m.luck/(1+G.kills/400))G.pk.push({t:'gros',x:e.x,y:e.y});
 if(e.chest)G.pk.push({t:'truhla',x:e.x,y:e.y});
 on.die?.(e,kx,ky);
 if(e.boss){G.boss=null;G.nb=G.t+180;if(e.ty=='pol'){G.gold+=150;if(!G.won){G.won=true;G.winT=1.6}}}}
function amokGo(){G.s.amok++;G.amT=7;on.amok?.()}
function hurt(d,by){if(G.hurt>0||G.inv>0||demo||G.over)return;d=Math.max(1,d-G.m.arm);if(am())d*=.5;G.s.taken+=Math.min(d,G.hp);G.hp-=d;G.hurt=.24;G.fl=.12;on.hurt?.(d);
 if(G.hp>0&&G.hp<G.m.hp*.25&&!am()&&G.t>=(G.rageAt||0)){G.rageAt=G.t+60;amokGo()}
 if(G.hp<=0){if(G.life){G.life--;G.s.wind++;G.hp=G.m.hp*.6;G.inv=3;on.wind?.();nova(170,120,320,'zvon')}else{G.hp=0;G.by=by;G.over=true;G.endT=1.3;on.dead?.()}}}
/* ---------- queries ---------- */
function grid(){head.fill(-1);const E=G.E,ox=G.x-GW*CS/2,oy=G.y-GW*CS/2;for(let i=0;i<E.length;i++){const e=E[i];if(e.r>12||e.prop)continue;const a=(e.x-ox)/CS|0,b=(e.y-oy)/CS|0;if(a<0||b<0||a>=GW||b>=GW)continue;const k=b*GW+a;nxt[i]=head[k];head[k]=i}G.ox=ox;G.oy=oy}
function near(x,y,r,f){for(const e of G.big)if(!e.dead&&(e.x-x)**2+(e.y-6*e.sc-y)**2<(r+e.r)**2)f(e);
 const q=r+9,a0=cl((x-q-G.ox)/CS|0,0,GW-1),a1=cl((x+q-G.ox)/CS|0,0,GW-1),b0=cl((y-q-G.oy)/CS|0,0,GW-1),b1=cl((y+q+6-G.oy)/CS|0,0,GW-1);
 for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++)for(let i=head[b*GW+a];i>=0;i=nxt[i]){const e=G.E[i];if(e&&!e.dead&&(e.x-x)**2+(e.y-6-y)**2<(r+e.r)**2)f(e)}}
function nearest(){let b=null,m=1e9;for(const e of G.E){if(e.dead||e.prop)continue;const d=(e.x-G.x)**2+(e.y-G.y)**2;if(d<m){m=d;b=e}}return b}
function nova(r,d,kb,src){on.nova?.(G.x,G.y-6,r);near(G.x,G.y-6,r,e=>{const a=Math.atan2(e.y-G.y,e.x-G.x);hit(e,d,src,Math.cos(a)*kb,Math.sin(a)*kb);if(G.ev.zvon)e.slow=2})}
/* ---------- weapons ---------- */
const wst=k=>{const s=WP[k].s(G.W[k]);if(s.n)s.n+=G.m.n;if(s.t)s.t*=G.m.dur;return s};
const aimA=()=>G.aim?Math.atan2(G.aim[1],G.aim[0]):G.na&&!G.na.dead?Math.atan2(G.na.y-G.y,G.na.x-G.x):Math.atan2(G.fy,G.fx);
const shot=(k,a,sp,o)=>{if(G.pr.length<320)G.pr.push({k,x:G.x,y:G.y-8,a,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,rot:a,hs:new Set(),t:0,sc:1,...o})};
function slash(a,r,arc,d,heal){let h=0;near(G.x,G.y-6,r,e=>{const b=Math.atan2(e.y-G.y,e.x-G.x);let q=Math.abs(b-a)%TAU;if(q>PI)q=TAU-q;if(q<arc||(e.x-G.x)**2+(e.y-G.y)**2<300){h++;hit(e,d,'kosa',Math.cos(b)*110,Math.sin(b)*110)}});if(heal)G.hp=Math.min(G.m.hp,G.hp+Math.min(h,12)*.25);on.slash?.(a,r,arc,h)}
const FIRE={
kosa(s,ev,l){const a=aimA(),r=s.r*G.m.ar;if(ev)slash(a,r*1.35,PI,s.dmg*2.1,1);else{slash(a,r,1.15,s.dmg);if(l>3||G.m.n)slash(a+PI,r*.85,1,s.dmg*.7)}},
sekery(s,ev){const a=aimA(),n=ev?8+G.m.n:s.n;for(let i=0;i<n;i++)shot('sekery',ev?a+i*TAU/n:a+(i-(n-1)/2)*.42,230,{d:s.dmg*(ev?2:1),r:8*G.m.ar*(ev?1.7:1),life:1.5,p:999,back:1,sc:G.m.ar*(ev?1.7:1),spin:16})},
vidle(s,ev){const a=aimA(),n=ev?9+G.m.n:s.n;for(let i=0;i<n;i++)shot('vidle',a+(i-(n-1)/2)*(ev?.13:.16),330,{d:s.dmg*(ev?1.5:1),r:6*G.m.ar,life:1.2*G.m.dur,p:ev?999:s.p,sc:G.m.ar*.9})},
mlyn(s,ev){const a=aimA(),n=ev?3+G.m.n:s.n;for(let i=0;i<n;i++)shot('mlyn',a+i*TAU/Math.max(n,2)*(ev?1:.5),120,{d:s.dmg*(ev?1.7:1),r:s.r*G.m.ar*(ev?1.9:1),life:3.4*G.m.dur,p:999,re:.45,sc:s.r*G.m.ar*(ev?1.9:1)/8,spin:7,kb:140,bnc:1})},
smola(s,ev){if(ev){G.pool.push({x:G.x,y:G.y,r:s.r*G.m.ar*1.1,d:s.dmg*1.9,t:4*G.m.dur,q:0});return}for(let i=0;i<s.n;i++){const e=near1();G.pool.push({x:e?e.x:G.x+rr(-90,90),y:e?e.y:G.y+rr(-60,60),r:s.r*G.m.ar,d:s.dmg,t:s.t,q:0})}},
perun(s,ev){const n=ev?s.n*2:s.n;for(let i=0;i<n;i++){const e=near1();if(!e)break;on.bolt?.(e.x,e.y);near(e.x,e.y-6,s.r*G.m.ar*(ev?1.4:1),q=>hit(q,s.dmg*(ev?1.4:1),'perun',0,0))}},
zvon(s,ev){nova(s.r*G.m.ar*(ev?1.5:1),s.dmg*(ev?2:1),230,'zvon');on.bell?.()}};
function near1(){const E=G.E;for(let i=0;i<14&&E.length;i++){const e=pick(E);if(!e.dead&&!e.prop&&Math.abs(e.x-G.x)<view.w*.48&&Math.abs(e.y-G.y)<view.h*.47)return e}return null}
function weapons(dt){const cdm=G.m.cd/(am()?1.6:1);for(const k in G.W){const l=G.W[k],s=wst(k),ev=G.ev[k];
 if(k=='cepy'){const n=s.n+(ev?2:0),sp=ev?4.6:3.1;G.orb+=dt*sp*(am()?1.5:1);const rs=ev?[s.r,s.r*1.75]:[s.r];rs.forEach((r,q)=>{for(let i=0;i<n;i++){const a=(q?-1:1)*G.orb+i*TAU/n,x=G.x+Math.cos(a)*r*G.m.ar,y=G.y-6+Math.sin(a)*r*G.m.ar;if((G.tick+i)%2==0)near(x,y,8*G.m.ar,e=>{if(e.oc>G.t)return;e.oc=G.t+.32*G.m.cd;hit(e,s.dmg*(ev?1.7:1),k,(e.x-G.x)*2.2,(e.y-G.y)*2.2)})}});continue}
 G.cd[k]=(G.cd[k]??.3)-dt;if(G.cd[k]<=0){G.cd[k]=(k=='smola'&&ev?.28:ev?s.cd*.8:s.cd)*cdm;FIRE[k](s,ev,l)}}}
/* ---------- cards and chests ---------- */
function options(){const g=G,o=[],nw=Object.keys(g.W).length,np=Object.keys(g.P).length;for(const k in WP){const l=g.W[k];if(l?l<6:nw<5)o.push([k,1,l||0,l?2:1.1])}for(const k in PS){const l=g.P[k];if(l?l<5:np<5){const pair=Object.keys(g.W).some(w=>WP[w].ev==k);o.push([k,0,l||0,(l?1.3:1)*(pair?1.6:1)])}}return o}
function draft(n){const o=options(),r=[];while(r.length<n&&o.length){let s=o.reduce((a,b)=>a+b[3],0)*R(),i=0;while((s-=o[i][3])>0&&i<o.length-1)i++;r.push(o.splice(i,1)[0])}return r}
const give=([k,w])=>{const g=G;if(w){g.W[k]=(g.W[k]||0)+1}else{g.P[k]=(g.P[k]||0)+1;calc();if(k=='chleba')g.hp=Math.min(g.m.hp,g.hp+45)}on.inv?.()};
// one pending level: picks a card itself in auto mode, otherwise hands the cards to on.level and returns true
function levelUp(){const d=draft(R()<(G.m.luck-1)*.6?4:3);G.q--;if(!d.length){G.gold+=10;G.hp=Math.min(G.m.hp,G.hp+15);return false}
 if(opt.auto||G.auto){d.sort((a,b)=>b[1]*2+b[2]*.3-a[1]*2-a[2]*.3);give(d[0]);on.auto?.(d[0]);return false}on.level?.(d);return true}
function reroll(n){if(!G.rer)return null;G.rer--;return draft(n)}
function skip(){G.gold+=5}
function chest(){const g=G;coins(20*G.b.gold*opt.bonus);const ev=Object.keys(g.W).find(k=>g.W[k]>=6&&!g.ev[k]&&g.P[WP[k].ev]),res=[];
 if(ev){g.ev[ev]=1;on.inv?.()}else for(let i=R()<.08*G.m.luck?5:R()<.25*G.m.luck?3:1;i>0;i--){const o=options().filter(o=>o[2]);const x=o.length?pick(o):null;if(!x){g.gold+=25;continue}res.push(x);give(x)}
 on.chest?.(res,ev,!!(opt.auto||G.auto))}
// coins are whole numbers; the fraction from bonuses waits in G.cents for the next pickup
function coins(v){v+=G.cents;const n=Math.floor(v+1e-9);G.cents=Math.max(0,v-n);G.gold+=n}
function take(k){on.pick?.(k.t);G.s[k.t]=(G.s[k.t]||0)+1;if(k.t=='gros')coins((5+G.t/80)*G.b.gold*opt.bonus);if(k.t=='kolac')G.hp=Math.min(G.m.hp,G.hp+G.m.hp*.35);if(k.t=='podkova')for(const m of G.gm)m.f=Math.max(1,m.f);if(k.t=='medovina')amokGo();if(k.t=='truhla'&&!demo)chest()}
/* demo hero */
function bot(){let x=0,y=0;near(G.x,G.y,64,e=>{if(e.prop)return;const dx=G.x-e.x,dy=G.y-e.y,d=dx*dx+dy*dy+30;x+=dx/d;y+=dy/d});for(const b of G.eb){const dx=G.x-b.x,dy=G.y-b.y,d=dx*dx+dy*dy+20;if(d<2500){x+=dx/d*2;y+=dy/d*2}}const a=G.t*.5;x+=Math.cos(a)*.06;y+=Math.sin(a)*.06;let q=null,m=9e3;for(const g of G.gm){const d=(g.x-G.x)**2+(g.y-G.y)**2;if(d<m){m=d;q=g}}for(const g of G.pk){q=(g.x-G.x)**2+(g.y-G.y)**2<4e4?g:q}if(q){const d=Math.hypot(q.x-G.x,q.y-G.y)||1;x+=(q.x-G.x)/d*.12;y+=(q.y-G.y)/d*.12}const l=Math.hypot(x,y)||1;return[x/l,y/l]}
/* ---------- simulation step ---------- */
// inp: {x, y, aim}, the walking direction and an optional aiming direction
function step(inp){const dt=DT,g=G,tick=++G.tick;if(g.over){g.endT-=dt;if(g.endT<=0&&!g.shown){g.shown=1;on.end?.(false)}return}
 g.t+=dt;g.hurt-=dt;g.fl-=dt;g.inv-=dt;if(g.amT>0)g.amT-=dt;
 g.hp=Math.min(g.m.hp,g.hp+g.m.reg*dt);
 let mx=0,my=0;if(demo||g.bot)[mx,my]=bot();else{if(inp){mx=inp.x;my=inp.y}g.aim=inp?.aim||null}const L=Math.hypot(mx,my);if(L>1){mx/=L;my/=L}g.mv=L>.1;const v=g.m.sp*(am()?1.3:1);g.x+=mx*v*dt;g.y+=my*v*dt;g.s.way+=Math.min(L,1)*v*dt;if(L>.1){g.fx=mx;g.fy=my;if(Math.abs(mx)>.1)g.face=mx<0?-1:1}
 director(dt);grid();if(tick%6==0||!g.na||g.na.dead)g.na=nearest();weapons(dt);
 const E=g.E,far=Math.hypot(view.w,view.h)/2+130;
 for(let i=0;i<E.length;i++){const e=E[i];if(e.dead)continue;let dx=g.x-e.x,dy=g.y-e.y;const d=Math.hypot(dx,dy)||1;
  if(d>far){if(e.prop){e.dead=1;continue}const[a,b]=ring();e.x=a;e.y=b;continue}
  if(e.prop){e.fl-=dt;continue}
  dx/=d;dy/=d;let s=e.sp;if(e.slow>0){e.slow-=dt;s*=.4}e.fl-=dt;
  if(e.ty=='blu'){const w=Math.sin(g.t*5+e.ph)*.9;[dx,dy]=[dx-dy*w,dy+dx*w]}
  if(e.ty=='vod'){if(d<120&&!e.boss)s*=.15;e.cd-=dt;if(e.cd<=0&&d<190){e.cd=e.boss?1.5:rr(3,5);const a=Math.atan2(g.y-e.y,g.x-e.x),n=e.boss?9:1;for(let q=0;q<n&&g.eb.length<140;q++){const b=a+(q-(n-1)/2)*.22;g.eb.push({x:e.x,y:e.y-8,vx:Math.cos(b)*78,vy:Math.sin(b)*78,t:4,d:e.dmg,o:mon(e)})}}}
  else if(e.boss){e.cd-=dt;if(e.ds>0){e.ds-=dt;s*=4.2;dx=e.dx;dy=e.dy}
   if(e.cd<=0){e.st=(e.st||0)+1;const po=e.ty=='pol';e.cd=po?1.7:2.8;const m=e.st%3;if(m==0){e.ds=.65;e.dx=dx;e.dy=dy}else if(m==1&&po){const n=16+(e.hp<e.mh/2?8:0);for(let q=0;q<n;q++){const b=q*TAU/n+e.st;g.eb.push({x:e.x,y:e.y-12,vx:Math.cos(b)*92,vy:Math.sin(b)*92,t:4,d:18,k:1,o:mon(e)})}}else for(let q=0;q<(po?34:14)&&g.E.length<3500;q++){const b=R()*TAU;mk(po?'umr':e.ty=='vlk'?'vlk':'imp',e.x+Math.cos(b)*40,e.y+Math.sin(b)*40)}}}
  if((i+tick)%3==0&&e.r<=12){let n=0;const a=(e.x-g.ox)/CS|0,b=(e.y-g.oy)/CS|0;for(let q=-1;q<2&&n<7;q++)for(let w=-1;w<2&&n<7;w++){const A=a+w,B=b+q;if(A<0||B<0||A>=GW||B>=GW)continue;for(let j=head[B*GW+A];j>=0&&n<7;j=nxt[j]){if(j==i)continue;const o=E[j];if(!o)continue;const ex=e.x-o.x,ey=e.y-o.y,m=(e.r+o.r)*.82,D=ex*ex+ey*ey;if(D<m*m){n++;const z=Math.sqrt(D)||1,f=(m-z)*.42;e.x+=(D?ex/z:R()-.5)*f;e.y+=(D?ey/z:R()-.5)*f}}}}
  const kz=e.vx*e.vx+e.vy*e.vy>900?.25:1;e.x+=(dx*s*kz+e.vx)*dt;e.y+=(dy*s*kz+e.vy)*dt;e.vx*=.88;e.vy*=.88;
  if(d<e.r+5)hurt(e.dmg,mon(e))}
 /* projectiles */
 for(const p of g.pr){p.t+=dt;p.rot=p.spin?p.rot+p.spin*dt:p.a;if(p.back){const f=1-p.t*1.9;if(f>0){p.x+=p.vx*f*dt;p.y+=p.vy*f*dt}else{if(!p.tn){p.tn=1;p.hs.clear()}const dx=g.x-p.x,dy=g.y-8-p.y,d=Math.hypot(dx,dy)||1,s=Math.min(360,-f*340);p.x+=dx/d*s*dt;p.y+=dy/d*s*dt;if(d<12)p.life=0;else p.life=9}}
  else{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.bnc){if(Math.abs(p.x-g.x)>view.w/2-8&&(p.x-g.x)*p.vx>0)p.vx*=-1;if(Math.abs(p.y-g.y)>view.h/2-8&&(p.y-g.y)*p.vy>0)p.vy*=-1}}
  if(p.re&&p.t>(p.nr||p.re)){p.nr=p.t+p.re;p.hs.clear()}
  near(p.x,p.y,p.r,e=>{if(p.p<0||p.hs.has(e))return;p.hs.add(e);const k=(p.kb||60)/Math.max(1,Math.hypot(p.vx,p.vy));hit(e,p.d,p.k,p.vx*k,p.vy*k);if(--p.p<0)p.life=0})}
 g.pr=g.pr.filter(p=>p.t<p.life);
 for(const p of g.pool){p.t-=dt;p.q-=dt;if(p.q<=0){p.q=.33;near(p.x,p.y-4,p.r,e=>hit(e,p.d,'smola'))}}g.pool=g.pool.filter(p=>p.t>0);
 for(const b of g.eb){b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if((b.x-g.x)**2+(b.y-g.y+7)**2<72){hurt(b.d,b.o);b.t=0}}g.eb=g.eb.filter(b=>b.t>0);
 /* pickups */
 const mg=g.m.mag;for(const m of g.gm){const dx=g.x-m.x,dy=g.y-6-m.y,d=Math.hypot(dx,dy)||1;if(d<mg)m.f=Math.max(m.f,60);if(m.f){m.f+=520*dt;m.x+=dx/d*m.f*dt;m.y+=dy/d*m.f*dt;if(d<9||d<m.f*dt){m.d=1;g.s.gems++;g.xp+=m.v*g.m.xp;on.gem?.()}}}g.gm=g.gm.filter(m=>!m.d);
 for(const k of g.pk)if((k.x-g.x)**2+(k.y-g.y)**2<(k.t=='gros'?mg*mg*.6:260)){k.d=1;take(k)}g.pk=g.pk.filter(k=>!k.d);if(g.pk.length>60)g.pk.splice(g.pk.findIndex(k=>k.t!='truhla'),1);
 g.E=E.filter(e=>!e.dead);if(g.big.some(e=>e.dead))g.big=g.big.filter(e=>!e.dead);
 if(!demo){while(g.xp>=need(g.lvl)){g.xp-=need(g.lvl);g.lvl++;g.q++}if(g.q)levelUp()}else g.xp=0;
 if(g.winT>0&&(g.winT-=dt)<=0)on.end?.(true)}
G.hp=G.b.hp;G.W[c[2]]=1;calc();
if(demo){G.t=330;G.W={kosa:5,cepy:4,perun:3,sekery:4};G.P={slivovice:3,toporo:2};calc();for(let i=0;i<330;i++)spawn();G.E.forEach(e=>{e.x*=rr(.35,1);e.y*=rr(.35,1)})}
return{G,step,levelUp,give,reroll,skip,wst,aimA,am,bot,mk,spawn,get rng(){return rs>>>0}}}
return{WP,LB,PS,CH,UP,EN,WAVES,SPD,GB,DT,need,mon,createRun}});
