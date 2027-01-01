{
'use strict';
const VERSION='0.3.4'; // bump with every release; shown in the menu and on the pause screen
const $=i=>document.getElementById(i),R=Math.random,PI=Math.PI,TAU=PI*2,rr=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0],cl=(v,a,b)=>v<a?a:v>b?b:v;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- save ---------- */
const KEY='krvavazatva1';
let S={gold:0,up:{},ch:'znec',own:['znec'],o:{snd:1,sp:1,gore:1,fx:1,auto:0,follow:1,mouse:0,num:1,vib:1,lang:/^(cs|sk)/i.test(navigator.language)?'cs':'en'},best:{k:0,t:0}};
try{const d=JSON.parse(localStorage.getItem(KEY));if(d)S={...S,...d,o:{...S.o,...d.o}}}catch{}S.gold=Math.max(0,Math.floor(+S.gold||0));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
/* ---------- language: Czech text is the key, English the value ---------- */
const EN_={
 "Uložená hra": "Saved game",
 "Export": "Export",
 "Import": "Import",
 "Groše, hrdinové, vylepšení, rekordy i statistiky v jednom zašifrovaném souboru. Přeneseš je do jiného prohlížeče nebo na jiný počítač.": "Coins, heroes, upgrades, records and statistics in one encrypted file. Take it to another browser or computer.",
 "Vyber soubor, nebo vlož zkopírovaný text. Nahradí tvůj současný postup, nastavení hry zůstane.": "Choose a file or paste the copied text. It replaces your current progress; game settings stay.",
 "Stáhnout soubor": "Download file",
 "Zkopírovat text": "Copy text",
 "Vybrat soubor": "Choose file",
 "Načíst vložený text": "Load pasted text",
 "Sem vlož text uložené hry": "Paste the saved game text here",
 "Zkopírováno.": "Copied.",
 "Kopírování nevyšlo. Text je označený níže, zkopíruj ho ručně.": "Copying failed. The text is selected below, copy it by hand.",
 "Soubor je připravený ke stažení.": "The file is ready to download.",
 "Tohle není uložená hra z Rye or Die.": "This is not a Rye or Die saved game.",
 "Uložená hra je poškozená nebo ji někdo upravil. Nic se nezměnilo.": "The saved game is damaged or has been altered. Nothing was changed.",
 "Uložená hra je z novější verze. Nejdřív obnov stránku.": "The saved game is from a newer version. Reload the page first.",
 "Šifrování funguje jen přes HTTPS.": "Encryption only works over HTTPS.",
 "Teď máš": "You have now",
 "V souboru je": "The file holds",
 "uloženo": "saved",
 "Nahradit postup": "Replace progress",
 "Zrušit": "Cancel",
 "Hotovo, postup je načtený.": "Done, your progress is loaded.",
 "Nic se nezměnilo.": "Nothing was changed.",
 "Vrátit postup před importem": "Undo the import",
 "Původní postup je zpátky.": "Your previous progress is back.",
 "Statistiky": "Statistics",
 "Zatím tu nic není. Statistiky se začnou počítat po první hře.": "Nothing here yet. Statistics start with your first run.",
 "Počítá se od": "Counting since",
 "her": "runs",
 "smrtí": "deaths",
 "výher": "wins",
 "útěků": "runs abandoned",
 "průměrná výdrž": "average survival",
 "nejdelší výdrž": "longest survival",
 "zabitých za hru": "kills per run",
 "zabitých celkem": "killed in total",
 "průměrná úroveň": "average level",
 "Jak dlouho vydržíš": "How long you last",
 "Posledních 20 her, nejnovější vpravo.": "Your last 20 runs, newest on the right.",
 "Kdy umíráš": "When you die",
 "Počet smrtí podle minuty hry.": "Deaths by minute of the run.",
 "Kdo tě zabíjí": "What kills you",
 "Koho zabíjíš": "What you kill",
 "Zbraně podle poškození": "Weapons by damage",
 "Hrdinové": "Heroes",
 "Poslední hry": "Recent runs",
 "Souhrn": "Totals",
 "výhra": "win",
 "smrt": "death",
 "útěk": "fled",
 "min": "min",
 "Čas v poli": "Time in the field",
 "Celkové poškození": "Damage dealt",
 "Utržené zranění": "Damage taken",
 "Nejsilnější rána": "Hardest hit",
 "Kritických zásahů": "Critical hits",
 "Zabitých bossů": "Bosses killed",
 "Zabitých obrů": "Giants killed",
 "Spuštěných Amoků": "Rampages",
 "Vyvinutých zbraní": "Weapons evolved",
 "Otevřených truhel": "Chests opened",
 "Sebraných drahokamů": "Gems collected",
 "Vydělaných grošů": "Coins earned",
 "Snědených koláčů": "Pies eaten",
 "Vypitých medovin": "Meads drunk",
 "Rozbitých snopů": "Sheaves smashed",
 "Nachozeno": "Distance walked",
 "Nejvyšší úroveň": "Highest level",
 "Druhých dechů": "Second winds used",
 "Vynulovat statistiky": "Reset statistics",
 "Opravdu vynulovat?": "Really reset?",
 "Čertík": "Imp",
 "Umrlec": "Undead",
 "Bubák": "Bogeyman",
 "Bludička": "Will-o'-the-wisp",
 "Vlkodlak": "Werewolf",
 "Vodník": "Vodník",
 "Hejkal": "Hejkal",
 "Čert": "Devil",
 "Filmový Amok": "Cinematic rampage",
 "Černobílé pole, rudá krev, rozostření a otřesy obrazu. Vypnuto: jen rudé okraje.": "Black-and-white field, red blood, blur and a shaking picture. Off: red edges only.",
 "+7 % šance na kritický zásah": "+7% critical hit chance",
 "Síla": "Might",
 "+8 % poškození": "+8% damage",
 "Rychlost útoku": "Attack speed",
 "Útoky o 5 % častěji": "Attacks 5% more often",
 "Kritický zásah": "Critical chance",
 "+3 % šance na kritický zásah": "+3% critical hit chance",
 "Drtivost": "Critical damage",
 "Kritický zásah o 30 % silnější": "Critical hits 30% stronger",
 "Velikost útoků": "Area",
 "+7 % velikost útoků": "+7% attack size",
 "Výdrž útoků": "Duration",
 "Louže, kameny a vidle vydrží o 12 % déle": "Pools, stones and forks last 12% longer",
 "Počet střel": "Amount",
 "+1 kus u každé zbraně, kosa seká i dozadu": "+1 projectile for every weapon, the scythe also cuts behind you",
 "Zdraví": "Health",
 "Regenerace": "Recovery",
 "Hojení 0,2 za vteřinu": "Heals 0.2 per second",
 "Zbroj": "Armor",
 "O 1 menší zranění": "1 less damage taken",
 "+4 % rychlost chůze": "+4% walking speed",
 "Přitažlivost": "Magnet",
 "+20 % dosah sběru": "+20% pickup range",
 "Štěstí": "Luck",
 "Víc kořisti, lepší truhly a občas čtvrtá karta": "More loot, better chests and sometimes a fourth card",
 "Chamtivost": "Greed",
 "+12 % grošů": "+12% coins",
 "Učenlivost": "Growth",
 "+7 % zkušeností": "+7% experience",
 "Úroveň postavy": "Hero level",
 "Na maximu": "Maxed",
 "Vrátit všechny groše": "Refund all coins",
 "Každý hrdina začíná slabý. Za groše z pole mu tu natrvalo zvedneš staty. Máš": "Every hero starts out weak. Spend the coins you reaped to raise their stats for good. You have",
 "Kosa": "Scythe",
 "Široký sek před tebou.": "A wide slash in front of you.",
 "Smrtka": "Grim Harvest",
 "Seká dokola a pije krev.": "Slashes all around and drinks blood.",
 "Sekery": "Axes",
 "Vyletí, prosekají se skrz a vrátí se.": "Fly out, cut through and come back.",
 "Mýtina": "Clearcut",
 "Osm obřích seker do všech stran.": "Eight giant axes in every direction.",
 "Cepy": "Flails",
 "Ostnaté koule krouží kolem tebe.": "Spiked balls circle around you.",
 "Mlátička": "Thresher",
 "Dva prstence, které se nezastaví.": "Two rings that never stop.",
 "Vidle": "Pitchforks",
 "Rychlé rány tam, kam míříš.": "Quick stabs wherever you aim.",
 "Peklo z vidlí": "Fork Hell",
 "Nekonečný vějíř skrz celou hordu.": "An endless fan through the whole horde.",
 "Vařící smola": "Boiling Pitch",
 "Rozleje hořící louže mezi nepřátele.": "Spills burning pools among the enemies.",
 "Očistec": "Purgatory",
 "Hoří ti země pod nohama všude, kudy jdeš.": "The ground burns wherever you walk.",
 "Perun": "Perun",
 "Blesky trhají náhodné cíle.": "Lightning tears random targets apart.",
 "Hněv Perunův": "Wrath of Perun",
 "Bouře, která nepřestává.": "A storm that never ends.",
 "Mlýnský kámen": "Millstone",
 "Převálcuje všechno v cestě.": "Rolls over everything in its way.",
 "Rozemleto": "Ground to Flour",
 "Tři obří kameny drtí celé pole.": "Three giant stones crush the whole field.",
 "Zvon": "Bell",
 "Rázová vlna odhodí hordu od tebe.": "A shockwave throws the horde back.",
 "Umíráček": "Death Knell",
 "Každý úder zlomí a zpomalí celé okolí.": "Every toll breaks and slows all around you.",
 "Poškození": "Damage",
 "Prodleva": "Cooldown",
 "Dosah": "Reach",
 "Počet": "Count",
 "Průraz": "Pierce",
 "Trvání": "Duration",
 "Slivovice": "Plum Brandy",
 "+12 % poškození": "+12% damage",
 "Brousek": "Whetstone",
 "Útoky o 7 % častěji": "Attacks 7% more often",
 "Vysoké boty": "High Boots",
 "+8 % rychlost chůze": "+8% walking speed",
 "Bochník": "Loaf of Bread",
 "+20 zdraví a doléčení": "+20 health and a heal",
 "Podkova": "Horseshoe",
 "+35 % dosah sběru": "+35% pickup range",
 "Dlouhé topůrko": "Long Handle",
 "+9 % velikost útoků": "+9% attack size",
 "Čtyřlístek": "Four-leaf Clover",
 "Česnek": "Garlic",
 "Hojení 0,5 za vteřinu a o 1 menší zranění": "Heals 0.5 per second, 1 less damage taken",
 "Žnec": "Reaper",
 "Kosa, +20 zdraví": "Scythe, +20 health",
 "Dřevorubec": "Lumberjack",
 "Sekery, +10 % poškození": "Axes, +10% damage",
 "Kovářka": "Blacksmith",
 "Cepy, +12 % rychlost": "Flails, +12% speed",
 "Tvrdá ruka": "Heavy Hand",
 "+6 % poškození": "+6% damage",
 "Selský kořen": "Peasant Stock",
 "+12 zdraví": "+12 health",
 "Lehké nohy": "Light Feet",
 "+3 % rychlost": "+3% speed",
 "Magnetovec": "Lodestone",
 "+15 % dosah sběru": "+15% pickup range",
 "Skrblík": "Penny Pincher",
 "+15 % grošů": "+15% coins",
 "Nová volba": "Second Choice",
 "+1 přehození karet za hru": "+1 card reroll per run",
 "Druhý dech": "Second Wind",
 "Jednou za hru vstaneš z mrtvých": "Rise from the dead once per run",
 "Vlčí král": "Wolf King",
 "Starý hastrman": "Old Vodník",
 "Luciper": "Lucifer",
 "Polednice": "Lady Midday",
 "Amok!": "Rampage!",
 "zabito": "killed",
 "v poli": "in the field",
 "grošů": "coins",
 "Úroveň": "Level",
 "úroveň": "level",
 "Nové": "New",
 "Přehodit": "Reroll",
 "Rychlost": "Speed",
 "groše": "coins",
 "Vyvine se s předmětem": "Evolves with",
 "Vyvinuto": "Evolved",
 "Truhla": "Chest",
 "Zbraň se proměnila": "Your weapon has evolved",
 "Zapnuto": "On",
 "Vypnuto": "Off",
 "Vybírat vylepšení automaticky": "Pick upgrades automatically",
 "Hra se nezastaví při nové úrovni. Hodí se pro 3× a 5×.": "The game won't stop on level-up. Handy at 3× and 5×.",
 "Chodit za kurzorem": "Follow the cursor",
 "Vypnuto: jde se jen s podrženým levým tlačítkem.": "Off: you walk only while holding the left button.",
 "Mířit myší": "Aim with the mouse",
 "Vypnuto: míří se na nejbližšího.": "Off: aims at the nearest enemy.",
 "Naplno krvavé": "Full gore",
 "Vypnuto: méně krve, žádné kusy těl.": "Off: less blood, no body parts.",
 "Čísla poškození": "Damage numbers",
 "Vibrace ovladače": "Controller vibration",
 "Zvuk a hudba": "Sound and music",
 "Ovládání": "Controls",
 "Pauza": "Paused",
 "Zpět": "Back",
 "Zpět do pole": "Back to the field",
 "Zvuk zapnut": "Sound on",
 "Zvuk vypnut": "Sound off",
 "Poledne odbilo. Pole je tvoje.": "Noon has struck. The field is yours.",
 "Utekl jsi z pole": "You fled the field",
 "Pole tě pohltilo": "The field took you",
 "zabitých": "killed",
 "rekord zabitých": "kill record",
 "Do poledne zbývá 12 minut": "12 minutes till noon",
 "Odemknout za": "Unlock for",
 "Chybí": "Missing",
 "Hotovo": "Done",
 "Koupit za": "Buy for",
 "vybrat": "select",
 "zpět": "back",
 "vzít": "take",
 "přehodit": "reroll",
 "přeskočit": "skip",
 "připojen": "connected",
 "Ovladač": "Controller",
 "Ovladač se odpojil": "Controller disconnected",
 "připojeno. Pohni páčkou, tečky se pohnou s ní.": "connected. Move a stick and the dots move with it.",
 "Ovladač nevidím. Připoj ho přes USB nebo Bluetooth a stiskni na něm libovolné tlačítko.": "No controller found. Connect it by USB or Bluetooth and press any button on it.",
 "Zvuk": "Sound",
 "Pozastavit": "Pause",
 "Dvanáct minut do poledne. Ty jen chodíš, zbraně sekají samy. Přežij hordu a zabij Polednici.": "Twelve minutes till noon. You only walk, the weapons do the cutting. Survive the horde and kill Lady Midday.",
 "Do pole": "Into the field",
 "Kovárna": "Smithy",
 "Přeskočit": "Skip",
 "Groše z pole tu měníš za trvalá vylepšení. Máš": "Trade the coins you reaped for permanent upgrades. You have",
 "Vzdát to": "Give up",
 "Znovu do pole": "Back into the field",
 "Menu": "Menu",
 "Pokračovat donekonečna": "Continue endlessly",
 "Myš: postava jde za kurzorem, u kurzoru se zastaví. Klávesnice: WASD nebo šipky, rychlost 1–6, pauza Esc nebo P. Mobil: táhni prstem, druhý prst míří. PS4 a PS5: levá páčka nebo šipky chodí a vybírají karty, pravá páčka míří, L1 a R1 mění rychlost, Options pauza, ✕ potvrdí, □ přehodí karty, △ je přeskočí.": "Mouse: the hero follows the cursor and stops at it. Keyboard: WASD or arrows, speed 1–6, pause Esc or P. Phone: drag a finger, a second finger aims. PS4 and PS5: left stick or d-pad walks and picks cards, right stick aims, L1 and R1 change speed, Options pauses, ✕ confirms, □ rerolls cards, △ skips them."
};
const en=()=>S.o.lang=='en',t_=s=>en()&&EN_[s]||s;
/* ---------- sprites: left halves as text, mirrored, outlined, lit ---------- */
const PAL={k:'#2b1a24',r:'#d3131f',R:'#7d0c16',w:'#fbf1d8',W:'#cdbb93',p:'#6d3580',P:'#40204f',g:'#2f7a3d',G:'#1c4d2b',b:'#66789a',B:'#3c4a63',t:'#8ff0e8',T:'#2ea69f',y:'#f7cf3c',Y:'#b9801c',s:'#eab288',S:'#b5764c',n:'#7d4f2b',N:'#4a2c19',o:'#f0762a'};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const shade=(h,f)=>{const n=parseInt(h.slice(1),16),m=v=>cl(v*f+(f>1?14:0),0,255)|0;return`rgb(${m(n>>16)},${m(n>>8&255)},${m(n&255)})`};
function bake(g,walk,shadow){ // g: array of arrays of chars
 const h=g.length,w=g[0].length,mk=f=>{
  const q=g.map(r=>r.slice());
  if(walk){const a=f?w>>1:0,b=f?w:w>>1;for(let x=a;x<b;x++){for(let y=h-4;y<h-1;y++)q[y][x]=q[y+1][x];q[h-1][x]='.'}}
  const c=cv(w+2,h+(shadow?4:2)),x=c.getContext('2d'),at=(i,j)=>q[j]?.[i]&&q[j][i]!='.'?q[j][i]:0;
  if(shadow){x.fillStyle='rgba(60,20,10,.38)';const m=(w+2)/2;for(let i=-2;i<=2;i++){const L=Math.sqrt(1-i*i/7)*w*.45|0;x.fillRect(m-L|0,h+1+i,L*2,1)}}
  for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const p=at(i,j);
   if(p){x.fillStyle=!at(i,j-1)||!at(i-1,j)?shade(PAL[p],1.18):!at(i,j+1)||!at(i+1,j)?shade(PAL[p],.72):PAL[p];x.fillRect(i+1,j+1,1,1)}
   else if(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1)){x.fillStyle='#1a0c10';x.fillRect(i+1,j+1,1,1)}}
  const l=cv(c.width,c.height),y=l.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,99,99);
  return[c,l]};
 const a=mk(0),b=walk?mk(1):a;return{c:[a[0],b[0]],f:[a[1],b[1]],w:w+2,h:h+2}}
const half=(s,walk=1)=>{const r=s.trim().split('\n').map(l=>l.trim());const w=Math.max(...r.map(l=>l.length));return bake(r.map(l=>{l=l.padStart(w,'.');return[...l,...[...l].reverse()]}),walk,1)};
const SP={
znec:half(`
...yyyy
...yyyy
...YYYY
yyyyyyy
.YYYYYY
...Ssss
...skss
...ssss
...rrrr
.wwwwrr
wwwwwww
s.wwwww
s.wwwNN
..bbbbb
..bbbbb
..bbb..
..bbb..
..NNN..`),
drev:half(`
...gggg
..ggggg
..GGGGG
...ssss
...skss
..nnnsn
..nnnnn
...nnnn
.rrrrnn
rrkrrkr
rrrrrrr
s.rkrrk
s.rrrNN
..BBBBB
..BBB..
..BBB..
..NNN..`),
kov:half(`
...rrrr
..rrrrr
..rrrrr
..ossss
..oskss
..ossss
...osss
..wwwss
.wwnnnn
sswnnnn
s.wnnyn
s.wnnnn
..pnnnn
..ppppp
..ppppp
..NN...`),
imp:half(`
.k....
kk....
.kkkkk
..kkkk
.kkkkk
.kkyyk
.kkkkk
..krrr
...kkk
.kkkkk
k.kkkk
k..kkk
..kkk.
..kk..`),
umr:half(`
...www
..wwww
..wwww
..wkkw
..wkkw
...wwk
...wkw
.....w
..wwww
.w..Ww
.w.www
.w..Ww
...www
..ww..
..w...
..ww..`),
bub:half(`
....PPP
...PPPP
..PPPPP
PPPPPPP
...WWWW
...WkWW
...WWWW
...WkkW
....WWW
.pppppp
ppppppp
WpppppN
W.ppppp
W.ppppp
..pp.pp
..NN...`),
vlk:half(`
b......
bb.....
bBb.bbb
bbbbbbb
.bbbbbb
.brrbbb
.bbbbbW
..bbbWW
..bbWwk
..bbWww
.bbbbrr
bbbbbbb
bbBbbWW
bB.bbWW
w..bbbb
..bbb..
..BB...
.wBB...`),
blu:half(`
.....t
....tt
...ttt
..tttt
.ttTTt
.tTTww
ttTkww
ttTwww
.tTTww
..tTTT
...ttt
....tt`,0),
vod:half(`
....GGGG
..GGGGGG
...ggggg
..gggggg
..gwkggg
..gwwggg
..gggggg
...gkkkk
..Tggggg
.TTTTTry
TTTTTTry
gTTTTTry
g.TTTTTT
g.TTTTTT
..BBB.BB
..BBB...
.gggg...`),
hej:half(`
...nnnnn
..nnnnnn
.nnnnnnn
.nNnnnnn
nnnyynnn
nnnykNnn
nnnnnnNN
nnNnnrrr
nnnnnwrw
nnnnnrrr
nNnnnnnn
nnnNnnnn
nnnnnnnn
nnNnnnnN
nnnnNnnn
.nnnnnnn
.Nnnn.nn
..nnn...
.NNNN...`),
cert:half(`
w.......
ww......
.ww.....
.Wwkkkkk
...ppppp
..pppppp
..pyyppp
..pykppp
..pppppp
..pprwrw
...ppppp
.kpppppp
pppppppp
ppkppppp
pp.ppkkk
w..kkkkk
..kkkkkk
..kkk.kk
..kkk...
.NNN....`),
pol:half(`
......yyyyyy
....yyyooooo
...yyyyyyyyy
...wwwwwwwww
..wwwwwwwwww
..wwwwssssss
..wwwsssssss
..wwwskkssss
..wwwsrkssss
..wwwsssssss
..wwwssskkkk
..wwwssswkwk
..wwwwsskkkk
.wwwwwwsssss
wwwwwwwwrrww
wwwwwwwwwrww
ww.wwwwwwwww
ww.wwwwwwwww
WW.wwwwwwwww
ss.wwwwwwwww
ss.wwwWwwwww
k..wwwWwwwww
k.wwwwWwwwWw
..wwwWwwwwWw
.wwwwWwwwwWw
.wwwwWwwwWww
wwwwWwwwwWww
wWwwWwwwWwww
rrrrrrrrrrrr
R.RR.RRR.RR.`)};
const snop=half(`
.y...yy
.yy.yyy
..yyyyy
..yYyyY
..YyyYy
...rrrr
...rrrr
..yyYyy
..yYyyy
.yyYyyY
.yYyyYy
yyyYyyY`,0);SP.snop=snop;
function ico(fn){const g=Array.from({length:16},()=>Array(16).fill('.')),P=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(g[y]&&x>=0&&x<16)g[y][x]=c},
 L=(a,b,c,d,k)=>{const n=Math.max(Math.abs(c-a),Math.abs(d-b),1);for(let i=0;i<=n;i++)P(a+(c-a)*i/n,b+(d-b)*i/n,k)},
 B=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)},
 D=(x,y,r,c)=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++)if((i-x)**2+(j-y)**2<=r*r)P(i,j,c)};
 fn(L,B,D,P);return bake(g,0,0).c[0]}
const IC={
kosa:ico((L)=>{L(4,15,11,2,'n');L(5,15,12,2,'N');L(12,2,6,0,'w');L(11,3,5,1,'w');L(6,0,1,4,'W');L(5,1,0,6,'W')}),
sekery:ico((L,B)=>{L(3,15,9,2,'n');L(4,15,10,2,'N');B(9,1,3,6,'b');B(12,0,2,8,'W');B(14,1,1,6,'w');B(6,2,3,3,'B')}),
cepy:ico((L,B,D,P)=>{D(8,8,4.6,'b');D(7,7,2,'W');for(const[x,y]of[[8,1],[8,15],[1,8],[15,8],[3,3],[13,3],[3,13],[13,13]])P(x,y,'w')}),
vidle:ico((L,B)=>{B(0,7,9,2,'n');B(8,3,2,10,'B');for(const y of[3,7,11])B(10,y,6,2,'W')}),
smola:ico((L,B,D)=>{D(8,9,6,'k');B(2,4,13,2,'B');B(4,3,9,2,'o');B(6,1,2,2,'y');B(10,2,2,1,'y')}),
perun:ico((L,B)=>{for(let i=0;i<3;i++){L(9+i,0,4+i,8,'y');L(5+i,8,9+i,8,'w');L(9+i,8,4+i,15,'y')}}),
mlyn:ico((L,B,D)=>{D(7.5,7.5,7.3,'W');L(3,3,12,12,'B');L(12,3,3,12,'B');D(7.5,7.5,2,'k')}),
zvon:ico((L,B,D)=>{D(8,6,4.5,'y');B(3,7,11,5,'y');B(2,12,13,2,'Y');B(7,14,3,2,'N');B(7,0,3,2,'Y')}),
slivovice:ico((L,B)=>{B(6,0,4,5,'t');B(6,0,4,2,'n');B(4,5,8,10,'T');B(5,8,6,4,'w');B(7,9,2,2,'p')}),
brousek:ico((L)=>{for(let i=0;i<5;i++)L(1+i,11+i*.6,10+i,2+i*.6,i<2?'b':'B')}),
boty:ico((L,B)=>{B(4,1,5,10,'n');B(4,11,10,4,'n');B(4,14,11,2,'N');B(4,1,5,2,'r')}),
chleba:ico((L,B,D)=>{D(8,8,7,'n');D(8,7,5.5,'S');L(5,4,8,10,'W');L(9,3,12,9,'W')}),
podkova:ico((L,B)=>{B(2,3,3,9,'b');B(11,3,3,9,'b');B(3,1,3,3,'b');B(10,1,3,3,'b');B(5,0,6,3,'b');B(2,12,4,2,'W');B(10,12,4,2,'W')}),
toporo:ico((L)=>{for(let i=0;i<3;i++)L(1+i,14,12+i,1,i?'n':'S')}),
ctyrlistek:ico((L,B,D)=>{L(8,8,11,15,'G');D(5,4,3,'g');D(11,4,3,'g');D(5,10,3,'g');D(11,10,3,'g')}),
cesnek:ico((L,B,D)=>{D(8,10,5.4,'w');B(7,0,3,6,'W');L(8,5,8,14,'W');L(5,7,5,13,'W');L(11,7,11,13,'W')}),
gros:ico((L,B,D)=>{D(7.5,7.5,6,'y');D(7.5,7.5,3.6,'Y');B(7,5,2,6,'y')}),
kolac:ico((L,B,D)=>{D(7.5,8,6.5,'S');D(7.5,8,4.4,'p');D(6,7,1.2,'w')}),
medovina:ico((L,B)=>{B(3,4,8,11,'o');B(3,2,8,3,'w');B(11,6,3,2,'n');B(13,6,2,6,'n');B(11,11,3,2,'n')}),
truhla:ico((L,B)=>{B(1,4,14,11,'n');B(1,3,14,4,'R');B(1,8,14,1,'y');B(6,6,4,5,'y');B(7,8,2,2,'k')}),
srdce:ico((L,B,D)=>{D(5,5.5,3.4,'r');D(10,5.5,3.4,'r');for(let i=0;i<7;i++)L(2+i,8+i,13-i,8+i,'r');B(4,4,2,2,'w')}),
stit:ico((L,B)=>{B(2,2,12,7,'b');for(let i=0;i<5;i++)L(3+i,9+i,12-i,9+i,'b');B(7,2,2,12,'W');B(2,5,12,2,'W')}),
terc:ico((L,B,D)=>{D(7.5,7.5,6.6,'r');D(7.5,7.5,4.4,'w');D(7.5,7.5,2.2,'r')}),
lebka:ico((L,B,D)=>{D(7.5,6.5,5.6,'w');B(5,11,6,3,'w');B(4,6,3,3,'k');B(9,6,3,3,'k');B(7,10,2,1,'k');B(6,13,1,1,'k');B(9,13,1,1,'k')}),
hodiny:ico((L,B)=>{B(3,1,10,2,'n');B(3,13,10,2,'n');for(let i=0;i<5;i++){L(4+i,3+i,11-i,3+i,'t');L(4+i,12-i,11-i,12-i,'y')}}),
trojce:ico((L)=>{for(const x of[3,8,13]){L(x,15,x,6,'n');L(x-1,5,x-1,2,'W');L(x+1,5,x+1,2,'W')}}),
pest:ico((L,B)=>{B(3,4,10,7,'s');for(const x of[5,8,11])B(x,4,1,4,'S');B(2,7,4,3,'s');B(5,11,7,4,'r')}),
kniha:ico((L,B)=>{B(2,2,12,12,'p');B(4,3,9,9,'w');B(5,5,6,1,'W');B(5,7,6,1,'W');B(5,9,4,1,'W');B(2,2,2,12,'P')}),
kostka:ico((L,B)=>{B(2,2,12,12,'w');for(const[x,y]of[[4,4],[10,4],[7,7],[4,10],[10,10]])B(x,y,2,2,'k')}),
svice:ico((L,B)=>{B(5,6,6,9,'w');B(7,4,1,2,'k');B(6,1,3,3,'o');B(7,1,1,2,'y');B(3,14,10,1,'Y')}),
srp:ico((L)=>{L(3,2,9,1,'w');L(9,1,13,6,'w');L(13,6,10,12,'W');L(4,3,9,2,'W');L(10,12,8,15,'N');L(12,6,9,12,'W')})};
const URL_={};for(const k in IC)URL_[k]=IC[k].toDataURL();
const img=k=>`<img src="${URL_[k]}" alt="">`;
const gem=['T','p','r'].map((c,i)=>ico((L,B,D)=>{D(7.5,7.5,1.7+i*.8,c);B(6,6,1,1,'w')}));
/* blood */
const SPL=[];for(let n=0;n<18;n++){const s=n<8?16:n<14?30:52,c=cv(s,s),x=c.getContext('2d'),m=s/2;for(let i=0;i<s*1.6;i++){const a=R()*TAU,d=R()**1.7*m*.92,z=Math.max(1,(1-d/m)*s*.22*R()+1|0);x.fillStyle=pick(['#a50f1b','#8a0c17','#c0121e','#6f0912']);x.fillRect(m+Math.cos(a)*d-z/2|0,m+Math.sin(a)*d*.7-z/2|0,z,z)}SPL.push(c)}
const DG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
const digits=col=>{const c=cv(50,7),x=c.getContext('2d');for(const[q,o]of[['#1a0c10',[[0,1],[2,1],[1,0],[1,2]]],[col,[[1,1]]]]){x.fillStyle=q;DG.forEach((s,d)=>[...s].forEach((b,i)=>{if(b=='1')for(const[a,e]of o)x.fillRect(d*5+i%3+a,(i/3|0)+e,1,1)}))}return c};
const DW=digits('#fff'),DY=digits('#ffd83a'),DR=digits('#ff5a4a');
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
// permanent stats: name, effect of one level, max level, base price (see upCost), icon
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
const upCost=(k,l)=>Math.round(UP[k][3]*(l+1)**1.5/5)*5,upLvl=()=>Object.values(S.up).reduce((a,b)=>a+b,0),upMax=Object.values(UP).reduce((a,u)=>a+u[2],0);
// hp, speed, damage, xp tier value, radius, blood colour flag
const EN={imp:[9,40,5,1,6],umr:[15,33,6,1,6],bub:[26,28,8,2,7],blu:[12,58,5,1,6],vlk:[30,66,8,2,8],vod:[46,30,8,3,8],hej:[85,31,12,4,9],cert:[130,43,14,6,9],snop:[1,0,0,0,7],pol:[1,38,22,60,16]};
const WAVES=[[0,{imp:1}],[.7,{imp:5,umr:3}],[1.7,{umr:5,imp:4,bub:3}],[2.8,{umr:4,vlk:3,bub:3}],[3.8,{blu:5,bub:4,imp:6}],[5,{vlk:5,vod:2,umr:8}],[6.2,{hej:3,imp:12,blu:3}],[7.5,{vod:3,vlk:5,umr:8,hej:2}],[8.8,{cert:3,imp:12,blu:4}],[10,{cert:4,hej:4,vlk:6,umr:8}],[11,{cert:5,vod:3,imp:14,hej:4,blu:4}]];
const SPD=[.5,1,1.5,2,3,5],GB=[1,1,1.1,1.2,1.4,1.8];
/* ---------- view ---------- */
const C=$('c'),X=C.getContext('2d',{alpha:false});let VW=400,VH=240,SC=3,DPR=1;
function size(){DPR=devicePixelRatio||1;const w=innerWidth*DPR,h=innerHeight*DPR;SC=Math.max(1,Math.round(Math.sqrt(w*h)/390));VW=C.width=Math.ceil(w/SC);VH=C.height=Math.ceil(h/SC);C.style.width=VW*SC/DPR+'px';C.style.height=VH*SC/DPR+'px';X.imageSmoothingEnabled=false}
addEventListener('resize',size);size();
/* ---------- ground chunks keep the blood ---------- */
const CK=256,chunks=new Map();
const tile=(()=>{const c=cv(128,128),x=c.getContext('2d');x.fillStyle='#dcae3d';x.fillRect(0,0,128,128);
 for(let i=0;i<620;i++){x.fillStyle=pick(['#e8c257','#e8c257','#c99730','#d2a236','#f0d070']);const X0=R()*128|0,Y=R()*128|0;x.fillRect(X0,Y,1,2+R()*3|0)}
 for(let y=6;y<128;y+=16)for(let q=0;q<128;q+=3){if(R()<.6){x.fillStyle='#bb8627';x.fillRect(q,y+(R()*3|0),1,2);x.fillStyle='#f3d880';x.fillRect(q,y-1+(R()*2|0),1,1)}}return c})();
function chunk(i,j){const k=i+','+j;let c=chunks.get(k);if(c){return c}
 c=cv(CK,CK);const x=c.getContext('2d');for(let a=0;a<2;a++)for(let b=0;b<2;b++)x.drawImage(tile,a*128,b*128);
 let s=(i*73856093^j*19349663)>>>0;const q=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
 for(let n=0;n<5;n++){x.fillStyle=q()<.5?'rgba(255,236,150,.16)':'rgba(140,80,10,.12)';const w=30+q()*80|0,X0=q()*(CK-w),Y=q()*200|0;for(let l=0;l<w*.5;l++){const e=Math.sqrt(1-((l/(w*.25)-1)**2))*w/2|0;x.fillRect(X0+w/2-e|0,Y+l,e*2,1)}}
 for(let n=0;n<9;n++){const a=q()*246|0,b=q()*246|0,t=q();if(t<.55){x.fillStyle='#5a7a2c';x.fillRect(a+1,b+2,1,4);x.fillStyle='#3d56b8';x.fillRect(a,b,3,2);x.fillStyle='#7f96ee';x.fillRect(a+1,b,1,1)}
  else if(t<.8){x.fillStyle='rgba(90,40,10,.35)';x.fillRect(a,b+4,8,2);x.fillStyle='#9c8f86';x.fillRect(a,b,7,5);x.fillStyle='#c9bdb1';x.fillRect(a+1,b,5,2)}
  else for(let l=0;l<9;l++){x.fillStyle=l%2?'#c08a28':'#f0cf68';x.fillRect(a+l,b-(q()*6|0),1,9)}}
 chunks.set(k,c);if(chunks.size>70)for(const K of chunks.keys()){const[a,b]=K.split(',');if(Math.abs(a-i)>3||Math.abs(b-j)>3){chunks.delete(K);break}}return c}
function stamp(im,x,y,al=1){const w=im.width,h=im.height,l=x-w/2|0,t=y-h/2|0;for(let i=Math.floor(l/CK);i<=Math.floor((l+w)/CK);i++)for(let j=Math.floor(t/CK);j<=Math.floor((t+h)/CK);j++){const c=chunks.get(i+','+j);if(c){const g=c.getContext('2d');g.globalAlpha=al;g.drawImage(im,l-i*CK,t-j*CK)}}}
let dq=0;function dry(){const a=Math.floor(G.x/CK),b=Math.floor(G.y/CK);dq=(dq+1)%25;const c=chunks.get((a-2+dq%5)+','+(b-2+(dq/5|0)));if(!c)return;const x=c.getContext('2d');x.globalAlpha=.16;for(let i=0;i<4;i++)x.drawImage(tile,(i&1)*128,(i>>1)*128)}
const tmp=cv(24,24),tx=tmp.getContext('2d');
/* ---------- state ---------- */
let G=null,demo=true,paused=false,tick=0,shake=0,slow=0,lastSnd=0,capF=1;
const GW=64,CS=24,head=new Int32Array(GW*GW),nxt=new Int32Array(6000);
function newRun(ch,isDemo){const u=S.up,c=CH[ch];demo=isDemo;chunks.clear();head.fill(-1);
 G={t:0,ch,x:0,y:0,face:1,fx:1,fy:0,mv:0,lvl:1,xp:0,kills:0,gold:0,cents:0,W:{},P:{},ev:{},cd:{},dmgBy:{},E:[],big:[],pr:[],eb:[],gm:[],pk:[],pt:[],gb:[],nm:[],pool:[],fx_:[],hurt:0,fl:0,inv:0,amok:0,amN:90,amT:0,sp:0,next:75,bossI:0,boss:null,won:false,over:false,rer:1+(u.hod||0),life:u.ziv||0,orb:0,q:0,hits:0,aim:null,na:null,kt:{},by:'',s:{crit:0,max:0,taken:0,way:0,amok:0,boss:0,big:0,prop:0,gems:0,wind:0}};
 // the bare hero is weak on purpose: stats bought in the smithy make the difference
 const U=k=>u[k]||0;G.b={hp:55+(ch=='znec'?20:0)+12*U('zdr'),dmg:.72+(ch=='drev'?.1:0)+.08*U('sila'),sp:68*(1+(ch=='kov'?.12:0)+.04*U('ryc')),mag:26*(1+.2*U('mag')),gold:1+.12*U('gro'),cd:1.15*.95**U('utok'),ar:.88+.07*U('obl'),cr:.02+.03*U('krt'),kd:2+.3*U('kdm'),dur:1+.12*U('trv'),n:U('poc'),reg:.2*U('reg'),arm:U('arm'),luck:1+.1*U('ste'),xp:1+.07*U('xp')};
 G.hp=G.b.hp;G.W[c[2]]=1;calc();for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)chunk(i,j);
 if(isDemo){G.t=330;G.W={kosa:5,cepy:4,perun:3,sekery:4};G.P={slivovice:3,toporo:2};calc();for(let i=0;i<330;i++)spawn();G.E.forEach(e=>{e.x*=rr(.35,1);e.y*=rr(.35,1)})}
 hud(1)}
function calc(){const p=G.P,b=G.b,l=k=>p[k]||0;G.m={dmg:b.dmg+.12*l('slivovice'),cd:b.cd*.93**l('brousek'),sp:b.sp*(1+.08*l('boty')),hp:b.hp+20*l('chleba'),mag:b.mag*(1+.35*l('podkova')),ar:b.ar+.09*l('toporo'),cr:b.cr+.07*l('ctyrlistek'),kd:b.kd,dur:b.dur,n:b.n,luck:b.luck,xp:b.xp,reg:b.reg+.5*l('cesnek'),arm:b.arm+l('cesnek')}}
const need=l=>5+l*9+l*l*1.5|0;
/* ---------- spawning ---------- */
const hpM=()=>{const m=G.t/60;return 1+m*.26+(m>3?(m-3)**1.6:0)};
function mk(type,x,y,sc=1,hp=1){const d=EN[type],e={ty:type,s:SP[type],x,y,vx:0,vy:0,hp:d[0]*hpM()*hp,sp:d[1]*rr(.85,1.15),dmg:d[2]*(.55+G.t/280),xp:d[3],r:d[4]*sc,sc,fl:0,oc:0,ph:R()*9,dead:0,slow:0,cd:rr(2,5),prop:type=='snop'};e.mh=e.hp;if(e.r>12||e.prop)G.big.push(e);G.E.push(e);return e}
const ring=()=>{const a=R()*TAU,d=Math.hypot(VW,VH)/2+18+R()*40;return[G.x+Math.cos(a)*d,G.y+Math.sin(a)*d]};
function wtype(){const m=G.t/60;let w=WAVES[0][1];for(const[a,b]of WAVES)if(m>=a)w=b;let s=0;for(const k in w)s+=w[k];s*=R();for(const k in w)if((s-=w[k])<0)return k;return'imp'}
const spawn=()=>{const[x,y]=ring();return mk(wtype(),x,y)};
const target=()=>Math.min(2500,45+(G.t/60)*170+(G.t/60)**2*4)*capF;
function director(dt){const n=G.E.length,T=target();
 G.sp-=dt;if(G.sp<=0){G.sp=.25;let k=Math.min(9+G.t/7|0,T-n|0);for(;k>0;k--)spawn();
  if(R()<.012+G.t/50000&&n<T+80){const a=R()*TAU,d=Math.hypot(VW,VH)/2+30,ty=wtype();for(let i=0;i<26+G.t/20;i++)mk(ty,G.x+Math.cos(a)*d+rr(-50,50),G.y+Math.sin(a)*d+rr(-50,50))}
  if(G.big.filter(e=>e.prop).length<7&&R()<.12){const[x,y]=ring();mk('snop',x,y)}}
 if(G.t>=G.next&&!demo){G.next+=75;const[x,y]=ring(),e=mk(pick(['bub','vlk','hej','cert'].slice(0,2+(G.t/240|0))),x,y,2,11+G.t/10);e.sp*=.9;e.xp=20;e.chest=1}
 const B=[[180,'vlk','Vlčí král',38],[360,'vod','Starý hastrman',75],[540,'cert','Luciper',110],[720,'pol','Polednice',1]][G.bossI];
 if(B&&G.t>=B[0]&&!demo){G.bossI++;boss(B)}
 else if(G.bossI>3&&!G.boss&&G.t>G.nb&&!demo)boss([0,'pol','Polednice',1])}
function boss(B){const[x,y]=ring(),e=mk(B[1],x,y,B[1]=='pol'?1.6:3,B[3]);if(B[1]=='pol'){e.hp=e.mh=95000*(G.t/720)**3;}e.r=B[1]=='pol'?20:22;e.boss=B[2];e.chest=1;e.xp=60;e.cd=2;e.sp=cl(e.sp,44,52);G.boss=e;if(!G.big.includes(e))G.big.push(e);msg(t_(B[2]));sfx('boss');hud(1)}
/* ---------- damage ---------- */
function num(x,y,v,c){if(!S.o.num||G.nm.length>70)return;G.nm.push({x:x+rr(-4,4),y,v:Math.round(v),c,t:.55})}
const am=()=>G.amT>0;
function hit(e,d,src,kx=0,ky=0){if(e.dead)return;d*=G.m.dmg*(am()?2:1);let c=R()<G.m.cr;if(c)d*=G.m.kd;d*=rr(.88,1.12);e.hp-=d;if(c)G.s.crit++;if(d>G.s.max)G.s.max=d;G.dmgBy[src]=(G.dmgBy[src]||0)+Math.min(d,e.hp+d);if(e.sc==1)e.fl=.09;else if(e.fl<-.22)e.fl=.05;const k=e.boss?0:e.sc>1?.25:1;e.vx+=kx*k;e.vy+=ky*k;num(e.x,e.y-e.s.h*e.sc*.6,d,c?1:0);
 if(e.hp<=0)die(e,kx,ky);else if(!e.prop&&R()<.35&&G.pt.length<420)blood(e.x,e.y-6,2,kx,ky)}
function blood(x,y,n,kx,ky){const g=S.o.gore;if(!g)n=n/3|0;for(;n>0;n--){if(G.pt.length>520)return;const a=R()*TAU,s=rr(10,75);G.pt.push({x,y,z:rr(3,10),vx:Math.cos(a)*s+kx*.5,vy:Math.sin(a)*s*.7+ky*.5,vz:rr(30,110),c:R()<.6?'#c0121e':'#e8202c',s:R()<.3?2:1})}}
function die(e,kx,ky){e.dead=1;if(e.prop){G.s.prop++;const r=R(),t=r<.55-.1*G.m.luck?'gros':r<.75?'kolac':r<.88?'podkova':'medovina';G.pk.push({t,x:e.x,y:e.y});sfx('hit');return}
 G.kills++;G.kt[mon(e)]=(G.kt[mon(e)]||0)+1;if(e.boss)G.s.boss++;else if(e.chest)G.s.big++;const big=e.sc>1,g=S.o.gore;
 if(!am()&&++G.amok>=G.amN){G.amok=0;G.amN=G.amN*1.22+25;amokGo()}
 blood(e.x,e.y-6,big?60:7,kx,ky);stamp(SPL[big?14+R()*4|0:g?(R()*14|0):(R()*8|0)],e.x+kx*.05,e.y+ky*.05,g?.62:.4);if(big)for(let i=0;i<8;i++)stamp(SPL[8+R()*10|0],e.x+rr(-30,30),e.y+rr(-24,24));
 if(g){const s=e.s,n=big?12:3;for(let i=0;i<n&&G.gb.length<220;i++){const w=s.w/2|0,h=s.h/3|0,a=R()*TAU,v=rr(20,90)*(big?1.6:1);G.gb.push({s,sx:(R()*2|0)*w,sy:(R()*3|0)*h,w,h,x:e.x,y:e.y,z:6,vx:Math.cos(a)*v+kx*.7,vy:Math.sin(a)*v*.7+ky*.7,vz:rr(60,150),r:0,vr:rr(-14,14)})}}
 if(e.xp){const v=e.xp;if(G.gm.length>240){let q=G.gm[0],m=1e9;for(const o of G.gm){const d=(o.x-e.x)**2+(o.y-e.y)**2;if(d<m){m=d;q=o}}q.v+=v}else G.gm.push({x:e.x,y:e.y,v,f:0})}
 if(R()<.045*G.m.luck/(1+G.kills/400))G.pk.push({t:'gros',x:e.x,y:e.y});
 if(e.chest)G.pk.push({t:'truhla',x:e.x,y:e.y});
 if(big){shake=8;sfx('big')}else sfx('kill');
 if(e.boss){G.boss=null;slow=.9;rumble(600,1,.8);G.nb=G.t+180;if(e.ty=='pol'){G.gold+=150;if(!G.won){G.won=true;G.winT=1.6}}}}
function amokGo(){G.s.amok++;G.amT=7;G.ghost=[];slow=Math.max(slow,.45);fxShock=0;msg(t_('Amok!'));rumble(350,.8,.6);sfx('amok');shake=6}
function hurt(d,by){if(G.hurt>0||G.inv>0||demo||G.over)return;d=Math.max(1,d-G.m.arm);if(am())d*=.5;G.s.taken+=Math.min(d,G.hp);G.hp-=d;G.hurt=.24;G.fl=.12;rumble(90,.25,.5);shake=Math.max(shake,3);sfx('hurt');blood(G.x,G.y-8,3,0,0);if(d>0)num(G.x,G.y-24,d,2);
 if(G.hp>0&&G.hp<G.m.hp*.25&&!am()&&G.t>=(G.rageAt||0)){G.rageAt=G.t+60;amokGo()}
 if(G.hp<=0){if(G.life){G.life--;G.s.wind++;G.hp=G.m.hp*.6;G.inv=3;msg(t_('Druhý dech'));nova(170,120,320,'zvon')}else{G.hp=0;G.by=by;G.over=true;G.endT=1.3;slow=1;stamp(SPL[16],G.x,G.y);blood(G.x,G.y,80,0,0);sfx('big')}}}
/* ---------- queries ---------- */
function grid(){head.fill(-1);const E=G.E,ox=G.x-GW*CS/2,oy=G.y-GW*CS/2;for(let i=0;i<E.length;i++){const e=E[i];if(e.r>12||e.prop)continue;const a=(e.x-ox)/CS|0,b=(e.y-oy)/CS|0;if(a<0||b<0||a>=GW||b>=GW)continue;const k=b*GW+a;nxt[i]=head[k];head[k]=i}G.ox=ox;G.oy=oy}
function near(x,y,r,f){for(const e of G.big)if(!e.dead&&(e.x-x)**2+(e.y-6*e.sc-y)**2<(r+e.r)**2)f(e);
 const q=r+9,a0=cl((x-q-G.ox)/CS|0,0,GW-1),a1=cl((x+q-G.ox)/CS|0,0,GW-1),b0=cl((y-q-G.oy)/CS|0,0,GW-1),b1=cl((y+q+6-G.oy)/CS|0,0,GW-1);
 for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++)for(let i=head[b*GW+a];i>=0;i=nxt[i]){const e=G.E[i];if(e&&!e.dead&&(e.x-x)**2+(e.y-6-y)**2<(r+e.r)**2)f(e)}}
function nearest(){let b=null,m=1e9;for(const e of G.E){if(e.dead||e.prop)continue;const d=(e.x-G.x)**2+(e.y-G.y)**2;if(d<m){m=d;b=e}}return b}
function nova(r,d,kb,src){G.fx_.push({k:'nova',x:G.x,y:G.y-6,r,t:.35,T:.35});near(G.x,G.y-6,r,e=>{const a=Math.atan2(e.y-G.y,e.x-G.x);hit(e,d,src,Math.cos(a)*kb,Math.sin(a)*kb);if(G.ev.zvon)e.slow=2})}
/* ---------- weapons ---------- */
const wst=k=>{const s=WP[k].s(G.W[k]);if(s.n)s.n+=G.m.n;if(s.t)s.t*=G.m.dur;return s};
const aimA=()=>G.aim?Math.atan2(G.aim[1],G.aim[0]):G.na&&!G.na.dead?Math.atan2(G.na.y-G.y,G.na.x-G.x):Math.atan2(G.fy,G.fx);
const shot=(k,a,sp,o)=>{if(G.pr.length<320)G.pr.push({k,x:G.x,y:G.y-8,a,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,rot:a,hs:new Set(),t:0,sc:1,...o})};
function slash(a,r,arc,d,heal){G.fx_.push({k:'slash',a,r,arc,t:.2,T:.2});let h=0;near(G.x,G.y-6,r,e=>{const b=Math.atan2(e.y-G.y,e.x-G.x);let q=Math.abs(b-a)%TAU;if(q>PI)q=TAU-q;if(q<arc||(e.x-G.x)**2+(e.y-G.y)**2<300){h++;hit(e,d,'kosa',Math.cos(b)*110,Math.sin(b)*110)}});if(heal)G.hp=Math.min(G.m.hp,G.hp+Math.min(h,12)*.25);if(h)shake=Math.max(shake,1.2)}
const FIRE={
kosa(s,ev,l){const a=aimA(),r=s.r*G.m.ar;if(ev)slash(a,r*1.35,PI,s.dmg*2.1,1);else{slash(a,r,1.15,s.dmg);if(l>3||G.m.n)slash(a+PI,r*.85,1,s.dmg*.7)}sfx('swing')},
sekery(s,ev){const a=aimA(),n=ev?8+G.m.n:s.n;for(let i=0;i<n;i++)shot('sekery',ev?a+i*TAU/n:a+(i-(n-1)/2)*.42,230,{d:s.dmg*(ev?2:1),r:8*G.m.ar*(ev?1.7:1),life:1.5,p:999,back:1,sc:G.m.ar*(ev?1.7:1),spin:16})},
vidle(s,ev){const a=aimA(),n=ev?9+G.m.n:s.n;for(let i=0;i<n;i++)shot('vidle',a+(i-(n-1)/2)*(ev?.13:.16),330,{d:s.dmg*(ev?1.5:1),r:6*G.m.ar,life:1.2*G.m.dur,p:ev?999:s.p,sc:G.m.ar*.9})},
mlyn(s,ev){const a=aimA(),n=ev?3+G.m.n:s.n;for(let i=0;i<n;i++)shot('mlyn',a+i*TAU/Math.max(n,2)*(ev?1:.5),120,{d:s.dmg*(ev?1.7:1),r:s.r*G.m.ar*(ev?1.9:1),life:3.4*G.m.dur,p:999,re:.45,sc:s.r*G.m.ar*(ev?1.9:1)/8,spin:7,kb:140,bnc:1})},
smola(s,ev){if(ev){G.pool.push({x:G.x,y:G.y,r:s.r*G.m.ar*1.1,d:s.dmg*1.9,t:4*G.m.dur,q:0});return}for(let i=0;i<s.n;i++){const e=near1();G.pool.push({x:e?e.x:G.x+rr(-90,90),y:e?e.y:G.y+rr(-60,60),r:s.r*G.m.ar,d:s.dmg,t:s.t,q:0})}},
perun(s,ev){const n=ev?s.n*2:s.n;for(let i=0;i<n;i++){const e=near1();if(!e)break;G.fx_.push({k:'bolt',x:e.x,y:e.y,t:.18,T:.18,s:R()*99|0});stamp(SPL[R()*8|0],e.x,e.y,.5);near(e.x,e.y-6,s.r*G.m.ar*(ev?1.4:1),q=>hit(q,s.dmg*(ev?1.4:1),'perun',0,0))}sfx('bolt')},
zvon(s,ev){nova(s.r*G.m.ar*(ev?1.5:1),s.dmg*(ev?2:1),230,'zvon');sfx('bell')}};
function near1(){const E=G.E;for(let i=0;i<14&&E.length;i++){const e=pick(E);if(!e.dead&&!e.prop&&Math.abs(e.x-G.x)<VW*.48&&Math.abs(e.y-G.y)<VH*.47)return e}return null}
function weapons(dt){const cdm=G.m.cd/(am()?1.6:1);for(const k in G.W){const l=G.W[k],s=wst(k),ev=G.ev[k];
 if(k=='cepy'){const n=s.n+(ev?2:0),sp=ev?4.6:3.1;G.orb+=dt*sp*(am()?1.5:1);const rs=ev?[s.r,s.r*1.75]:[s.r];rs.forEach((r,q)=>{for(let i=0;i<n;i++){const a=(q?-1:1)*G.orb+i*TAU/n,x=G.x+Math.cos(a)*r*G.m.ar,y=G.y-6+Math.sin(a)*r*G.m.ar;if((tick+i)%2==0)near(x,y,8*G.m.ar,e=>{if(e.oc>G.t)return;e.oc=G.t+.32*G.m.cd;hit(e,s.dmg*(ev?1.7:1),k,(e.x-G.x)*2.2,(e.y-G.y)*2.2)})}});continue}
 G.cd[k]=(G.cd[k]??.3)-dt;if(G.cd[k]<=0){G.cd[k]=(k=='smola'&&ev?.28:ev?s.cd*.8:s.cd)*cdm;FIRE[k](s,ev,l)}}}
/* ---------- simulation step ---------- */
const DT=1/60;
function step(){const dt=DT;tick++;const g=G;if(g.over){g.endT-=dt;fly(dt);if(g.endT<=0&&!g.shown){g.shown=1;finish(false)}return}
 g.t+=dt;g.hurt-=dt;g.fl-=dt;g.inv-=dt;if(g.amT>0)g.amT-=dt;
 g.hp=Math.min(g.m.hp,g.hp+g.m.reg*dt);
 if(am()&&!demo){if(tick%4==0){(g.ghost||=[]).push([g.x,g.y,g.mv?(g.t*9|0)&1:0]);if(g.ghost.length>7)g.ghost.shift()}if(tick%32==0){sfx('heart');fxBeat=1}
  if(tick%12==0){if(g.kills-(g.k0||0)>45&&g.t>(g.slowAt||0)){slow=Math.max(slow,.12);g.slowAt=g.t+1.4;shake=Math.max(shake,5)}g.k0=g.kills}}
 let[mx,my]=demo||g.bot?bot():move();const L=Math.hypot(mx,my);if(L>1){mx/=L;my/=L}g.mv=L>.1;const v=g.m.sp*(am()?1.3:1);g.x+=mx*v*dt;g.y+=my*v*dt;g.s.way+=Math.min(L,1)*v*dt;if(L>.1){g.fx=mx;g.fy=my;if(Math.abs(mx)>.1)g.face=mx<0?-1:1}
 director(dt);grid();if(tick%20==0)dry();if(tick%6==0||!g.na||g.na.dead)g.na=nearest();weapons(dt);
 const E=g.E,far=Math.hypot(VW,VH)/2+130;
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
  else{p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.bnc){if(Math.abs(p.x-g.x)>VW/2-8&&(p.x-g.x)*p.vx>0)p.vx*=-1;if(Math.abs(p.y-g.y)>VH/2-8&&(p.y-g.y)*p.vy>0)p.vy*=-1}}
  if(p.re&&p.t>(p.nr||p.re)){p.nr=p.t+p.re;p.hs.clear()}
  near(p.x,p.y,p.r,e=>{if(p.p<0||p.hs.has(e))return;p.hs.add(e);const k=(p.kb||60)/Math.max(1,Math.hypot(p.vx,p.vy));hit(e,p.d,p.k,p.vx*k,p.vy*k);if(--p.p<0)p.life=0})}
 g.pr=g.pr.filter(p=>p.t<p.life);
 for(const p of g.pool){p.t-=dt;p.q-=dt;if(p.q<=0){p.q=.33;near(p.x,p.y-4,p.r,e=>hit(e,p.d,'smola'))}}g.pool=g.pool.filter(p=>p.t>0);
 for(const b of g.eb){b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if((b.x-g.x)**2+(b.y-g.y+7)**2<72){hurt(b.d,b.o);b.t=0}}g.eb=g.eb.filter(b=>b.t>0);
 /* pickups */
 const mg=g.m.mag;for(const m of g.gm){const dx=g.x-m.x,dy=g.y-6-m.y,d=Math.hypot(dx,dy)||1;if(d<mg)m.f=Math.max(m.f,60);if(m.f){m.f+=520*dt;m.x+=dx/d*m.f*dt;m.y+=dy/d*m.f*dt;if(d<9||d<m.f*dt){m.d=1;g.s.gems++;g.xp+=m.v*g.m.xp;sfx('gem')}}}g.gm=g.gm.filter(m=>!m.d);
 for(const k of g.pk)if((k.x-g.x)**2+(k.y-g.y)**2<(k.t=='gros'?mg*mg*.6:260)){k.d=1;take(k)}g.pk=g.pk.filter(k=>!k.d);if(g.pk.length>60)g.pk.splice(g.pk.findIndex(k=>k.t!='truhla'),1);
 g.E=E.filter(e=>!e.dead);if(g.big.some(e=>e.dead))g.big=g.big.filter(e=>!e.dead);
 fly(dt);
 if(!demo){while(g.xp>=need(g.lvl)){g.xp-=need(g.lvl);g.lvl++;g.q++}if(g.q)levelUp()}else g.xp=0;
 if(g.winT>0&&(g.winT-=dt)<=0)finish(true)}
function fly(dt){const g=G;for(const p of g.pt){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vz-=340*dt;p.z+=p.vz*dt;if(p.z<=0){p.d=1;const c=chunks.get(Math.floor(p.x/CK)+','+Math.floor(p.y/CK));if(c){const x=c.getContext('2d');x.globalAlpha=.9;x.fillStyle='#8a0c17';x.fillRect((p.x%CK+CK)%CK|0,(p.y%CK+CK)%CK|0,p.s+1,p.s)}}}g.pt=g.pt.filter(p=>!p.d);
 for(const b of g.gb){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vz-=340*dt;b.z+=b.vz*dt;b.r+=b.vr*dt;if(b.z<=0){b.d=1;tx.clearRect(0,0,24,24);tx.save();tx.translate(12,12);tx.rotate(b.r);tx.drawImage(b.s.c[0],b.sx,b.sy,b.w,b.h,-b.w/2|0,-b.h/2|0,b.w,b.h);tx.restore();stamp(SPL[R()*8|0],b.x,b.y,.8);stamp(tmp,b.x,b.y,.95)}}g.gb=g.gb.filter(b=>!b.d);
 for(const n of g.nm){n.t-=dt;n.y-=26*dt}g.nm=g.nm.filter(n=>n.t>0);for(const f of g.fx_)f.t-=dt;g.fx_=g.fx_.filter(f=>f.t>0)}
// coins are whole numbers; the fraction from bonuses waits in G.cents for the next pickup
function coins(v){v+=G.cents;const n=Math.floor(v+1e-9);G.cents=Math.max(0,v-n);G.gold+=n}
function take(k){sfx('pick');G.s[k.t]=(G.s[k.t]||0)+1;if(k.t=='gros')coins((5+G.t/80)*G.b.gold*GB[S.o.sp]);if(k.t=='kolac')G.hp=Math.min(G.m.hp,G.hp+G.m.hp*.35);if(k.t=='podkova')for(const m of G.gm)m.f=Math.max(1,m.f);if(k.t=='medovina')amokGo();if(k.t=='truhla'&&!demo)chest()}
/* ---------- input ---------- */
const K={},ptr=new Map();let padMove=[0,0],mouse=null,pad0=[],dev='mouse'; // dev: the input used last drives the hero
const editable=()=>document.querySelector('.ov:not([hidden])');
addEventListener('keydown',e=>{if(e.target.tagName=='TEXTAREA')return;const o=editable();if(o){if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.code)){e.preventDefault();nav(e.code=='ArrowRight'?1:e.code=='ArrowLeft'?-1:0,e.code=='ArrowDown'?1:e.code=='ArrowUp'?-1:0)}if(o.id=='lvl'&&/^Digit[1-4]$/.test(e.code))$('cards').children[e.code[5]-1]?.click();if(o.id=='pause'&&(e.code=='Escape'||e.code=='KeyP')&&!e.repeat)closePause();return}
 K[e.code]=1;if(/^(Arrow|Key[WASD])/.test(e.code)&&dev!='keys'){dev='keys';hints()}if(/^Arrow|Space/.test(e.code))e.preventDefault();if(/^Digit[1-6]$/.test(e.code))setSpd(e.code[5]-1);if((e.code=='Escape'||e.code=='KeyP')&&!e.repeat)openPause()});
addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',()=>{for(const k in K)K[k]=0;ptr.clear();if(!demo&&!editable()&&!G.over)openPause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!demo&&!editable()&&!G.over)openPause()});
C.addEventListener('pointerdown',e=>{audio();try{C.setPointerCapture(e.pointerId)}catch{}ptr.set(e.pointerId,{x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,m:e.pointerType=='mouse'})});
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){if(!mouse||Math.hypot(e.clientX-mouse[0],e.clientY-mouse[1])>(dev=='pad'?8:2)||dev=='mouse'){mouse=[e.clientX,e.clientY];if(dev!='mouse'){dev='mouse';hints()}}}});
C.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'){mouse=[e.clientX,e.clientY];dev='mouse'}else dev='touch'});
C.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(p){p.x=e.clientX;p.y=e.clientY}});
for(const t of['pointerup','pointercancel'])C.addEventListener(t,e=>ptr.delete(e.pointerId));
C.addEventListener('contextmenu',e=>e.preventDefault());
const stick=p=>{let x=p.x-p.x0,y=p.y-p.y0;const d=Math.hypot(x,y);if(d>56){p.x0=p.x-x/d*56;p.y0=p.y-y/d*56}return d<8?[0,0]:[x/Math.max(d,30),y/Math.max(d,30)]};
const mdir=()=>[mouse[0]*DPR/SC-VW/2,mouse[1]*DPR/SC-VH/2+2]; // world pixels from the hero's body to the cursor
function move(){let x=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+padMove[0],y=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0)+padMove[1];G.aim=padAim;const P=[...ptr.values()];
 if(P[0]){if(!P[0].m){const s=stick(P[0]);x+=s[0];y+=s[1]}}
 if(mouse&&dev=='mouse'&&(S.o.follow||P[0]?.m)){const[a,b]=mdir(),d=Math.hypot(a,b);if(d>7){const f=Math.min(1,(d-4)/14);x=a/d*f;y=b/d*f}}
 if(P[1]&&!P[1].m){const s=stick(P[1]);if(s[0]||s[1])G.aim=s}
 if(!G.aim&&S.o.mouse&&mouse&&dev!='touch'&&dev!='pad')G.aim=mdir();return[x,y]}
let padAim=null;
/* Controllers are read as the W3C "standard" layout. Browsers that leave a PlayStation pad unmapped
   (mapping "") report it in the raw order of the system, so it is reordered here. */
const isPS=g=>/054c|dualshock|dualsense|sony|playstation|wireless controller/i.test(g.id);
const LINUX=/Linux|X11/.test(navigator.userAgent)&&!/Android/.test(navigator.userAgent);
const RAW=[1,2,0,3,4,5,6,7,8,9,10,11],EVD=[0,1,3,2,4,5,6,7,8,9,11,12]; // standard index -> raw index
function norm(g){const p=g.buttons.map(q=>q.pressed||q.value>.5),a=g.axes;
 if(g.mapping=='standard'||!isPS(g))return{a:[a[0]||0,a[1]||0,a[2]||0,a[3]||0],b:p};
 const b=Array(18).fill(false),lin=LINUX&&a.length>=8;(lin?EVD:RAW).forEach((q,i)=>b[i]=!!p[q]);b[17]=!!p[13];
 if(lin){b[14]=a[6]<-.5;b[15]=a[6]>.5;b[12]=a[7]<-.5;b[13]=a[7]>.5;return{a:[a[0],a[1],a[3],a[4]],b}}
 const h=a[9];if(h!==undefined&&h>=-1.05&&h<=1.05&&a.length>9){const k=Math.round((h+1)*3.5);b[12]=k==7||k<2;b[15]=k>0&&k<4;b[13]=k>2&&k<6;b[14]=k>4&&k<8}else for(let i=12;i<16;i++)b[i]=!!p[i+2];
 return{a:[a[0]||0,a[1]||0,a[2]||0,a[5]||0],b}}
let navK='',navT=0,navLock=false,openT=0;
let pad=null,padNm='',padOk=false;
const padName=g=>/0ce6|0df2|dualsense/i.test(g.id)?'PS5 DualSense':/05c4|09cc|0ba0|dualshock/i.test(g.id)?'PS4 DualShock 4':isPS(g)?'PlayStation':/xbox|xinput|045e/i.test(g.id)?'Xbox':'Ovladač';
const glyph=()=>pad&&!isPS(pad)?{ok:'A',back:'B',re:'X',skip:'Y',l:'LB',r:'RB',st:'Start'}:{ok:'✕',back:'○',re:'□',skip:'△',l:'L1',r:'R1',st:'Options'};
function hints(){const y=glyph(),on=dev=='pad'&&pad;document.body.classList.toggle('pad',!!on);
 $('ph').textContent=on?`${y.ok} ${t_('vybrat')}   ${y.back} ${t_('zpět')}`:'';$('lh').textContent=on?`◀ ▶ ${t_('vybrat')}   ${y.ok} ${t_('vzít')}   ${y.re} ${t_('přehodit')}   ${y.skip} ${t_('přeskočit')}`:'';$('sh').textContent=on?`${y.l}  ${y.r}`:'';
 $('pl').textContent=pad?`${t_(padNm)}: ${t_('připojeno. Pohni páčkou, tečky se pohnou s ní.')}`:t_('Ovladač nevidím. Připoj ho přes USB nebo Bluetooth a stiskni na něm libovolné tlačítko.');$('pv').hidden=!pad}
function rumble(ms,strong,weak){if(!pad||dev!='pad'||!S.o.vib||demo)return;try{pad.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:strong,weakMagnitude:weak})?.catch?.(()=>{})}catch{}}
addEventListener('gamepadconnected',e=>{toast(t_(padName(e.gamepad))+' '+t_('připojen'))});
addEventListener('gamepaddisconnected',e=>{if(pad&&e.gamepad.index==pad.index){pad=null;hints();if(!demo&&!editable()&&!G.over){openPause();toast(t_('Ovladač se odpojil'))}}});
function pads(){let L=[];try{L=[...navigator.getGamepads()].filter(p=>p&&p.connected)}catch{}
 // with several devices, take the one being used
 const g=L.find(p=>{const n=norm(p);return n.b.some(Boolean)||Math.hypot(n.a[0],n.a[1])>.4||Math.hypot(n.a[2],n.a[3])>.4})||L.find(p=>pad&&p.index==pad.index)||L[0];
 if(!g){padMove=[0,0];padAim=null;pad0=[];if(pad){pad=null;hints()}return}
 const nw=!pad||pad.index!=g.index;pad=g;if(nw){padNm=padName(g);hints()}
 const{a,b}=norm(g),dn=i=>b[i]&&!pad0[i],dz=(x,y)=>{const d=Math.hypot(x,y);if(d<.18)return[0,0];const f=Math.min(1,(d-.18)/.72)/d;return[x*f,y*f]};
 padMove=dz(a[0],a[1]);if(b[14])padMove[0]-=1;if(b[15])padMove[0]+=1;if(b[12])padMove[1]-=1;if(b[13])padMove[1]+=1;
 const r=dz(a[2],a[3]);padAim=r[0]||r[1]?r:null;const o=editable();
 if((padMove[0]||padMove[1]||padAim||b.some(Boolean))&&dev!='pad'){dev='pad';hints()}
 if(o&&o.id=='pause'){$('p1').style.transform=`translate(${a[0]*18}px,${a[1]*18}px)`;$('p2').style.transform=`translate(${a[2]*18}px,${a[3]*18}px)`}
 // direction held in a menu: one step, then repeat; a stick still held from the fight must be released first
 if(o){const X=Math.abs(a[0])>Math.abs(a[1]),ux=b[15]||X&&a[0]>.55?1:b[14]||X&&a[0]<-.55?-1:0,uy=ux?0:b[13]||!X&&a[1]>.55?1:b[12]||!X&&a[1]<-.55?-1:0,k=ux+','+uy,n=performance.now();
  if(!ux&&!uy){navK='';navLock=false}else if(!navLock&&(k!=navK||n>navT)){navT=n+(k!=navK?380:150);navK=k;nav(ux,uy)}}
 if(o){if(performance.now()-openT<250);
  else if(dn(0)){audio();const f=document.activeElement;(o.contains(f)&&f.tagName=='BUTTON'?f:o.querySelector('button:not(:disabled)'))?.click()}
  else if(o.id=='lvl'&&dn(2)&&!$('rr').hidden&&!$('rr').disabled)$('rr').click();
  else if(o.id=='lvl'&&dn(3)&&!$('sk').hidden)$('sk').click();
  else if((dn(9)||dn(1))&&o.id=='pause')closePause();else if(dn(1))o.querySelector('[data-close]')?.click()}
 else{if(dn(9)||dn(17))openPause();if(dn(4))setSpd(S.o.sp-1);if(dn(5))setSpd(S.o.sp+1)}pad0=b}
// move the selection to the nearest button in the given direction
function nav(dx,dy){const o=editable();if(!o)return;const B=[...o.querySelectorAll('button:not(:disabled)')].filter(e=>e.offsetParent),f=document.activeElement;if(!B.includes(f)){B[0]?.focus();return}
 const c=e=>{const q=e.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2]},[x,y]=c(f);let best=null,m=1e9;
 for(const e of B){if(e==f)continue;const[u,v]=c(e),al=(u-x)*dx+(v-y)*dy,ac=Math.abs((u-x)*dy)+Math.abs((v-y)*dx);if(al<20||dx&&ac>al)continue;const k=al+ac*2.5;if(k<m){m=k;best=e}}
 if(best){best.focus();best.scrollIntoView({block:'nearest'});if(dev=='pad')rumble(25,0,.25)}else if(dy)o.scrollBy(0,dy*140)}
/* demo hero */
function bot(){let x=0,y=0;near(G.x,G.y,64,e=>{if(e.prop)return;const dx=G.x-e.x,dy=G.y-e.y,d=dx*dx+dy*dy+30;x+=dx/d;y+=dy/d});for(const b of G.eb){const dx=G.x-b.x,dy=G.y-b.y,d=dx*dx+dy*dy+20;if(d<2500){x+=dx/d*2;y+=dy/d*2}}const a=G.t*.5;x+=Math.cos(a)*.06;y+=Math.sin(a)*.06;let q=null,m=9e3;for(const g of G.gm){const d=(g.x-G.x)**2+(g.y-G.y)**2;if(d<m){m=d;q=g}}for(const g of G.pk){q=(g.x-G.x)**2+(g.y-G.y)**2<4e4?g:q}if(q){const d=Math.hypot(q.x-G.x,q.y-G.y)||1;x+=(q.x-G.x)/d*.12;y+=(q.y-G.y)/d*.12}const l=Math.hypot(x,y)||1;return[x/l,y/l]}
/* ---------- drawing ---------- */
function spr(im,x,y,rot,sc=1){X.save();X.translate(x|0,y|0);X.rotate(rot);X.scale(sc,sc);X.drawImage(im,-im.width/2,-im.height/2);X.restore()}
function digitsDraw(n,x,y){const s=''+n.v,im=n.c==1?DY:n.c?DR:DW,w=s.length*4;for(let i=0;i<s.length;i++)X.drawImage(im,+s[i]*5,0,5,7,(x-w/2+i*4)|0,y|0,5,7)}
function draw(real){const g=G,sh=calm?0:shake;let cx=g.x-VW/2+(demo&&innerWidth>800?-VW*.2:0)+rr(-sh,sh)*.6|0,cy=g.y-8-VH/2+rr(-sh,sh)*.6|0;shake=Math.max(0,shake-real*22);
 X.globalAlpha=1;for(let i=Math.floor(cx/CK);i<=Math.floor((cx+VW)/CK);i++)for(let j=Math.floor(cy/CK);j<=Math.floor((cy+VH)/CK);j++)X.drawImage(chunk(i,j),i*CK-cx,j*CK-cy);
 for(const p of g.pool){const x=p.x-cx|0,y=p.y-cy|0,r=p.r;X.globalAlpha=Math.min(1,p.t*2);for(let i=-r|0;i<r;i+=2){const L=Math.sqrt(r*r-i*i)|0;X.fillStyle='#2b1118';X.fillRect(x-L,y+i*.62|0,L*2,2)}for(let i=0;i<r*.6;i++){const a=i*2.4,d=Math.sqrt(i/(r*.6))*r*.85,h=2+((tick*.35+i*5)%6);X.fillStyle=i%3?'#f0762a':'#ffd83a';X.fillRect(x+Math.cos(a)*d|0,y+Math.sin(a)*d*.62-h|0,2,h)}}X.globalAlpha=1;
 for(const m of g.gm){const x=m.x-cx,y=m.y-cy;if(x>-8&&y>-8&&x<VW+8&&y<VH+8)X.drawImage(gem[m.v<4?0:m.v<15?1:2],x-9|0,y-9|0)}
 for(const k of g.pk){const y=Math.sin(tick*.1)*1.5;X.drawImage(IC[k.t],k.x-cx-9|0,k.y-cy-12+y|0);}
 const V=[];for(const e of g.E){const x=e.x-cx,y=e.y-cy,m=16*e.sc;if(x>-m&&x<VW+m&&y>-4&&y<VH+m*2)V.push(e)}V.sort((a,b)=>a.y-b.y);V.push(g);
 const wf=g.t*7;for(const e of V){const x=e.x-cx,y=e.y-cy;if(e===g)continue;const f=(wf+e.ph|0)&1,im=e.fl>0?e.s.f[f]:e.s.c[f],w=im.width,h=im.height;if(e.sc==1){const bob=e.ty=='blu'?Math.sin(g.t*4+e.ph)*3-4:0;X.drawImage(im,x-w/2|0,y-h+3+bob|0)}else{X.drawImage(im,x-w*e.sc/2|0,y-h*e.sc+3*e.sc|0,w*e.sc|0,h*e.sc|0)}}
 for(const b of g.gb){const x=b.x-cx|0,y=b.y-b.z-cy|0;X.save();X.translate(x,y);X.rotate(b.r);X.drawImage(b.s.c[0],b.sx,b.sy,b.w,b.h,-b.w/2|0,-b.h/2|0,b.w,b.h);X.restore()}
 for(const p of g.pt){X.fillStyle=p.c;X.fillRect(p.x-cx|0,p.y-p.z-cy|0,p.s,p.s)}
 if(g.W.cepy){const s=wst('cepy'),ev=g.ev.cepy,n=s.n+(ev?2:0);(ev?[s.r,s.r*1.75]:[s.r]).forEach((r,q)=>{for(let i=0;i<n;i++){const a=(q?-1:1)*g.orb+i*TAU/n;const x=g.x+Math.cos(a)*r*g.m.ar-cx,y=g.y-6+Math.sin(a)*r*g.m.ar-cy;if(!q){X.fillStyle='#4a2c19';for(let t=.25;t<1;t+=.15)X.fillRect(g.x-cx+Math.cos(a)*r*g.m.ar*t|0,g.y-6-cy+Math.sin(a)*r*g.m.ar*t|0,2,2)}spr(IC.cepy,x,y,g.orb*2,g.m.ar*(ev?1.15:.95))}})}
 for(const p of g.pr)spr(IC[p.k],p.x-cx,p.y-cy,p.rot,p.sc);
 hero(g.x-cx,g.y-cy);
 for(const b of g.eb){const x=b.x-cx,y=b.y-cy;if(b.k)spr(IC.srp,x,y,g.t*14);else{X.fillStyle='#1a0c10';X.fillRect(x-4|0,y-3|0,8,6);X.fillRect(x-3|0,y-4|0,6,8);X.fillStyle='#2ea69f';X.fillRect(x-3|0,y-3|0,6,6);X.fillStyle='#8ff0e8';X.fillRect(x-2|0,y-2|0,2,2)}}
 for(const f of g.fx_){const q=f.t/f.T;if(f.k=='slash'){const x=g.x-cx,y=g.y-6-cy,pr=1-q;for(let i=0;i<3;i++){X.beginPath();const a0=f.a-f.arc,a1=f.a-f.arc+f.arc*2*Math.min(1,pr*1.6);X.arc(x,y,f.r-i*4,Math.max(a0,a1-1.9),a1);X.lineWidth=[7,4,2][i]*(.4+q*.8);X.strokeStyle=['#1a0c10','#fff','#ff8b8b'][i];X.globalAlpha=Math.min(1,q*2);X.stroke()}X.globalAlpha=1}
  else if(f.k=='nova'){for(const[c,w]of[['#1a0c10',7],['#fff3c4',4]]){X.beginPath();X.arc(f.x-cx,f.y-cy,f.r*(1-q*q),0,TAU);X.lineWidth=w*q+1;X.strokeStyle=c;X.stroke()}}
  else{let x=f.x-cx,y=f.y-cy;const P=[[x,y]];let s=f.s;for(let i=1;i<9;i++){s=(s*97+31)%101;P.push([x+(s-50)*.22,y-i*26])}for(const[c,w]of[['#1a0c10',6],['#ffd83a',4],['#fff',2]]){X.strokeStyle=c;X.lineWidth=w*q+.5;X.beginPath();P.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.stroke()}}}
 for(const n of g.nm)digitsDraw(n,n.x-cx,n.y-cy);
 /* heat rises towards noon, red edge in amok and near death */
 const lo=!demo&&g.hp<g.m.hp*.3,h=cl((g.t-540)/180,0,1);if(h&&!demo){X.fillStyle=`rgba(255,250,215,${h*.2})`;X.fillRect(0,0,VW,VH)}
 if((am()&&!fxOn())||lo||g.fl>0){const a=am()&&!fxOn()?.55:.4+Math.sin(g.t*8)*.12,q=X.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.42,VW/2,VH/2,Math.hypot(VW,VH)*.52);q.addColorStop(0,'rgba(180,0,16,0)');q.addColorStop(1,`rgba(180,0,16,${a})`);X.fillStyle=q;X.fillRect(0,0,VW,VH)}
 if(!demo&&!paused&&!g.over&&mouse&&dev=='mouse'){const x=mouse[0]*DPR/SC|0,y=mouse[1]*DPR/SC|0;for(const[c,o]of[['#1a0c10',1],['#fff',0]]){X.fillStyle=c;for(const[a,b]of[[-6,0],[4,0]]){X.fillRect(x+a-o,y-o,3+o*2,1+o*2);X.fillRect(x-o,y+a-o,1+o*2,3+o*2)}}}
 const P=[...ptr.values()].filter(p=>!p.m);if(!demo)for(const p of P){const k=DPR/SC;X.globalAlpha=.6;X.lineWidth=2;X.strokeStyle='#1a0c10';X.beginPath();X.arc(p.x0*k,p.y0*k,56*k,0,TAU);X.stroke();X.fillStyle='#d3131f';X.beginPath();X.arc(p.x*k,p.y*k,20*k,0,TAU);X.fill();X.globalAlpha=1}}
const redOf=im=>{if(im.red)return im.red;const c=cv(im.width,im.height),q=c.getContext('2d');q.drawImage(im,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#e0101e';q.fillRect(0,0,99,99);return im.red=c};
function hero(x,y){const g=G;if(g.over)return;const s=SP[CH[g.ch][1]],f=g.mv?(g.t*9|0)&1:0;
 if(am()&&g.ghost)g.ghost.forEach(([a,b,q],i)=>{const im=redOf(s.f[q]);X.globalAlpha=.1+i*.07;X.drawImage(im,x+a-g.x-im.width/2|0,y+b-g.y-im.height+3|0)});X.globalAlpha=1;
X.lineWidth=1.5;X.strokeStyle=am()?'#d3131f':'#fff';X.beginPath();X.ellipse(x,y+1,12,5,0,0,TAU);X.stroke();if(g.inv>0&&(tick>>2)&1)return;
 const im=g.fl>0?s.f[f]:s.c[f];X.drawImage(im,x-im.width/2|0,y-im.height+3-(g.mv?f:0)|0);
 const a=aimA(),w=IC[CH[g.ch][2]]||IC.kosa;X.save();X.translate(x+(Math.cos(a)<0?-9:9)|0,y-10|0);if(Math.cos(a)<0)X.scale(-1,1);X.drawImage(w,-9,-11);X.restore();
 if(!demo){X.fillStyle='#1a0c10';X.fillRect(x-13|0,y+7|0,26,5);X.fillStyle='#d3131f';X.fillRect(x-12|0,y+8|0,24*g.hp/g.m.hp|0,3)}}
/* ---------- rage post-processing: the finished frame goes through one WebGL shader ---------- */
let fxI=0,fxBeat=0,fxShock=9,GLx=null;const F=$('fx'),soft=matchMedia('(pointer:coarse)').matches;
const fxOn=()=>GLx&&S.o.fx;
try{const gl=F.getContext('webgl',{alpha:false,antialias:false,depth:false});if(gl){
 const sh=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 u;uniform sampler2D s;uniform float i,t,b,w,n,m,as;
 void main(){vec2 c=vec2(.5),d=u-c;vec2 e=d*vec2(as,1.);float l=length(e);
  float z=1.-i*m*(.035+.02*b);vec2 p=c+d*z;
  float ring=exp(-pow((l-w)*14.,2.))*step(w,1.6)*m;p-=d/max(l,.001)*ring*.035;
  vec2 o=p-c;vec3 k=vec3(0.);float ab=i*(.006+.010*b)*(.4+l*2.);
  for(int q=0;q<6;q++){if(float(q)>=n)break;float f=1.-float(q)*i*m*.0042*l*2.;
   k+=vec3(texture2D(s,c+o*f*(1.-ab)).r,texture2D(s,c+o*f).g,texture2D(s,c+o*f*(1.+ab)).b);}
  k/=n;float y=dot(k,vec3(.3,.59,.11));float red=smoothstep(.2,.42,k.r-max(k.g,k.b));
  vec3 g=vec3(y)*vec3(1.06,.96,.92);g=(g-.5)*1.3+.45;
  vec3 h=mix(g,vec3(k.r*1.25,k.g*.55,k.b*.6),red);
  h=mix(k,h,i*.92);float v=smoothstep(.32,1.02,l*(1.+.10*b));
  h=mix(h,vec3(.42,.0,.03),v*i*.85);h+=ring*vec3(.9,.25,.2)*.5;
  float gr=fract(sin(dot(u*vec2(913.,717.)+t,vec2(12.9898,78.233)))*43758.5)-.5;h+=gr*.07*i;
  gl_FragColor=vec4(h,1.);}`));
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('link');gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 const U={};for(const k of['i','t','b','w','n','m','as'])U[k]=gl.getUniformLocation(p,k);GLx={gl,U};F.addEventListener('webglcontextlost',()=>{GLx=null;F.hidden=true})}}catch(e){console.warn('Rage effect off:',e.message);GLx=null}
function post(real){const want=am()&&!demo&&!G.over?1:0;fxI+=(want-fxI)*Math.min(1,real*(want?7:3));if(fxI<.01&&!want)fxI=0;fxBeat=Math.max(0,fxBeat-real*3.2);fxShock+=real*1.5;
 if(!fxOn()||!fxI){F.hidden=true;return}const{gl,U}=GLx,k=soft?1:Math.min(SC,2),w=VW*k,h=VH*k;if(F.width!=w||F.height!=h){F.width=w;F.height=h}F.style.width=C.style.width;F.style.height=C.style.height;F.hidden=false;
 gl.viewport(0,0,w,h);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,C);gl.uniform1f(U.i,fxI*(calm?.6:1));gl.uniform1f(U.t,G.t%10);gl.uniform1f(U.b,calm?0:fxBeat);gl.uniform1f(U.w,fxShock);gl.uniform1f(U.n,soft||calm?2:6);gl.uniform1f(U.m,calm?0:1);gl.uniform1f(U.as,VW/VH);gl.drawArrays(gl.TRIANGLES,0,3)}
/* ---------- hud and screens ---------- */
window.__fx=()=>[fxI,!!GLx,F.hidden];
let mT=0,tT=0;const msg=s=>{if(demo)return;$('msg').textContent=s;$('msg').style.opacity=1;clearTimeout(mT);mT=setTimeout(()=>$('msg').style.opacity=0,1500)},toast=s=>{$('toast').textContent=s;$('toast').style.opacity=1;clearTimeout(tT);tT=setTimeout(()=>$('toast').style.opacity=0,1800)};
const p2=n=>(''+n).padStart(2,'0'),mmss=t=>(t/60|0)+':'+p2(t%60|0),nf=n=>Math.floor(n).toLocaleString(en()?'en-US':'cs-CZ');
function hud(full){if(demo)return;const g=G;$('xp').firstChild.style.width=100*g.xp/need(g.lvl)+'%';$('am').className=am()?'on':'';$('am').firstChild.style.width=(am()?g.amT/7:g.amok/g.amN)*100+'%';$('clk').textContent=hms(g.t);$('st').innerHTML=`${t_('Úroveň')} ${g.lvl}<br>${nf(g.kills)} ${t_('zabito')}<br>${nf(g.E.length)} ${t_('v poli')}<br>${nf(g.gold)} ${t_('grošů')}`;
 $('boss').hidden=!g.boss;if(g.boss){$('boss').firstChild.textContent=t_(g.boss.boss);$('boss').querySelector('i').style.width=100*Math.max(0,g.boss.hp/g.boss.mh)+'%'}
 if(full)$('inv').innerHTML=Object.keys(g.W).map(k=>`<span class="${g.ev[k]?'e':''}">${img(k)}<b>${g.ev[k]?'★':g.W[k]}</b></span>`).join('')+Object.keys(g.P).map(k=>`<span>${img(k)}<b>${g.P[k]}</b></span>`).join('')}
const spl=v=>dec(v)+'×',dec=v=>en()?''+v:(''+v).replace('.',',');
const spdBar=()=>{$('spd').innerHTML=SPD.map((v,i)=>`<button id="s${i}" aria-pressed="${i==S.o.sp}">${spl(v)}</button>`).join('')};spdBar();
function setSpd(i){S.o.sp=cl(i,0,5);save();[...$('spd').children].forEach((b,j)=>b.setAttribute('aria-pressed',j==S.o.sp))}setSpd(S.o.sp);
$('spd').onclick=e=>{const b=e.target.closest('button');if(b){setSpd(+b.id[1]);b.blur();toast(GB[S.o.sp]>1?`${t_('Rychlost')} ${spl(SPD[S.o.sp])}, ${t_('groše')} +${Math.round(GB[S.o.sp]*100-100)}${en()?'':' '}%`:`${t_('Rychlost')} ${spl(SPD[S.o.sp])}`)}};
const show=id=>{openT=performance.now();navLock=true;for(const o of document.querySelectorAll('.ov'))o.hidden=o.id!=id;if(id)$(id).scrollTop=0;$('hud').hidden=demo;hints();C.style.cursor=demo||id?'':'none';for(const k in K)K[k]=0;ptr.clear();paused=!!id&&id!='menu'&&id!='shop'&&id!='stats'&&id!='save'||(!demo&&!!id);if(id)setTimeout(()=>$(id).querySelector('button:not(:disabled)')?.focus({preventScroll:true}),30);else document.activeElement?.blur()};
function options(){const g=G,o=[],nw=Object.keys(g.W).length,np=Object.keys(g.P).length;for(const k in WP){const l=g.W[k];if(l?l<6:nw<5)o.push([k,1,l||0,l?2:1.1])}for(const k in PS){const l=g.P[k];if(l?l<5:np<5){const pair=Object.keys(g.W).some(w=>WP[w].ev==k);o.push([k,0,l||0,(l?1.3:1)*(pair?1.6:1)])}}return o}
function draft(n){const o=options(),r=[];while(r.length<n&&o.length){let s=o.reduce((a,b)=>a+b[3],0)*R(),i=0;while((s-=o[i][3])>0&&i<o.length-1)i++;r.push(o.splice(i,1)[0])}return r}
const give=([k,w])=>{const g=G;if(w){g.W[k]=(g.W[k]||0)+1}else{g.P[k]=(g.P[k]||0)+1;calc();if(k=='chleba')g.hp=Math.min(g.m.hp,g.hp+45)}hud(1)};
const fm=v=>dec(Math.round(v*100)/100);
function desc([k,w,l]){if(!w)return t_(PS[k][1]);if(!l)return t_(WP[k].d)+` ${t_('Vyvine se s předmětem')} ${t_(PS[WP[k].ev][0])}.`;const a=WP[k].s(l),b=WP[k].s(l+1);return Object.keys(a).filter(q=>Math.abs(a[q]-b[q])>.001).map(q=>`${t_(LB[q])} ${fm(a[q])} → ${fm(b[q])}`).join('<br>')}
let cur=[];
function levelUp(){const d=draft(R()<(G.m.luck-1)*.6?4:3);G.q--;if(!d.length){G.gold+=10;G.hp=Math.min(G.m.hp,G.hp+15);return}sfx('level');if(S.o.auto||G.auto){d.sort((a,b)=>b[1]*2+b[2]*.3-a[1]*2-a[2]*.3);give(d[0]);toast(`${t_(d[0][1]?WP[d[0][0]].n:PS[d[0][0]][0])}, ${t_('úroveň')} ${d[0][2]+1}`);return}cards(d);show('lvl')}
function cards(d){cur=d;$('lt').textContent=`${t_('Úroveň')} ${G.lvl-G.q}`;$('cards').innerHTML=d.map((o,i)=>`<button id="k${i}" class="${o[2]?'':'new'}">${img(o[0])}<b class="t">${t_(o[1]?WP[o[0]].n:PS[o[0]][0])}</b><em>${o[2]?t_('Úroveň')+' '+(o[2]+1):t_('Nové')}</em><span>${desc(o)}</span></button>`).join('');$('cards').onclick=e=>{const b=e.target.closest('button');if(b){give(cur[+b.id[1]]);next()}};$('rr').textContent=`${t_('Přehodit')} (${G.rer})`;$('rr').disabled=!G.rer;$('rr').hidden=$('sk').hidden=false}
function next(){if(G.q)levelUp();if(!G.q||S.o.auto)show(null)}
$('rr').onclick=()=>{if(G.rer){G.rer--;cards(draft(cur.length));$('k0')?.focus()}};$('sk').onclick=()=>{G.gold+=5;next()};
function chest(){const g=G;coins(20*G.b.gold*GB[S.o.sp]);sfx('level');const ev=Object.keys(g.W).find(k=>g.W[k]>=6&&!g.ev[k]&&g.P[WP[k].ev]);let res=[];
 if(ev){g.ev[ev]=1;res=[[ev,t_(WP[ev].en),t_('Vyvinuto'),t_(WP[ev].ed)]];msg(t_(WP[ev].en)+'!')}else for(let i=R()<.08*G.m.luck?5:R()<.25*G.m.luck?3:1;i>0;i--){const o=options().filter(o=>o[2]);const x=o.length?pick(o):null;if(!x){g.gold+=25;continue}res.push([x[0],t_(x[1]?WP[x[0]].n:PS[x[0]][0]),t_('Úroveň')+' '+(x[2]+1),desc(x)]);give(x)}
 hud(1);if(S.o.auto||G.auto||!res.length){toast(res.length?t_('Truhla')+': '+res.map(r=>r[1]).join(', '):t_('Truhla')+': '+t_('groše'));return}
 $('lt').textContent=t_(ev?'Zbraň se proměnila':'Truhla');$('cards').innerHTML=res.map((r,i)=>`<button id="k${i}">${img(r[0])}<b class="t">${r[1]}</b><em>${r[2]}</em><span>${r[3]}</span></button>`).join('');$('cards').onclick=e=>{if(e.target.closest('button'))next()};$('rr').hidden=true;$('sk').hidden=true;show('lvl')}
const OPT={auto:['Vybírat vylepšení automaticky','Hra se nezastaví při nové úrovni. Hodí se pro 3× a 5×.'],follow:['Chodit za kurzorem','Vypnuto: jde se jen s podrženým levým tlačítkem.'],mouse:['Mířit myší','Vypnuto: míří se na nejbližšího.'],gore:['Naplno krvavé','Vypnuto: méně krve, žádné kusy těl.'],fx:['Filmový Amok','Černobílé pole, rudá krev, rozostření a otřesy obrazu. Vypnuto: jen rudé okraje.'],num:['Čísla poškození',''],vib:['Vibrace ovladače',''],snd:['Zvuk a hudba','']};
function opts(){$('opts').innerHTML=Object.entries(OPT).map(([k,[a,b]])=>`<div class="li"><div><b>${t_(a)}</b><br>${t_(b)}</div><button id="o_${k}" aria-pressed="${!!S.o[k]}">${t_(S.o[k]?'Zapnuto':'Vypnuto')}</button></div>`).join('')}
$('opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.id.slice(2);S.o[k]=S.o[k]?0:1;save();opts();$(b.id).focus();vol()};
function openPause(){opts();hints();sheet();$('pt').textContent=t_(demo?'Ovládání':'Pauza');$('res').textContent=t_(demo?'Zpět':'Zpět do pole');$('quit').hidden=demo;show('pause')}
const closePause=()=>show(demo?'menu':null);
$('bp').onclick=openPause;$('res').onclick=closePause;$('bhelp').onclick=openPause;$('quit').onclick=()=>finish(false,1);$('bs').onclick=e=>{S.o.snd=S.o.snd?0:1;save();vol();toast(t_(S.o.snd?'Zvuk zapnut':'Zvuk vypnut'));$('bs').blur()};
function finish(win,quit){const g=G;g.done=1;const ng=g.gold-(g.paid||0);S.gold+=ng;g.paid=(g.paid||0)+ng;S.best.k=Math.max(S.best.k,g.kills);S.best.t=Math.max(S.best.t,g.t);record(g,win?'win':quit?'quit':'dead',g.paid);save();
 $('et').textContent=t_(win?'Poledne odbilo. Pole je tvoje.':quit?'Utekl jsi z pole':'Pole tě pohltilo');
 $('sum').innerHTML=[[nf(g.kills),'zabitých'],[mmss(g.t),'v poli'],[g.lvl,'úroveň'],['+'+nf(ng),'grošů'],[nf(S.best.k),'rekord zabitých'],...(stN('runs')>1?[[mmss(stN('time')/stN('runs')),'průměrná výdrž']]:[])].map(a=>`<div><b>${a[0]}</b>${t_(a[1])}</div>`).join('');
 const D=Object.entries(g.dmgBy).sort((a,b)=>b[1]-a[1]),M=D[0]?.[1]||1;$('dm').innerHTML=D.map(([k,v])=>`<div>${img(k)}<span>${t_(g.ev[k]?WP[k].en:WP[k].n)}</span><i style="width:${v/M*100}%"></i><span>${nf(v)}</span></div>`).join('');$('cont').hidden=!win;show('end')}
$('cont').onclick=()=>{G.done=0;G.nb=G.t+180;show(null)};$('ag').onclick=start;$('mn').onclick=menu;
function start(){audio();newRun(S.ch,false);show(null);hud(1);msg(t_('Do poledne zbývá 12 minut'))}
function menu(){newRun(S.ch,true);chr();show('menu')}
function chr(){$('mg').textContent=`${t_('Úroveň postavy')} ${upLvl()}, ${nf(S.gold)} ${t_('grošů')}`;$('chr').innerHTML=Object.entries(CH).map(([k,c])=>{const ok=S.own.includes(k);return`<button id="h_${k}" aria-pressed="${S.ch==k}"><img src="${SP[c[1]].c[0].toDataURL()}" alt="">${t_(c[0])}<small>${ok?t_(c[3]):`${t_('Odemknout za')} ${c[4]} ${t_('grošů')}`}</small></button>`}).join('')}
$('chr').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.id.slice(2);if(!S.own.includes(k)){if(S.gold<CH[k][4]){b.querySelector('small').textContent=`${t_('Chybí')} ${nf(CH[k][4]-S.gold)} ${t_('grošů')}`;return}S.gold-=CH[k][4];S.own.push(k)}S.ch=k;G.ch=k;save();chr();$(b.id).focus()};
$('go').onclick=start;$('bshop').onclick=()=>{audio();shop();show('shop')};$('es').onclick=()=>{menu();shop();show('shop')};$('bst').onclick=()=>{audio();stats();show('stats')};$('est').onclick=()=>{menu();stats();show('stats')};for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>{chr();show('menu')};
function shop(){$('gld').textContent=nf(S.gold)+' '+t_('grošů');$('clv').textContent=`${t_('Úroveň postavy')} ${upLvl()}/${upMax}`;
 $('sl').innerHTML=Object.entries(UP).map(([k,u])=>{const l=S.up[k]||0,m=l>=u[2],c=upCost(k,l);return`<button id="u_${k}" class="${m?'max':S.gold<c?'no':''}" aria-disabled="${m||S.gold<c}">${img(u[4])}<b class="t">${t_(u[0])}</b><span class="pp">${Array.from({length:u[2]},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</span><span>${t_(u[1])}</span><em>${m?t_('Na maximu'):nf(c)+' '+t_('grošů')}</em></button>`}).join('');
 $('rf').disabled=!upLvl()}
$('sl').onclick=e=>{const b=e.target.closest('button');if(!b||b.getAttribute('aria-disabled')=='true')return;const k=b.id.slice(2),l=S.up[k]||0;S.gold-=upCost(k,l);S.up[k]=l+1;save();sfx2('pick');shop();$(b.id).focus()};
$('rf').onclick=()=>{let g=0;for(const k in S.up)if(UP[k])for(let i=0;i<S.up[k];i++)g+=upCost(k,i);S.gold+=g;S.up={};save();shop();$('sl').firstChild.focus()};
/* the hero's current numbers, shown on the pause screen */
function sheet(){if(demo){$('stt').innerHTML='';return}const m=G.m,pc=v=>Math.round(v*100)+(en()?'%':' %');$('stt').innerHTML=[['Síla',pc(m.dmg)],['Rychlost útoku',pc(1/m.cd)],['Kritický zásah',pc(m.cr)],['Drtivost',dec(Math.round(m.kd*10)/10)+'×'],['Velikost útoků',pc(m.ar)],['Výdrž útoků',pc(m.dur)],['Počet střel','+'+m.n],['Zdraví',nf(G.hp)+' / '+nf(m.hp)],['Regenerace',dec(Math.round(m.reg*10)/10)+' / s'],['Zbroj',m.arm],['Rychlost',nf(m.sp)],['Přitažlivost',nf(m.mag)],['Štěstí',pc(m.luck)],['Chamtivost',pc(G.b.gold)],['Učenlivost',pc(m.xp)]].map(([a,b])=>`<div>${t_(a)}<b>${b}</b></div>`).join('')}
/* ---------- statistics ----------
 S.st = {since, n: sums, m: counts by key, b: bests, h: last runs, newest first}. Kept in this browser only.
 A run is recorded when it ends. Going on after noon ends it a second time, so only the difference is added then. */
const MON={imp:'Čertík',umr:'Umrlec',bub:'Bubák',blu:'Bludička',vlk:'Vlkodlak',vod:'Vodník',hej:'Hejkal',cert:'Čert','vlk!':'Vlčí král','vod!':'Starý hastrman','cert!':'Luciper','pol!':'Polednice'};
function mon(e){return e.boss?e.ty+'!':e.ty}
const stN=k=>S.st?.n?.[k]||0;
function snap(g,how,gold){const s=g.s,dead=how=='dead',d=Object.values(g.dmgBy).reduce((a,b)=>a+b,0),W={},one=k=>({[k]:1});for(const k in g.W)W[k]=1;
 return{n:{runs:1,deaths:dead?1:0,wins:g.won?1:0,quits:how=='quit'&&!g.won?1:0,time:g.t,kills:g.kills,lvl:g.lvl,dmg:d,gold:gold||0,evo:Object.keys(g.ev).length,crit:s.crit,taken:s.taken,way:s.way,amok:s.amok,boss:s.boss,big:s.big,prop:s.prop,gems:s.gems,wind:s.wind,truhla:s.truhla||0,kolac:s.kolac||0,medovina:s.medovina||0},
  m:{kill:{...g.kt},dmg:{...g.dmgBy},wr:W,by:dead&&g.by?one(g.by):{},when:dead?one(Math.min(12,g.t/60|0)):{},hr:one(g.ch),ht:{[g.ch]:g.t},hk:{[g.ch]:g.kills}},
  b:{lvl:g.lvl,max:s.max},h:[Math.round(g.t),g.kills,g.lvl,g.ch,g.won?'win':how,dead?g.by:'']}}
function addRun(a,b){const t=S.st={since:Date.now(),...S.st};for(const k of['n','m','b'])t[k]={...t[k]};t.h=[...t.h||[]];
 for(const k in a.n)t.n[k]=(t.n[k]||0)+a.n[k]-(b?.n[k]||0);
 for(const q in a.m){const o=t.m[q]={...t.m[q]};for(const k in a.m[q])o[k]=(o[k]||0)+a.m[q][k]-(b?.m[q][k]||0)}
 for(const k in a.b)t.b[k]=Math.max(t.b[k]||0,a.b[k]);
 if(b)t.h.shift();t.h.unshift(a.h);t.h.length=Math.min(t.h.length,50)}
// a run left within ten seconds is a misclick, not a run
const tiny=(g,how)=>how=='quit'&&g.t<10&&!g.rec;
function record(g,how,gold){if(demo||tiny(g,how))return;const a=snap(g,how,gold);addRun(a,g.rec);g.rec=a}
// closing the tab in the middle of a run: note it down and count it on the next visit
const LIVE=KEY+'_live';
addEventListener('pagehide',()=>{const g=G,how=g.over?'dead':'quit';if(demo||g.done||tiny(g,how))return;try{localStorage.setItem(LIVE,JSON.stringify([snap(g,how,g.paid),g.rec]))}catch{}});
addEventListener('pageshow',e=>{if(e.persisted)try{localStorage.removeItem(LIVE)}catch{}});
try{const d=JSON.parse(localStorage.getItem(LIVE));if(d){localStorage.removeItem(LIVE);addRun(d[0],d[1]);S.best.k=Math.max(S.best.k,d[0].n.kills);S.best.t=Math.max(S.best.t,d[0].n.time);save()}}catch{}
const hms=t=>t<3600?mmss(t):(t/3600|0)+':'+p2(t/60%60|0)+':'+p2(t%60|0);
function stats(){const t=S.st,N=stN,n=N('runs'),top=(q,c=8)=>Object.entries(t.m[q]||{}).filter(a=>a[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,c);armed=0;$('rst').textContent=t_('Vynulovat statistiky');$('rst').hidden=!n;
 if(!n){$('sb').innerHTML=`<p>${t_('Zatím tu nic není. Statistiky se začnou počítat po první hře.')}</p>`;return}
 const pct=v=>Math.round(v*100)+(en()?'%':' %'),sec=(h,b,p='')=>b?`<section><h3 class="t">${t_(h)}</h3>${p?`<p>${t_(p)}</p>`:''}${b}</section>`:'',mi=k=>{const s=SP[k.replace('!','')];return s?`<img src="${s.c[0].toDataURL()}" alt="">`:'<span></span>'};
 const bars=(L,ic,nm,tx)=>L.length?`<div class="bars">${L.map(([k,v])=>`<div>${ic(k)}<span>${nm(k)}</span><i style="width:${Math.max(1,v/L[0][1]*100)}%"></i><span>${tx(k,v)}</span></div>`).join('')}</div>`:'';
 const cols=L=>{const M=Math.max(...L.map(a=>a[0]))||1;return`<div class="cols">${L.map(([v,top,low,tip])=>`<div title="${tip}"><b>${top}</b><i style="height:${v/M*110}px"></i><small>${low}</small></div>`).join('')}</div>`};
 const res=h=>t_({win:'výhra',dead:'smrt',quit:'útěk'}[h[4]]),who=k=>t_(MON[k]||''),H=t.h.slice(0,20).reverse(),hm=Math.max(...H.map(h=>h[0])),w=t.m.when||{};
 $('sb').innerHTML=`<p>${t_('Počítá se od')} ${new Date(t.since).toLocaleDateString(en()?'en-GB':'cs-CZ')}.</p><div class="tiles">${[[nf(n),'her'],[nf(N('deaths')),'smrtí'],[`${nf(N('wins'))} <small>${pct(N('wins')/n)}</small>`,'výher'],[nf(N('quits')),'útěků'],[mmss(N('time')/n),'průměrná výdrž'],[mmss(S.best.t),'nejdelší výdrž'],[nf(N('kills')),'zabitých celkem'],[nf(N('kills')/n),'zabitých za hru'],[dec(Math.round(N('lvl')/n*10)/10),'průměrná úroveň']].map(a=>`<div><b>${a[0]}</b>${t_(a[1])}</div>`).join('')}</div>`
 +sec('Jak dlouho vydržíš',cols(H.map((h,i)=>[h[0],h[0]==hm||i==H.length-1?mmss(h[0]):'',h[4]=='win'?'★':'',`${mmss(h[0])}, ${nf(h[1])} ${t_('zabitých')}, ${res(h)}${h[5]?': '+who(h[5]):''}`])),'Posledních 20 her, nejnovější vpravo.')
 +(N('deaths')>0?sec('Kdy umíráš',cols(Array.from({length:13},(_,i)=>[w[i]||0,w[i]||'',i==12?'12+':i,`${i==12?'12+':i+'–'+(i+1)} ${t_('min')}: ${w[i]||0}`])),'Počet smrtí podle minuty hry.'):'')
 +'<div class="two">'+sec('Kdo tě zabíjí',bars(top('by'),mi,who,(k,v)=>nf(v)+'×'))+sec('Koho zabíjíš',bars(top('kill',12),mi,who,(k,v)=>nf(v)))
 +sec('Zbraně podle poškození',bars(top('dmg'),k=>IC[k]?img(k):'<span></span>',k=>t_(WP[k]?.n||k),(k,v)=>nf(v)))+sec('Hrdinové',bars(top('hr'),k=>mi(CH[k][1]),k=>t_(CH[k][0]),(k,v)=>`${nf(v)}×, ø ${mmss(t.m.ht[k]/v)}`))+'</div>'
 +sec('Souhrn','<div class="sheet">'+[['Čas v poli',hms(N('time'))],['Nachozeno',dec(Math.round(N('way')/1200)/10)+' km'],['Celkové poškození',nf(N('dmg'))],['Utržené zranění',nf(N('taken'))],['Nejsilnější rána',nf(t.b.max)],['Kritických zásahů',nf(N('crit'))],['Nejvyšší úroveň',t.b.lvl],['Zabitých bossů',nf(N('boss'))],['Zabitých obrů',nf(N('big'))],['Spuštěných Amoků',nf(N('amok'))],['Vyvinutých zbraní',nf(N('evo'))],['Otevřených truhel',nf(N('truhla'))],['Sebraných drahokamů',nf(N('gems'))],['Vydělaných grošů',nf(N('gold'))],['Snědených koláčů',nf(N('kolac'))],['Vypitých medovin',nf(N('medovina'))],['Rozbitých snopů',nf(N('prop'))],['Druhých dechů',nf(N('wind'))]].map(([a,b])=>`<div>${t_(a)}<b>${b}</b></div>`).join('')+'</div>')
 +sec('Poslední hry','<div class="runs">'+t.h.slice(0,10).map(h=>`<div><span>${t_(CH[h[3]]?.[0]||'')}</span><b>${mmss(h[0])}</b><span>${t_('Úroveň')} ${h[2]}</span><span>${nf(h[1])} ${t_('zabitých')}</span><span>${res(h)}${h[5]?': '+who(h[5]):''}</span></div>`).join('')+'</div>')}
let armed=0;$('rst').onclick=()=>{if(!armed){armed=1;$('rst').textContent=t_('Opravdu vynulovat?');return}delete S.st;save();stats();$('stats').scrollTop=0;$('stats').querySelector('[data-close]').focus()};
/* ---------- export and import ----------
 The text is "RYEORDIE1." + base64url(12-byte IV + AES-GCM ciphertext). GCM rejects any changed byte.
 The key ships with the game, so this stops casual editing, not someone who reads the source. Real protection needs a server. */
const MAGIC='RYEORDIE1.',PREV=KEY+'_prev',SAVEV=1;
const aes=async()=>{if(!globalThis.crypto?.subtle)throw Error('Šifrování funguje jen přes HTTPS.');
 return crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',new TextEncoder().encode(['polednice','zito',KEY,'kosa'].reverse().join('~'))),'AES-GCM',false,['encrypt','decrypt'])};
async function pack(){const k=await aes(),iv=crypto.getRandomValues(new Uint8Array(12)),{gold,up,ch,own,best,st}=S,c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify({v:SAVEV,game:VERSION,at:Date.now(),s:{gold,up,ch,own,best,st}}))));
 let b='';for(const x of[...iv,...c])b+=String.fromCharCode(x);return MAGIC+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function unpack(txt){txt=txt.replace(/\s+/g,'');if(!txt.startsWith(MAGIC))throw Error('Tohle není uložená hra z Rye or Die.');const k=await aes();let d;
 try{const a=Uint8Array.from(atob(txt.slice(MAGIC.length).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));d=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(0,12)},k,a.slice(12))))}catch{throw Error('Uložená hra je poškozená nebo ji někdo upravil. Nic se nezměnilo.')}
 if(d.v>SAVEV)throw Error('Uložená hra je z novější verze. Nejdřív obnov stránku.');return{at:+d.at||0,game:/^[\d.]{1,12}$/.test(d.game)?d.game:'',s:clean(d.s||{})}}
// keep only known keys and sane numbers: these values end up in the page and in the simulation
const nn=(v,m=1e15)=>Number.isFinite(v)?cl(v,0,m):0,only=(o,keys,m)=>{const q={};for(const k of keys)if(o&&Object.hasOwn(o,k)&&nn(o[k],m))q[k]=nn(o[k],m);return q};
function clean(d){const H=Object.keys(CH),own=H.filter(k=>k=='znec'||Array.isArray(d.own)&&d.own.includes(k)),up={};for(const k in UP){const l=nn(d.up?.[k],UP[k][2])|0;if(l)up[k]=l}
 const r={gold:Math.floor(nn(d.gold,1e12)),up,own,ch:own.includes(d.ch)?d.ch:'znec',best:{k:nn(d.best?.k),t:nn(d.best?.t)},st:undefined},t=d.st;
 if(t&&t.n){const W=Object.keys(WP),M=Object.keys(MON),m=t.m||{},K={kill:M,by:M,dmg:W,wr:W,hr:H,ht:H,hk:H,when:[...Array(13).keys()].map(String)};
  r.st={since:nn(t.since,8e15)||Date.now(),n:only(t.n,['runs','deaths','wins','quits','time','kills','lvl','dmg','gold','evo','crit','taken','way','amok','boss','big','prop','gems','wind','truhla','kolac','medovina']),m:Object.fromEntries(Object.keys(K).map(q=>[q,only(m[q],K[q])])),b:{lvl:nn(t.b?.lvl),max:nn(t.b?.max)},
   h:(Array.isArray(t.h)?t.h:[]).slice(0,50).filter(h=>Array.isArray(h)&&H.includes(h[3])&&['win','dead','quit'].includes(h[4])).map(h=>[nn(h[0]),nn(h[1]),nn(h[2]),h[3],h[4],M.includes(h[5])?h[5]:''])}}
 return r}
let pend=null;
const say=(x,bad)=>{$('vm').textContent=x?t_(x):'';$('vm').className=bad?'bad':''};
const brief=s=>{const n=Object.values(s.up).reduce((a,b)=>a+b,0);return`${nf(s.gold)} ${t_('grošů')}, ${t_('Úroveň postavy').toLowerCase()} ${n}, ${t_('Hrdinové').toLowerCase()} ${s.own.length}/${Object.keys(CH).length}, ${t_('nejdelší výdrž')} ${mmss(s.best.t)}, ${t_('her')}: ${nf(s.st?.n?.runs||0)}`};
function saveUI(){let u=null;try{u=localStorage.getItem(PREV)}catch{}$('vt').placeholder=t_('Sem vlož text uložené hry');$('vu').hidden=!u||!!pend;$('vc').hidden=!pend;
 if(pend){$('v1').textContent=`${t_('Teď máš')}: ${brief(S)}.`;$('v2').textContent=`${t_('V souboru je')}: ${brief(pend.s)}${pend.at?`, ${t_('uloženo')} ${new Date(pend.at).toLocaleString(en()?'en-GB':'cs-CZ',{dateStyle:'medium',timeStyle:'short'})}`:''}.`}}
function openSave(){audio();pend=null;say('');$('vt').value='';saveUI();show('save')}
async function offer(txt){pend=null;say('');try{pend=await unpack(txt)}catch(e){say(e.message,1)}saveUI();if(pend){$('vy').focus();$('vc').scrollIntoView({block:'nearest'})}}
function use(s){let old=JSON.stringify(S);S={...S,...s,o:S.o};save();try{localStorage.setItem(PREV,old)}catch{}newRun(S.ch,true);chr()}
$('bsv').onclick=openSave;
$('vd').onclick=async()=>{try{const u=URL.createObjectURL(new Blob([await pack()],{type:'text/plain'})),a=document.createElement('a'),d=new Date();a.href=u;a.download=`rye-or-die-${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}.save.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(u),9e3);say('Soubor je připravený ke stažení.')}catch(e){say(e.message,1)}};
$('vk').onclick=async()=>{let x;try{x=await pack()}catch(e){say(e.message,1);return}try{await navigator.clipboard.writeText(x);say('Zkopírováno.')}catch{$('vt').value=x;$('vt').focus();$('vt').select();say('Kopírování nevyšlo. Text je označený níže, zkopíruj ho ručně.',1)}};
$('vf').onclick=()=>$('vi').click();
$('vi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)offer(f.size>1e6?'':await f.text())};
$('vl').onclick=()=>offer($('vt').value);
$('vy').onclick=()=>{if(!pend)return;const s=pend.s;pend=null;use(s);$('vt').value='';saveUI();say('Hotovo, postup je načtený.');$('vu').focus()};
$('vn').onclick=()=>{pend=null;saveUI();say('Nic se nezměnilo.');$('vf').focus()};
$('vu').onclick=()=>{try{const s=JSON.parse(localStorage.getItem(PREV));if(!s)return;use({st:undefined,...s});localStorage.removeItem(PREV);saveUI();say('Původní postup je zpátky.');$('vd').focus()}catch{}};
/* ---------- sound ---------- */
let A=null,mst,nb,out,mus;const last={};
function audio(){if(A){A.resume?.().catch(()=>{});return}try{A=new(window.AudioContext||webkitAudioContext)();mst=A.createDynamicsCompressor();const g=A.createGain();mst.connect(g);g.connect(A.destination);mst.g=g;out=mst;mus=A.createBiquadFilter();mus.type='lowpass';mus.frequency.value=18000;mus.connect(mst);vol();nb=A.createBuffer(1,A.sampleRate*.5,A.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;A.nt=A.currentTime+.1;A.st=0;setInterval(music,60)}catch{A=null}}
function vol(){if(A)mst.g.gain.value=S.o.snd?.55:0}
function ns(t,d,f,v,q=1,ty='lowpass',f2){const s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;b.type=ty;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(out);s.start(t,R()*.2);s.stop(t+d)}
function tn(t,d,f,f2,v,ty='square'){const o=A.createOscillator(),g=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d)}
const SF={kill:t=>{ns(t,.14,rr(700,1500),.35,2,'lowpass',120);tn(t,.09,rr(110,170),45,.14,'triangle')},hit:t=>ns(t,.06,900,.18),big:t=>{ns(t,.6,900,.8,1,'lowpass',60);tn(t,.5,120,30,.6,'sine')},swing:t=>ns(t,.16,600,.16,3,'bandpass',2600),bolt:t=>ns(t,.22,4500,.22,1,'highpass',700),bell:t=>{for(const f of[440,663,1105])tn(t,.9,f,f*.995,.07,'sine')},hurt:t=>tn(t,.14,220,70,.2,'sawtooth'),gem:t=>tn(t,.06,rr(900,1300),1700,.035,'sine'),pick:t=>{tn(t,.08,520,700,.08);tn(t+.07,.12,780,1040,.08)},level:t=>[392,494,587,784].forEach((f,i)=>tn(t+i*.07,.2,f,f,.09)),amok:t=>{tn(t,.8,70,280,.28,'sawtooth');ns(t,.7,300,.3,2,'bandpass',3000)},heart:t=>{tn(t,.16,78,38,.75,'sine');tn(t+.17,.14,66,34,.5,'sine')},boss:t=>{for(const f of[73,77.8,110])tn(t,1.4,f,f*.94,.2,'sawtooth')}};
const sfx2=k=>{if(A&&S.o.snd&&A.state=='running')SF[k](A.currentTime)};
const GAP={kill:.045,hit:.05,gem:.05,swing:.12,bolt:.15,bell:.3,hurt:.12,big:.12};
function sfx(k){if(!A||demo||!S.o.snd||A.state!='running')return;const t=A.currentTime;if(t-(last[k]||0)<(GAP[k]||.05))return;last[k]=t;SF[k](t)}
const BS=[0,0,12,0,0,10,0,7,0,0,12,0,3,2,0,-2],MEL=[0,3,7,8,7,3,2,-1];
function music(){if(!S.o.snd||A.state!='running')return;mus.frequency.setTargetAtTime(am()&&!demo?420:18000,A.currentTime,.12);out=mus;try{notes()}finally{out=mst}}
function notes(){const on=!demo&&!paused,m=on?G.t/60:0,sp=60/(on?138+m*2:100)/4;if(A.nt<A.currentTime)A.nt=A.currentTime+.05;while(A.nt<A.currentTime+.18){const s=A.st++%64,t=A.nt,b=s%16,rt=[41.2,41.2,49,36.7][s>>4];A.nt+=sp;if(on){tn(t,sp*1.1,rt*2**(BS[b]/12)*2,rt*2**(BS[b]/12)*2,.11,'sawtooth');if(b%4==0)tn(t,.16,150,38,.5,'sine');if(b%8==4)ns(t,.13,2200,.2,1,'highpass');if(m>1&&b%2)ns(t,.03,8000,.07,1,'highpass');if(m>2.5||am())if(b%2==0){const f=rt*8*2**(MEL[(b>>1)+(s>>5)&7]/12);tn(t,sp*1.6,f,f,.035)}}else if(b%8==0){const f=rt*4*2**(MEL[(s>>3)&7]/12);tn(t,sp*8,f,f*.995,.06,'triangle')}}}
/* ---------- loop ---------- */
let lt=0,acc=0,ht=0;
function frame(n){requestAnimationFrame(frame);const real=Math.min(.05,(n-lt)/1000||0);lt=n;pads();
 if(!paused){let sp=demo?1:SPD[S.o.sp];if(slow>0){slow-=real;sp=Math.min(sp,.3)}acc+=real*sp;const t0=performance.now();let cut=0;while(acc>=DT&&!paused){acc-=DT;step();if(performance.now()-t0>15){cut=acc>DT;acc=0;break}}
  capF=cl(capF*(cut?.985:1.002),.3,1)}
 draw(real);post(paused?0:real);ht+=real;if(ht>.12){ht=0;hud()}}
window.__g={get G(){return G},step,bot,start,S,mk,set demo(v){demo=v},get paused(){return paused},auto(v){G.auto=v},spawn,get capF(){return capF},draw};
function lang(l){S.o.lang=l;save();document.documentElement.lang=l;for(const e of document.querySelectorAll('[data-t]')){e.dataset.t||=e.textContent.trim();e.textContent=t_(e.dataset.t)}$('blang').textContent=en()?'Česky':'English';spdBar();chr();hints()}
$('blang').onclick=()=>lang(en()?'cs':'en');
for(const e of document.querySelectorAll('.ver'))e.textContent='v'+VERSION;
menu();lang(S.o.lang);requestAnimationFrame(frame);
}
