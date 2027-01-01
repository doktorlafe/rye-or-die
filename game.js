{
'use strict';
for(const[k,f]of[['RyeSim','sim.js'],['RyeNet','net.js']])if(!globalThis[k]){document.body.textContent=`Rye or Die: ${f} is missing / chybí ${f}`;throw Error(f+' is missing')}
const VERSION='0.7.1'; // bump with every release; shown in the menu and on the pause screen
const $=i=>document.getElementById(i),R=Math.random,PI=Math.PI,TAU=PI*2,rr=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0],cl=(v,a,b)=>v<a?a:v>b?b:v;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- save ---------- */
const KEY='krvavazatva1';
let S={gold:0,up:{},ch:'znec',own:['znec'],o:{snd:1,sp:1,gore:1,fx:1,auto:0,follow:1,mouse:0,num:1,vib:1,lang:/^(cs|sk)/i.test(navigator.language)?'cs':'en'},best:{k:0,t:0},map:'pole'};let OLD=false; // OLD: a save from before unlocking
try{const d=JSON.parse(localStorage.getItem(KEY));if(d){OLD=!d.un;S={...S,...d,o:{...S.o,...d.o}}}}catch{}S.gold=Math.max(0,Math.floor(+S.gold||0));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
/* ---------- language: Czech text is the key, English the value ---------- */
const EN_={
 "Ve dvou": "Two players",
 "Skákavé srpy": "Leaping Sickles","Přeskakují z nepřítele na nepřítele.": "They leap from enemy to enemy.","Žně": "Harvest Home","Skáčou, dokud je koho kosit.": "They leap as long as there is someone to reap.",
 "Hromničky": "Thunder Candles","Svíce na zemi, která vybuchne pod nepřítelem.": "A candle on the ground that blows up under an enemy.","Hromobití": "Thunderstorm","Každý výbuch přivolá blesky.": "Every blast calls down lightning.",
 "Včely": "Bees","Roj si cíle hledá sám.": "The swarm finds its own targets.","Rozzuřený roj": "Furious Swarm","Dvojnásobný roj, který zpomaluje.": "Twice the swarm, and it slows enemies.",
 "Červený kohout": "Red Rooster","Běhá mezi nepřáteli a zapaluje pole.": "Runs among the enemies and sets the field on fire.","Požár": "Wildfire","Celé hejno a všude oheň.": "A whole flock and fire everywhere.",
 "Meluzína": "Wailing Wind","Poryv větru odnese a zpomalí hordu.": "A gust carries the horde away and slows it.","Vichřice": "Gale","Vítr fouká do všech stran naráz.": "The wind blows in every direction at once.",
 "Skoky": "Leaps",
 "Kožené rukavice": "Leather Gloves","Kritický zásah o 25 % silnější": "Critical hits 25% stronger","Růženec": "Rosary","+12 % štěstí": "+12% luck","Stoletý kalendář": "Old Almanac","+8 % zkušeností": "+8% experience","Kovářská zástěra": "Smith's Apron","O 2 menší zranění": "2 less damage taken","Kolovrat": "Spinning Wheel","Louže, kameny, včely a kohouti vydrží o 12 % déle": "Pools, stones, bees and roosters last 12% longer",
 "Žitné pole": "Rye Field","Černý hvozd": "Black Forest","Pařezí děd": "Old Man Stump","Ježibaba": "Ježibaba","Trojhlavá saň": "Three-headed Dragon","Klekánice": "Lady Dusk",
 "Můra": "Night Moth","Divoženka": "Wild Woman","Pařez": "Stump","Saň": "Dragon",
 "Do půlnoci zbývá 12 minut": "12 minutes till midnight","Půlnoc odbila. Hvozd je tvůj.": "Midnight has struck. The forest is yours.","Půlnoc odbila. Hvozd je váš.": "Midnight has struck. The forest is yours.","Utekl jsi z hvozdu": "You fled the forest","Utekli jste z hvozdu": "You both fled the forest","Hvozd tě pohltil": "The forest took you","Hvozd vás pohltil": "The forest swallowed you all",
 "Dvanáct minut do půlnoci. Stromy mají zuby a tma má jméno. Přežij hordu a zabij Klekánici.": "Twelve minutes till midnight. The trees have teeth and the dark has a name. Survive the horde and kill Lady Dusk.","Těžší nepřátelé, +30 % grošů": "Tougher enemies, +30% coins","Dvanáct minut do poledne": "Twelve minutes till noon","Mapa": "Map","mapa": "map",
 "Sbírka": "Collection","Zbraně": "Weapons","Předměty": "Items","Mapy": "Maps","Odemčeno": "Unlocked","Zamčeno": "Locked","Nová zbraň": "New weapon","Nový předmět": "New item","na začátku": "from the start",
 "Do jedné hry si vezmeš nejvýš 5 zbraní a 5 předmětů. Zbraně a předměty odemykáš úkoly a od další hry se objevují na kartách.": "One run holds at most 5 weapons and 5 items. Tasks unlock more of them, and they appear on the cards from your next run.",
 "Zbraň na úrovni 6 se s uvedeným předmětem promění v truhle z bosse nebo obra.": "A weapon at level 6 evolves with the item shown in a chest from a boss or a giant.",
 "Přežij 3 minuty": "Survive 3 minutes","Přežij 6 minut": "Survive 6 minutes","Přežij 10 minut": "Survive 10 minutes","Dosáhni úrovně 6": "Reach level 6","Dosáhni úrovně 10": "Reach level 10","Poraz Vlčího krále": "Defeat the Wolf King","Poraz Starého hastrmana": "Defeat the Old Vodník","Poraz Lucipera": "Defeat Lucifer","Sněz 3 koláče": "Eat 3 pies","Zabij 5 000 nepřátel": "Kill 5,000 enemies","Dej 1 000 kritických zásahů": "Land 1,000 critical hits","Otevři 10 truhel": "Open 10 chests","Vypij 10 medovin": "Drink 10 meads","Vylepši Vařící smolu na úroveň 6": "Raise Boiling Pitch to level 6","Přežij 3 minuty v Černém hvozdu": "Survive 3 minutes in the Black Forest","Měj najednou 5 zbraní": "Carry 5 weapons at once",
 "Přezdívka": "Nickname",
 "vypadlo spojení": "disconnected",
 "Vracím tě do hry…": "Taking you back to the game…",
 "Založ lobby, nebo se připoj do jednoho ze seznamu. Hrajete dva až čtyři, každý na své obrazovce. Hru počítá server, takže se nedá pozastavit.": "Open a lobby or join one from the list. Two to four play, each on their own screen. The server runs the game, so it cannot be paused.",
 "Lobby": "Lobbies",
 "Zatím tu žádné lobby není. Založ první.": "No lobbies yet. Open the first one.",
 "Nové lobby": "New lobby",
 "Název lobby": "Lobby name",
 "Heslo (nepovinné)": "Password (optional)",
 "Heslo": "Password",
 "s heslem": "password",
 "hraje se": "playing",
 "plno": "full",
 "Založit lobby": "Open lobby",
 "Připojit se": "Join",
 "Připojit se kódem": "Join by code",
 "Zkopírovat odkaz": "Copy link",
 "Odkaz je zkopírovaný.": "Link copied.",
 "Odejít": "Leave",
 "Vyhodit": "Kick",
 "ty": "you",
 "Čeká se na dalšího hráče.": "Waiting for another player.",
 "Čeká se, až hru spustí zakladatel.": "Waiting for the host to start.",
 "Můžete začít.": "You can start.",
 "Připojuju se…": "Connecting…",
 "Server pro multiplayer tu neodpovídá.": "The multiplayer server does not answer here.",
 "Nesprávné heslo.": "Wrong password.",
 "Tohle lobby má heslo.": "This lobby has a password.",
 "Zakladatel tě z lobby vyhodil.": "The host removed you from the lobby.",
 "Moc pokusů, zkus to za chvíli.": "Too many attempts, try again in a while.",
 "Lobby s tímhle kódem není.": "There is no lobby with this code.",
 "V tomhle lobby už se hraje.": "This lobby is already playing.",
 "Lobby je plné.": "The lobby is full.",
 "Server má plno, zkus to za chvíli.": "The server is full, try again in a while.",
 "Máš jinou verzi než server. Obnov stránku.": "Your version differs from the server's. Reload the page.",
 "Spojení se ztratilo a lobby už není.": "The connection was lost and the lobby is gone.",
 "Hra na serveru spadla.": "The game on the server crashed.",
 "Spojení vypadlo, zkouším to znovu": "Connection lost, trying again",
 "Zpátky ve hře": "Back in the game",
 "Hra běží dál": "The game goes on",
 "Zpátky do lobby": "Back to the lobby",
 "odezva": "ping",
 "poškození": "damage",
 "Oba na jedné obrazovce. Zkušenosti a groše máte společné, karty si každý vybírá sám za běhu. Padlého zvedneš, když u něj chvíli postojíš.": "Both on one screen. Experience and coins are shared, and each player picks cards on the run. Stand by a fallen partner for a moment to get them up.",
 "Hráč": "Player",
 "Myš": "Mouse",
 "Šipky": "Arrow keys",
 "Karty:": "Cards:",
 "kliknutím": "click them",
 "další ovladač se ukáže, až na něm něco stiskneš": "another controller appears once you press a button on it",
 "Nejdelší společná výdrž": "Longest run together",
 "vyber kartu": "pick a card",
 "čeká": "waiting",
 "Utekli jste z pole": "You both fled the field",
 "Pole vás pohltilo": "The field swallowed you both",
 "Poledne odbilo. Pole je vaše.": "Noon has struck. The field is yours.",
 "společný rekord": "record together",
 "padl": "is down",
 "je zpátky": "is back",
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
 "Výkon (F3 skryje)": "Performance (F3 hides)",
 "nejhorší 1 %": "worst 1%",
 "simulace": "sim ",
 "kreslení": "draw",
 "špička": "peak",
 "horda": "horde",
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
Object.assign(SP,{
mur:half(`
..k....
...k...
.PP.kk.
PppPWWW
PpyppWk
PppppWW
.PpppWW
..PPPkk
.PppPWW
.Ppy.kk
..PP.WW
.....kk`,0),
div:half(`
...ooo
..oooo
.ooooo
.oosss
.ooskt
.oosss
oo.ssr
o..Sss
..gggg
.sgGgg
s.gggG
s.gGgg
..gggg
..gg.g
..ss..
..ss..`),
par:half(`
..n..n..
..nn.nn.
.N.nnSSS
..nnSWSS
..nNNNNN
..nnnnnn
.nnykknn
.nnyyknN
nnnnnnnn
nNnnkkkk
n.nnwkwk
..nNnnnn
..nnnnnN
.nnnNnnn
nnN.nn.n
n...n...`),
jez:half(`
....PP.
...PPPP
...pppp
..rrrrr
.WWssss
.WWskss
.W.ssSS
.W.sskk
..BBBss
.BBBBBB
sBBBbbB
s.BBbbb
..BBBbb
.BBBBbb
.BBBBBb
.kk.kk.`),
san:half(`
.gg......
ggyg..ggg
rgggGgggg
.ggG.ggyg
..gg.gggg
..Ggggrrr
...gggwgw
G...Ggggg
GG..ggyyy
GGGgggyyy
.GGggggyy
..GggGyyy
..ggggyyy
..gggGgyy
.Wgg.Wggg
.W.W.W.W.`),
klek:half(`
.....PPPPP
...PPPPPPP
..PPPpppPP
..PPkkkkkk
..PWWssssS
..PWWsktss
..PWWsttss
..PWWsssSS
..PPWsskkk
..PPPWskwk
.PPPPPWsss
PPPpPPPPPP
PPpPPPPPPP
PP.PPPpPPP
SS.PPPpPPP
SS.PPPPPPP
yy.PPpPPPP
yyyPPpPPPP
.y.PPPPPpP
..PPPPPPpP
..PPpPPPPP
..PPpPPPPP
.PPPPPPpPP
.PP.PPP.PP
.P..P.P..P`)});
// what stands for the sheaf in the forest: a bush with berries
const ker=half(`
....gg.
..gGggg
.ggggGg
.gGgrgg
ggggggr
gGrgggg
ggggGgg
Ggrgggg
.gggGgg
..GGnnn
....nnn`,0);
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
yyyYyyY`,0);SP.snop=snop;SP.ker=ker;const spOf=ty=>ty=='snop'&&G.map=='hvozd'?ker:SP[ty];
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
srpy:ico((L)=>{L(3,4,7,1,'b');L(7,1,12,3,'w');L(12,3,14,8,'w');L(14,8,11,12,'W');L(4,4,7,2,'W');L(7,2,11,4,'W');L(11,4,13,8,'W');L(11,12,8,15,'r');L(10,12,7,15,'n')}),
hromnice:ico((L,B,D,P)=>{B(5,7,6,8,'w');B(9,7,2,8,'W');B(5,7,2,3,'W');B(7,5,1,2,'k');D(7.5,3,2.2,'y');P(7,2,'w');P(8,3,'o');B(3,14,10,2,'Y')}),
vcely:ico((L,B,D)=>{D(5,5,3.2,'t');D(10,4,3.2,'t');D(8,10,4.6,'y');B(6,6,2,9,'k');B(10,7,2,7,'k');B(3,9,2,2,'k')}),
kohout:ico((L,B,D,P)=>{D(7,10,4.4,'r');D(11,5,2.6,'r');L(2,4,4,10,'G');L(1,6,3,11,'g');L(3,3,5,9,'o');B(9,1,1,2,'R');B(11,0,1,3,'R');B(13,1,1,2,'R');P(12,4,'w');B(14,5,2,1,'y');B(13,7,1,2,'R');L(6,14,6,15,'y');L(9,14,9,15,'y')}),
meluzina:ico((L,B,D)=>{D(7.5,7.5,7,'t');D(8.5,8.5,5,'w');D(8,7,3.4,'T');D(9,8,1.8,'w');L(0,7,4,13,'w');L(15,8,11,2,'w')}),
rukavice:ico((L,B)=>{B(4,5,8,8,'n');for(const x of[4,7,10])B(x,1,2,5,'n');B(1,6,3,4,'n');B(4,12,8,3,'r');B(5,7,1,4,'N');B(8,7,1,4,'N')}),
ruzenec:ico((L,B,D,P)=>{for(let i=0;i<14;i++){const a=i/14*6.283;B(Math.round(7+Math.cos(a)*5.4),Math.round(5+Math.sin(a)*4.6),2,2,i%2?'p':'P')}B(7,10,2,6,'y');B(5,12,6,1,'y')}),
kalendar:ico((L,B)=>{B(2,2,12,13,'w');B(2,2,12,4,'r');for(const y of[8,11])for(const x of[4,7,10])B(x,y,2,2,'B');B(10,11,2,2,'r');B(4,0,1,3,'b');B(11,0,1,3,'b')}),
zastera:ico((L,B)=>{L(5,0,3,6,'N');L(10,0,12,6,'N');B(5,2,6,4,'n');B(3,6,10,9,'n');B(5,9,6,4,'N');B(6,9,1,2,'W');B(9,8,1,3,'b')}),
kolovrat:ico((L,B,D)=>{D(6,7,6,'n');D(6,7,4.4,'S');L(6,2,6,12,'N');L(1,7,11,7,'N');D(6,7,1.4,'k');L(6,13,2,15,'N');L(6,13,14,15,'N');L(13,2,13,14,'n');B(12,1,3,5,'w')}),
srp:ico((L)=>{L(3,2,9,1,'w');L(9,1,13,6,'w');L(13,6,10,12,'W');L(4,3,9,2,'W');L(10,12,8,15,'N');L(12,6,9,12,'W')})};
IC.kohoutL=(()=>{const a=IC.kohout,c=cv(a.width,a.height),x=c.getContext('2d');x.scale(-1,1);x.drawImage(a,-a.width,0);return c})(); // the rooster never runs upside down
const URL_={};for(const k in IC)URL_[k]=IC[k].toDataURL();
const img=k=>`<img src="${URL_[k]}" alt="">`;
const gem=['T','p','r'].map((c,i)=>ico((L,B,D)=>{D(7.5,7.5,1.7+i*.8,c);B(6,6,1,1,'w')}));
/* blood */
const SPL=[];for(let n=0;n<18;n++){const s=n<8?16:n<14?30:52,c=cv(s,s),x=c.getContext('2d'),m=s/2;for(let i=0;i<s*1.6;i++){const a=R()*TAU,d=R()**1.7*m*.92,z=Math.max(1,(1-d/m)*s*.22*R()+1|0);x.fillStyle=pick(['#a50f1b','#8a0c17','#c0121e','#6f0912']);x.fillRect(m+Math.cos(a)*d-z/2|0,m+Math.sin(a)*d*.7-z/2|0,z,z)}SPL.push(c)}
const DG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
const digits=col=>{const c=cv(50,7),x=c.getContext('2d');for(const[q,o]of[['#1a0c10',[[0,1],[2,1],[1,0],[1,2]]],[col,[[1,1]]]]){x.fillStyle=q;DG.forEach((s,d)=>[...s].forEach((b,i)=>{if(b=='1')for(const[a,e]of o)x.fillRect(d*5+i%3+a,(i/3|0)+e,1,1)}))}return c};
const DW=digits('#fff'),DY=digits('#ffd83a'),DR=digits('#ff5a4a');
/* ---------- simulation ---------- */
const{WP,LB,PS,CH,UP,MAPS,LAST,SLOTS,SPD,GB,DT,need,mon,createRun}=RyeSim; // sim.js, shared with the server
const upCost=(k,l)=>Math.round(UP[k][3]*(l+1)**1.5/5)*5,upLvl=()=>Object.values(S.up).reduce((a,b)=>a+b,0),upMax=Object.values(UP).reduce((a,u)=>a+u[2],0);
/* ---------- one sheet with every small picture: thousands of draws from one image are far cheaper than from many ---------- */
const COL=['#c0121e','#e8202c','#4a2c19'],AT0=(()=>{const L=new Set([...Object.values(SP).flatMap(s=>[...s.c,...s.f]),...Object.values(IC),...gem,DW,DY,DR]),W=512,at=[];let x=11,y=1,h=4;
 for(const im of[...L].sort((a,b)=>b.height-a.height)){if(x+im.width+1>W){x=1;y+=h+1;h=0}im.ax=x;im.ay=y;at.push(im);x+=im.width+1;h=Math.max(h,im.height)}
 const c=cv(W,y+h+1),q=c.getContext('2d');COL.forEach((k,i)=>{q.fillStyle=k;q.fillRect(1+i*3,1,2,2)});for(const im of at)q.drawImage(im,im.ax,im.ay);return c})(),
 AT=(()=>{if(typeof OffscreenCanvas=='undefined')return AT0;const o=new OffscreenCanvas(AT0.width,AT0.height);o.getContext('2d').drawImage(AT0,0,0);return o.transferToImageBitmap?.()||AT0})(); // a bitmap draws faster than a canvas
/* ---------- view ---------- */
const C=$('c'),X=C.getContext('2d',{alpha:false});let VW=400,VH=240,SC=3,DPR=1;const VIEW={w:VW,h:VH};
function size(){DPR=devicePixelRatio||1;const w=innerWidth*DPR,h=innerHeight*DPR;SC=Math.max(1,Math.round(Math.sqrt(w*h)/390));VW=C.width=Math.ceil(w/SC);VH=C.height=Math.ceil(h/SC);C.style.width=VW*SC/DPR+'px';C.style.height=VH*SC/DPR+'px';X.imageSmoothingEnabled=false;VIEW.w=VW;VIEW.h=VH}
addEventListener('resize',size);size();
/* ---------- ground chunks keep the blood ---------- */
const CK=256,chunks=new Map();
const night=()=>G.map=='hvozd',tile=(()=>{const c=cv(128,128),x=c.getContext('2d');x.fillStyle='#dcae3d';x.fillRect(0,0,128,128);
 for(let i=0;i<620;i++){x.fillStyle=pick(['#e8c257','#e8c257','#c99730','#d2a236','#f0d070']);const X0=R()*128|0,Y=R()*128|0;x.fillRect(X0,Y,1,2+R()*3|0)}
 for(let y=6;y<128;y+=16)for(let q=0;q<128;q+=3){if(R()<.6){x.fillStyle='#bb8627';x.fillRect(q,y+(R()*3|0),1,2);x.fillStyle='#f3d880';x.fillRect(q,y-1+(R()*2|0),1,1)}}return c})(),
moss=(()=>{const c=cv(128,128),x=c.getContext('2d');x.fillStyle='#54794f';x.fillRect(0,0,128,128);
 for(let i=0;i<900;i++){x.fillStyle=pick(['#5f8757','#4b6f49','#4b6f49','#668f5c','#456645']);x.fillRect(R()*128|0,R()*128|0,1+R()*3|0,1+(R()*1.6|0))}
 for(let i=0;i<46;i++){x.fillStyle=pick(['#7a6a45','#8a7448','#6d5c3e']);const a=R()*126|0,d=R()*126|0;x.fillRect(a,d,2,1);x.fillRect(a+1,d+1,1,1)}return c})(),ground=()=>night()?moss:tile;
function chunk(i,j){const k=i+','+j;let c=chunks.get(k);if(c){return c}
 c=cv(CK,CK);const x=c.getContext('2d');for(let a=0;a<2;a++)for(let b=0;b<2;b++)x.drawImage(ground(),a*128,b*128);
 let s=(i*73856093^j*19349663)>>>0;const q=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
 if(night()){woods(x,q);return keep(k,c,i,j)}
 for(let n=0;n<5;n++){x.fillStyle=q()<.5?'rgba(255,236,150,.16)':'rgba(140,80,10,.12)';const w=30+q()*80|0,X0=q()*(CK-w),Y=q()*200|0;for(let l=0;l<w*.5;l++){const e=Math.sqrt(1-((l/(w*.25)-1)**2))*w/2|0;x.fillRect(X0+w/2-e|0,Y+l,e*2,1)}}
 for(let n=0;n<9;n++){const a=q()*246|0,b=q()*246|0,t=q();if(t<.55){x.fillStyle='#5a7a2c';x.fillRect(a+1,b+2,1,4);x.fillStyle='#3d56b8';x.fillRect(a,b,3,2);x.fillStyle='#7f96ee';x.fillRect(a+1,b,1,1)}
  else if(t<.8){x.fillStyle='rgba(90,40,10,.35)';x.fillRect(a,b+4,8,2);x.fillStyle='#9c8f86';x.fillRect(a,b,7,5);x.fillStyle='#c9bdb1';x.fillRect(a+1,b,5,2)}
  else for(let l=0;l<9;l++){x.fillStyle=l%2?'#c08a28':'#f0cf68';x.fillRect(a+l,b-(q()*6|0),1,9)}}
 return keep(k,c,i,j)}
function keep(k,c,i,j){chunks.set(k,c);if(chunks.size>70)for(const K of chunks.keys()){const[a,b]=K.split(',');if(Math.abs(a-i)>3||Math.abs(b-j)>3){chunks.delete(K);break}}return c}
// forest floor: lighter and darker patches, ferns, mushrooms, roots and stones
function woods(x,q){for(let n=0;n<6;n++){x.fillStyle=q()<.45?'rgba(170,210,130,.10)':'rgba(16,30,40,.16)';const w=40+q()*90|0,X0=q()*(CK-w),Y=q()*190|0;for(let l=0;l<w*.5;l++){const e=Math.sqrt(1-((l/(w*.25)-1)**2))*w/2|0;x.fillRect(X0+w/2-e|0,Y+l,e*2,1)}}
 for(let n=0;n<13;n++){const a=12+q()*226|0,b=12+q()*226|0,t=q();
  if(t<.45)for(const[c,o]of[['#2f5138',1],['#3f6b41',0]]){x.fillStyle=c;for(let l=0;l<8;l++){x.fillRect(a-l,b-(l*(8-l)>>2)+o,1,2);x.fillRect(a+l,b-(l*(8-l)>>2)+o,1,2)}x.fillRect(a,b-5+o,1,6)}
  else if(t<.65){x.fillStyle='rgba(20,30,20,.35)';x.fillRect(a-1,b+4,7,1);x.fillStyle='#e9dcc0';x.fillRect(a+1,b+1,2,4);x.fillStyle='#b5762f';x.fillRect(a-1,b-1,6,2);x.fillRect(a,b-2,4,1);x.fillStyle='#d79a4a';x.fillRect(a,b-1,2,1)}
  else if(t<.82){let X1=a,Y1=b;for(let l=0;l<22;l++){x.fillStyle='#3d3226';x.fillRect(X1,Y1+1,2,2);x.fillStyle='#6b5639';x.fillRect(X1,Y1,2,1);X1+=1;if(q()<.4)Y1+=q()<.5?1:-1}}
  else{x.fillStyle='rgba(16,24,24,.4)';x.fillRect(a,b+4,9,2);x.fillStyle='#6f7d80';x.fillRect(a,b,8,5);x.fillStyle='#8f9c9c';x.fillRect(a+1,b,5,2);x.fillStyle='#5f8757';x.fillRect(a,b,3,1)}}}
function stamp(im,x,y,al=1){const w=im.width,h=im.height,l=x-w/2|0,t=y-h/2|0;for(let i=Math.floor(l/CK);i<=Math.floor((l+w)/CK);i++)for(let j=Math.floor(t/CK);j<=Math.floor((t+h)/CK);j++){const c=chunks.get(i+','+j);if(c){const g=c.getContext('2d');g.globalAlpha=al;g.drawImage(im,l-i*CK,t-j*CK)}}}
let dq=0;function dry(){const a=Math.floor(G.cx/CK),b=Math.floor(G.cy/CK);dq=(dq+1)%25;const c=chunks.get((a-2+dq%5)+','+(b-2+(dq/5|0)));if(!c)return;const x=c.getContext('2d');x.globalAlpha=.16;for(let i=0;i<4;i++)x.drawImage(ground(),(i&1)*128,(i>>1)*128)}
const tmp=cv(24,24),tx=tmp.getContext('2d');
/* ---------- state ----------
 run: the simulation, G: its state, G.pl: its heroes, V: effects that only this screen sees,
 duo: null, or the hero and device of both players when two play on this screen */
let run=null,G=null,V=null,duo=null,net=null,demo=true,paused=false,shake=0,slow=0,lastSnd=0,capF=1;
// me: the hero of this screen; online means that the server runs the game
const online=()=>!!net?.on,me=()=>G.pl[online()?net.i:0];
const am=h=>h?h.amT>0:online()?me().amT>0:G.pl.some(h=>h.amT>0),who2=h=>h.name||`${t_('Hráč')} ${h.i+1}`,esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),OPTS={get auto(){return S.o.auto},get bonus(){return GB[S.o.sp]}};
function newRun(ch,isDemo,seed=R()*4294967296){demo=isDemo;chunks.clear();V={pt:[],gb:[],nm:[],fx:[],ghost:[],k0:0,slowAt:0};
 run=createRun({heroes:(duo&&!demo?duo:[{ch}]).map(p=>({ch:p.ch,up:S.up,pool:S.un})),map:S.map,demo,seed,view:VIEW,opt:OPTS,on:ON});G=run.G;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)chunk(i,j);hud(1)}
/* ---------- effects: what the screen, speakers and controller do about it ---------- */
function num(x,y,v,c){if(!S.o.num||V.nm.length>70)return;V.nm.push({x:x+rr(-4,4),y,v:Math.round(v),c,t:.55})}
function blood(x,y,n,kx,ky){const g=S.o.gore;if(!g)n=n/3|0;for(;n>0;n--){if(V.pt.length>520)return;const a=R()*TAU,s=rr(10,75);V.pt.push({x,y,z:rr(3,10),vx:Math.cos(a)*s+kx*.5,vy:Math.sin(a)*s*.7+ky*.5,vz:rr(30,110),c:R()<.6?'#c0121e':'#e8202c',s:R()<.3?2:1})}}
const ON={
hit(e,d,c,kx,ky){num(e.x,e.y-spOf(e.ty).h*e.sc*.6,d,c?1:0);if(e.hp>0&&!e.prop&&R()<.35&&V.pt.length<420)blood(e.x,e.y-6,2,kx,ky)},
smash(){sfx('hit')},
die(e,kx,ky){const big=e.sc>1,g=S.o.gore;
 blood(e.x,e.y-6,big?60:7,kx,ky);stamp(SPL[big?14+R()*4|0:g?(R()*14|0):(R()*8|0)],e.x+kx*.05,e.y+ky*.05,g?.62:.4);if(big)for(let i=0;i<8;i++)stamp(SPL[8+R()*10|0],e.x+rr(-30,30),e.y+rr(-24,24));
 if(g){const s=spOf(e.ty),n=big?12:3;for(let i=0;i<n&&V.gb.length<220;i++){const w=s.w/2|0,h=s.h/3|0,a=R()*TAU,v=rr(20,90)*(big?1.6:1);V.gb.push({s,sx:(R()*2|0)*w,sy:(R()*3|0)*h,w,h,x:e.x,y:e.y,z:6,vx:Math.cos(a)*v+kx*.7,vy:Math.sin(a)*v*.7+ky*.7,vz:rr(60,150),r:0,vr:rr(-14,14)})}}
 if(big){shake=8;sfx('big')}else sfx('kill');if(e.boss){slow=.9;rumble(600,1,.8)}},
amok(h){V.ghost=V.ghost.filter(g=>g[3]!=h.i);if(online()&&h!=me())return;slow=Math.max(slow,.45);fxShock=0;msg(t_('Amok!'));rumble(350,.8,.6,h);sfx('amok');shake=6},
hurt(d,h){if(!online()||h==me()){rumble(90,.25,.5,h);shake=Math.max(shake,3);sfx('hurt')}blood(h.x,h.y-8,3,0,0);num(h.x,h.y-24,d,2)},
wind(){msg(t_('Druhý dech'))},
dead(h){slow=1;stamp(SPL[16],h.x,h.y);blood(h.x,h.y,80,0,0);sfx('big')},
down(h){slow=.5;shake=6;stamp(SPL[15],h.x,h.y);blood(h.x,h.y,50,0,0);sfx('big');rumble(500,1,1,h);msg(`${who2(h)} ${t_('padl')}`)},
up(h){sfx('level');online()?toast(`${who2(h)} ${t_('je zpátky')}`):note(h,t_('je zpátky'))},
nova(x,y,r){V.fx.push({k:'nova',x,y,r,t:.35,T:.35})},
slash(a,r,arc,h,by){V.fx.push({k:'slash',h:by,a,r,arc,t:.2,T:.2});if(h)shake=Math.max(shake,1.2);sfx('swing')},
bolt(x,y){V.fx.push({k:'bolt',x,y,t:.18,T:.18,s:R()*99|0});stamp(SPL[R()*8|0],x,y,.5);sfx('bolt')},
bell(){sfx('bell')},gem(){sfx('gem')},pick(){sfx('pick')},
boss(e){msg(t_(e.boss));sfx('boss');hud(1)},
inv(){if(run)hud(1)},
auto(c,h){sfx('level');const s=`${t_(c[1]?WP[c[0]].n:PS[c[0]][0])}, ${t_('úroveň')} ${c[2]+1}`;duo?note(h,s):toast(s)},
level(d,h){sfx('level');if(online())return;if(duo){pickAt[h.i]=0;deal(h);return}cards(d);show('lvl')},
chest(res,ev,auto,h){sfx('level');hud(1);const L=ev?[[ev,t_(WP[ev].en),t_('Vyvinuto'),t_(WP[ev].ed)]]:res.map(x=>[x[0],t_(x[1]?WP[x[0]].n:PS[x[0]][0]),t_('Úroveň')+' '+(x[2]+1),desc(x)]);if(ev)msg(t_(WP[ev].en)+'!');
 if(duo||online()||auto||!L.length){const s=t_('Truhla')+': '+(L.length?L.map(r=>r[1]).join(', '):t_('groše'));duo?note(h,s):toast(s);return}
 $('lt').textContent=t_(ev?'Zbraň se proměnila':'Truhla');$('cards').innerHTML=L.map((r,i)=>`<button id="k${i}">${img(r[0])}<b class="t">${r[1]}</b><em>${r[2]}</em><span>${r[3]}</span></button>`).join('');$('cards').onclick=e=>{if(e.target.closest('button'))next()};$('rr').hidden=true;$('sk').hidden=true;show('lvl')},
end(win){finish(win)}};
// one step of the simulation and of the effects that go with it
function step(){G.cap=capF;const over=G.over;run.step(demo?null:duo?duo.map((p,i)=>ctl(p.dev,G.pl[i])):move());const t=G.tick;
 if(!over)trail(t);
 if(!over&&t%20==0)dry();fly(DT)}
function trail(t){if(demo)return;if(t%4==0)for(const h of G.pl)if(am(h)){V.ghost.push([h.x,h.y,h.mv?(G.t*9|0)&1:0,h.i]);const o=V.ghost.filter(g=>g[3]==h.i);if(o.length>7)V.ghost.splice(V.ghost.indexOf(o[0]),1)}if(am()){if(t%32==0){sfx('heart');fxBeat=1}
  if(t%12==0){if(G.kills-V.k0>45&&G.t>V.slowAt){slow=Math.max(slow,.12);V.slowAt=G.t+1.4;shake=Math.max(shake,5)}V.k0=G.kills}}}
function fly(dt){const g=V;for(const p of g.pt){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vz-=340*dt;p.z+=p.vz*dt;if(p.z<=0){p.d=1;const c=chunks.get(Math.floor(p.x/CK)+','+Math.floor(p.y/CK));if(c){const x=c.getContext('2d');x.globalAlpha=.9;x.fillStyle='#8a0c17';x.fillRect((p.x%CK+CK)%CK|0,(p.y%CK+CK)%CK|0,p.s+1,p.s)}}}g.pt=g.pt.filter(p=>!p.d);
 for(const b of g.gb){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vz-=340*dt;b.z+=b.vz*dt;b.r+=b.vr*dt;if(b.z<=0){b.d=1;tx.clearRect(0,0,24,24);tx.save();tx.translate(12,12);tx.rotate(b.r);tx.drawImage(b.s.c[0],b.sx,b.sy,b.w,b.h,-b.w/2|0,-b.h/2|0,b.w,b.h);tx.restore();stamp(SPL[R()*8|0],b.x,b.y,.8);stamp(tmp,b.x,b.y,.95)}}g.gb=g.gb.filter(b=>!b.d);
 for(const n of g.nm){n.t-=dt;n.y-=26*dt}g.nm=g.nm.filter(n=>n.t>0);for(const f of g.fx)f.t-=dt;g.fx=g.fx.filter(f=>f.t>0)}
/* ---------- input ---------- */
const K={},ptr=new Map();let padMove=[0,0],mouse=null,pad0=[],dev='mouse'; // dev: the input used last drives the hero
const editable=()=>document.querySelector('.ov:not([hidden])');
addEventListener('keydown',e=>{if(/TEXTAREA|INPUT/.test(e.target.tagName))return;if((duo||online())&&!demo&&!editable()&&cardKey(e))return;const o=editable();if(o){if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.code)){e.preventDefault();nav(e.code=='ArrowRight'?1:e.code=='ArrowLeft'?-1:0,e.code=='ArrowDown'?1:e.code=='ArrowUp'?-1:0)}if(o.id=='lvl'&&/^Digit[1-4]$/.test(e.code))$('cards').children[e.code[5]-1]?.click();if(o.id=='pause'&&(e.code=='Escape'||e.code=='KeyP')&&!e.repeat)closePause();return}
 K[e.code]=1;if(/^(Arrow|Key[WASD])/.test(e.code)&&dev!='keys'){dev='keys';hints()}if(/^Arrow|Space/.test(e.code))e.preventDefault();if(/^Digit[1-6]$/.test(e.code))setSpd(e.code[5]-1);if((e.code=='Escape'||e.code=='KeyP')&&!e.repeat)openPause()});
addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',()=>{for(const k in K)K[k]=0;ptr.clear();if(!demo&&!online()&&!editable()&&!G.over)openPause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!demo&&!online()&&!editable()&&!G.over)openPause()});
C.addEventListener('pointerdown',e=>{audio();try{C.setPointerCapture(e.pointerId)}catch{}ptr.set(e.pointerId,{x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,m:e.pointerType=='mouse'})});
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){if(!mouse||Math.hypot(e.clientX-mouse[0],e.clientY-mouse[1])>(dev=='pad'?8:2)||dev=='mouse'){mouse=[e.clientX,e.clientY];if(dev!='mouse'){dev='mouse';hints()}}}});
C.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'){mouse=[e.clientX,e.clientY];dev='mouse'}else dev='touch'});
C.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(p){p.x=e.clientX;p.y=e.clientY}});
for(const t of['pointerup','pointercancel'])C.addEventListener(t,e=>ptr.delete(e.pointerId));
C.addEventListener('contextmenu',e=>e.preventDefault());
const stick=p=>{let x=p.x-p.x0,y=p.y-p.y0;const d=Math.hypot(x,y);if(d>56){p.x0=p.x-x/d*56;p.y0=p.y-y/d*56}return d<8?[0,0]:[x/Math.max(d,30),y/Math.max(d,30)]};
const mdir=(h=me())=>[mouse[0]*DPR/SC-VW/2-h.x+G.cx,mouse[1]*DPR/SC-VH/2+2-h.y+G.cy]; // world pixels from the hero's body to the cursor
function move(){let x=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+padMove[0],y=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0)+padMove[1];let aim=padAim;const P=[...ptr.values()];
 if(P[0]){if(!P[0].m){const s=stick(P[0]);x+=s[0];y+=s[1]}}
 if(mouse&&dev=='mouse'&&(S.o.follow||P[0]?.m)){const[a,b]=mdir(),d=Math.hypot(a,b);if(d>7){const f=Math.min(1,(d-4)/14);x=a/d*f;y=b/d*f}}
 if(P[1]&&!P[1].m){const s=stick(P[1]);if(s[0]||s[1])aim=s}
 if(!aim&&S.o.mouse&&mouse&&dev!='touch'&&dev!='pad')aim=mdir();return{x,y,aim}}
let padAim=null;
/* ---------- two players: each one has a device of their own ----------
 a device is 'wasd', 'arr', 'mouse' or 'p' + the index of a controller */
const KEYS={wasd:['KeyW','KeyA','KeyS','KeyD'],arr:['ArrowUp','ArrowLeft','ArrowDown','ArrowRight']};
const CARD={wasd:{KeyQ:'-',KeyE:'+',KeyF:'ok',KeyR:'re',KeyX:'skip'},arr:{KeyK:'-',KeyL:'+',Enter:'ok',NumpadEnter:'ok',KeyM:'re',KeyN:'skip'}};
let padSt={},padWas={};const pickAt=[0,0];
function ctl(d,h){if(KEYS[d]){const[u,l,w,r]=KEYS[d].map(k=>K[k]?1:0);return{x:r-l,y:w-u,aim:null}}
 if(d=='mouse'){let x=0,y=0;if(!mouse)return{x,y,aim:null};const[a,b]=mdir(h),q=Math.hypot(a,b);if(q>7&&(S.o.follow||[...ptr.values()][0]?.m)){const f=Math.min(1,(q-4)/14);x=a/q*f;y=b/q*f}return{x,y,aim:S.o.mouse?[a,b]:null}}
 const s=padSt[d.slice(1)];if(!s)return null;const{a,b}=s,m=dz(a[0],a[1]),r=dz(a[2],a[3]);if(!h.offer){m[0]+=(b[15]?1:0)-(b[14]?1:0);m[1]+=(b[13]?1:0)-(b[12]?1:0)}return{x:m[0],y:m[1],aim:r[0]||r[1]?r:null}}
function cardKey(e){if(online()){const n=/^Digit([1-4])$/.exec(e.code),a=CARD.wasd[e.code];if(!me().offer||!n&&!a)return!!n;if(!e.repeat){if(n){if(!me().offer[n[1]-1])return true;pickAt[0]=n[1]-1}cardDo(0,n?'ok':a)}return true}
 for(const[i,p]of duo.entries()){const a=CARD[p.dev]?.[e.code];if(a){e.preventDefault();if(!e.repeat)cardDo(i,a);return true}}return false}
function cardDo(i,a){const h=online()?me():G.pl[i],o=h.offer;if(!o)return;if(a=='+'||a=='-')pickAt[i]=(pickAt[i]+(a=='+'?1:o.length-1))%o.length;else if(a=='ok'){if(run.choose(pickAt[i],i))sfx('pick')}else if(a=='re'){if(run.reroll(i))pickAt[i]=0}else run.skip(i);deal(h)}
function duoPads(L){for(const[i,p]of duo.entries()){if(p.dev[0]!='p')continue;const k=p.dev.slice(1),s=padSt[k];if(!s)continue;const w=padWas[k]||[],dn=j=>s.b[j]&&!w[j];
  if(dn(9)||dn(17)){pad=L.find(g=>g.index==k);padNm=padName(pad);dev='pad';openPause();return}
  if(dn(4))setSpd(S.o.sp-1);if(dn(5))setSpd(S.o.sp+1);if(dn(14))cardDo(i,'-');if(dn(15))cardDo(i,'+');if(dn(0))cardDo(i,'ok');if(dn(2))cardDo(i,'re');if(dn(3))cardDo(i,'skip')}}
const dz=(x,y)=>{const d=Math.hypot(x,y);if(d<.18)return[0,0];const f=Math.min(1,(d-.18)/.72)/d;return[x*f,y*f]};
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
const glyph=(g=pad)=>g&&!isPS(g)?{ok:'A',back:'B',re:'X',skip:'Y',l:'LB',r:'RB',st:'Start'}:{ok:'✕',back:'○',re:'□',skip:'△',l:'L1',r:'R1',st:'Options'};
function hints(){const y=glyph(),on=dev=='pad'&&pad;document.body.classList.toggle('pad',!!on);
 $('ph').textContent=on?`${y.ok} ${t_('vybrat')}   ${y.back} ${t_('zpět')}`:'';$('lh').textContent=on?`◀ ▶ ${t_('vybrat')}   ${y.ok} ${t_('vzít')}   ${y.re} ${t_('přehodit')}   ${y.skip} ${t_('přeskočit')}`:'';$('sh').textContent=on?`${y.l}  ${y.r}`:'';
 $('pl').textContent=pad?`${t_(padNm)}: ${t_('připojeno. Pohni páčkou, tečky se pohnou s ní.')}`:t_('Ovladač nevidím. Připoj ho přes USB nebo Bluetooth a stiskni na něm libovolné tlačítko.');$('pv').hidden=!pad}
function rumble(ms,strong,weak,h){if(!S.o.vib||demo)return;if(duo){for(const[i,p]of duo.entries())if(p.dev[0]=='p'&&(!h||h.i==i))buzz([...navigator.getGamepads()][p.dev.slice(1)],ms,strong,weak);return}if(pad&&dev=='pad')buzz(pad,ms,strong,weak)}
function buzz(pad,ms,strong,weak){try{pad.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:strong,weakMagnitude:weak})?.catch?.(()=>{})}catch{}}
addEventListener('gamepadconnected',e=>{toast(t_(padName(e.gamepad))+' '+t_('připojen'))});
addEventListener('gamepaddisconnected',e=>{if(duo&&!demo&&duo.some(p=>p.dev=='p'+e.gamepad.index)){if(!editable()&&!G.over)openPause();toast(t_('Ovladač se odpojil'));return}if(pad&&e.gamepad.index==pad.index){pad=null;hints();if(!demo&&!editable()&&!G.over){openPause();toast(t_('Ovladač se odpojil'))}}});
function pads(){let L=[];try{L=[...navigator.getGamepads()].filter(p=>p&&p.connected)}catch{}
 padWas=Object.fromEntries(Object.entries(padSt).map(([k,s])=>[k,s.b]));padSt=Object.fromEntries(L.map(p=>[p.index,norm(p)]));
 if(duo&&!demo&&!editable()){duoPads(L);return}if(!$('duo').hidden&&lobbyPads!=L.map(p=>p.index).join())lobby();
 // with several devices, take the one being used
 const g=L.find(p=>{const n=norm(p);return n.b.some(Boolean)||Math.hypot(n.a[0],n.a[1])>.4||Math.hypot(n.a[2],n.a[3])>.4})||L.find(p=>pad&&p.index==pad.index)||L[0];
 if(!g){padMove=[0,0];padAim=null;pad0=[];if(pad){pad=null;hints()}return}
 const nw=!pad||pad.index!=g.index;pad=g;if(nw){padNm=padName(g);hints()}
 const{a,b}=norm(g),dn=i=>b[i]&&!pad0[i];
 padMove=dz(a[0],a[1]);const cardsUp=online()&&!editable()&&me().offer;if(b[14]&&!cardsUp)padMove[0]-=1;if(b[15]&&!cardsUp)padMove[0]+=1;if(b[12])padMove[1]-=1;if(b[13])padMove[1]+=1;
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
 else{if(cardsUp)for(const[j,a]of[[14,'-'],[15,'+'],[0,'ok'],[2,'re'],[3,'skip']])if(dn(j))cardDo(0,a);if(dn(9)||dn(17))openPause();if(dn(4))setSpd(S.o.sp-1);if(dn(5))setSpd(S.o.sp+1)}pad0=b}
// move the selection to the nearest button in the given direction
function nav(dx,dy){const o=editable();if(!o)return;const B=[...o.querySelectorAll('button:not(:disabled)')].filter(e=>e.offsetParent),f=document.activeElement;if(!B.includes(f)){B[0]?.focus();return}
 const c=e=>{const q=e.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2]},[x,y]=c(f);let best=null,m=1e9;
 for(const e of B){if(e==f)continue;const[u,v]=c(e),al=(u-x)*dx+(v-y)*dy,ac=Math.abs((u-x)*dy)+Math.abs((v-y)*dx);if(al<20||dx&&ac>al)continue;const k=al+ac*2.5;if(k<m){m=k;best=e}}
 if(best){best.focus();best.scrollIntoView({block:'nearest'});if(dev=='pad')rumble(25,0,.25)}else if(dy)o.scrollBy(0,dy*140)}
/* ---------- drawing ---------- */
/* The horde goes to the graphics card in one piece: between BT.begin() and BT.end() sprites are only collected, then drawn
 by one WebGL call and laid over the field. Without WebGL everything is drawn one by one, with the same result. */
const BT=(()=>{const c=cv(1,1),N=8192,V=new Float32Array(N*16);let gl=null,n=0,loc,dead=false;
 try{gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});if(!gl)return{on:false,begin(){},end(){}};
  const p=gl.createProgram();for(const[t,q]of[[gl.VERTEX_SHADER,'attribute vec4 a;varying vec2 u;uniform vec4 k;void main(){u=a.zw*k.zw;gl_Position=vec4(a.x*k.x-1.,1.-a.y*k.y,0.,1.);}'],[gl.FRAGMENT_SHADER,'precision mediump float;varying highp vec2 u;uniform sampler2D s;void main(){gl_FragColor=texture2D(s,u);}']]){const o=gl.createShader(t);gl.shaderSource(o,q);gl.compileShader(o);gl.attachShader(p,o)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);loc=gl.getUniformLocation(p,'k');
  const I=new Uint16Array(N*6);for(let i=0;i<N;i++)I.set([0,1,2,2,1,3].map(k=>i*4+k),i*6);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,V.byteLength,gl.DYNAMIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,4,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,AT0);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);c.addEventListener('webglcontextlost',()=>{dead=true})}catch(e){console.warn('Sprite batch off:',e.message);return{on:false,begin(){},end(){}}}
 const flush=()=>{if(n){gl.bufferSubData(gl.ARRAY_BUFFER,0,V.subarray(0,n*16));gl.drawElements(gl.TRIANGLES,n*6,gl.UNSIGNED_SHORT,0);n=0}};
 return{on:false,
 begin(){if(dead)return;if(c.width!=VW||c.height!=VH){c.width=VW;c.height=VH}gl.viewport(0,0,VW,VH);gl.uniform4f(loc,2/VW,2/VH,1/AT0.width,1/AT0.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);n=0;this.on=true},
 end(){if(!this.on)return;flush();this.on=false;X.drawImage(c,0,0)},
 // picture (sx,sy,sw,sh) of the sheet into (x,y,w,h), turned by the cosine and sine c,s around (ox,oy)
 add(sx,sy,sw,sh,x,y,w,h,c=1,s=0,ox=0,oy=0){if(n==N)flush();let o=n++*16;for(let k=0;k<4;k++){const r=k&1,b=k>>1,a=r?x+w:x,d=b?y+h:y;V[o++]=ox+a*c-d*s;V[o++]=oy+a*s+d*c;V[o++]=r?sx+sw:sx;V[o++]=b?sy+sh:sy}}}})();
// one piece of the sheet, straight or turned; im must be on the sheet AT
function piece(sx,sy,sw,sh,x,y,w,h){BT.on?BT.add(sx,sy,sw,sh,x,y,w,h):X.drawImage(AT,sx,sy,sw,sh,x,y,w,h)}
function turned(sx,sy,sw,sh,x,y,w,h,c,s,ox,oy){if(BT.on)BT.add(sx,sy,sw,sh,x,y,w,h,c,s,ox,oy);else{X.setTransform(c,s,-s,c,ox,oy);X.drawImage(AT,sx,sy,sw,sh,x,y,w,h);X.setTransform(1,0,0,1,0,0)}}
const put=(im,x,y,w=im.width,h=im.height)=>piece(im.ax,im.ay,im.width,im.height,x,y,w,h);
const spr=(im,x,y,rot,sc=1)=>turned(im.ax,im.ay,im.width,im.height,-im.width/2,-im.height/2,im.width,im.height,Math.cos(rot)*sc,Math.sin(rot)*sc,x|0,y|0);
function digitsDraw(n,x,y){const s=''+n.v,im=n.c==1?DY:n.c?DR:DW,w=s.length*4;for(let i=0;i<s.length;i++)X.drawImage(AT,im.ax+s[i]*5,im.ay,5,7,(x-w/2+i*4)|0,y|0,5,7)}
const seen=[]; // enemies on screen, kept between frames
function draw(real){const g=G,sh=calm?0:shake;let cx=g.cx-VW/2+(demo&&innerWidth>800?-VW*.2:0)+rr(-sh,sh)*.6|0,cy=g.cy-8-VH/2+rr(-sh,sh)*.6|0;shake=Math.max(0,shake-real*22);
 X.globalAlpha=1;for(let i=Math.floor(cx/CK);i<=Math.floor((cx+VW)/CK);i++)for(let j=Math.floor(cy/CK);j<=Math.floor((cy+VH)/CK);j++)X.drawImage(chunk(i,j),i*CK-cx,j*CK-cy);
 for(const p of g.pool){const x=p.x-cx|0,y=p.y-cy|0,r=p.r;X.globalAlpha=Math.min(1,p.t*2);for(let i=-r|0;i<r;i+=2){const L=Math.sqrt(r*r-i*i)|0;X.fillStyle='#2b1118';X.fillRect(x-L,y+i*.62|0,L*2,2)}for(let i=0;i<r*.6;i++){const a=i*2.4,d=Math.sqrt(i/(r*.6))*r*.85,h=2+((g.tick*.35+i*5)%6);X.fillStyle=i%3?'#f0762a':'#ffd83a';X.fillRect(x+Math.cos(a)*d|0,y+Math.sin(a)*d*.62-h|0,2,h)}}X.globalAlpha=1;
 BT.begin();
 for(const m of g.gm){const x=m.x-cx,y=m.y-cy;if(x>-8&&y>-8&&x<VW+8&&y<VH+8)put(gem[m.v<4?0:m.v<15?1:2],x-9|0,y-9|0)}
 for(const k of g.pk){const y=Math.sin(g.tick*.1)*1.5;put(IC[k.t],k.x-cx-9|0,k.y-cy-12+y|0);}
 const L=seen;L.length=0;for(const e of g.E){const x=e.x-cx,y=e.y-cy,m=16*e.sc;if(x>-m&&x<VW+m&&y>-4&&y<VH+m*2)L.push(e)}L.sort((a,b)=>a.y-b.y);
 const wf=g.t*7;for(const e of L){const x=e.x-cx,y=e.y-cy,f=(wf+e.ph|0)&1,im=spOf(e.ty)[e.fl>0?'f':'c'][f],w=im.width,h=im.height;if(e.sc==1){const bob=e.ty=='blu'||e.ty=='mur'?Math.sin(g.t*4+e.ph)*3-4:0;put(im,x-w/2|0,y-h+3+bob|0)}else{put(im,x-w*e.sc/2|0,y-h*e.sc+3*e.sc|0,w*e.sc|0,h*e.sc|0)}}
 for(const b of V.gb){const x=b.x-cx|0,y=b.y-b.z-cy|0;const c=Math.cos(b.r),s=Math.sin(b.r),im=b.s.c[0];turned(im.ax+b.sx,im.ay+b.sy,b.w,b.h,-b.w/2|0,-b.h/2|0,b.w,b.h,c,s,x,y)}
 for(const p of V.pt)piece(p.c==COL[0]?1:4,1,p.s,p.s,p.x-cx|0,p.y-p.z-cy|0,p.s,p.s);
 for(const h of g.pl)if(h.W.cepy&&!h.down){const s=run.wst(h,'cepy'),ev=h.ev.cepy,n=s.n+(ev?2:0);(ev?[s.r,s.r*1.75]:[s.r]).forEach((r,q)=>{for(let i=0;i<n;i++){const a=(q?-1:1)*h.orb+i*TAU/n;const x=h.x+Math.cos(a)*r*h.m.ar-cx,y=h.y-6+Math.sin(a)*r*h.m.ar-cy;if(!q)for(let t=.25;t<1;t+=.15)piece(7,1,2,2,h.x-cx+Math.cos(a)*r*h.m.ar*t|0,h.y-6-cy+Math.sin(a)*r*h.m.ar*t|0,2,2);spr(IC.cepy,x,y,h.orb*2,h.m.ar*(ev?1.15:.95))}})}
 for(const p of g.pr)p.k=='kohout'?spr(IC[Math.cos(p.rot)<0?'kohoutL':'kohout'],p.x-cx,p.y-cy-5-Math.abs(Math.sin(g.t*14+p.id))*4,0,p.sc):spr(IC[p.k],p.x-cx,p.y-cy,p.k=='hromnice'?0:p.k=='vcely'?Math.sin(g.t*20+p.id)*.5:p.rot,p.sc);
 BT.end();
 for(const h of[...g.pl].sort((a,b)=>b.down-a.down||a.y-b.y))hero(h,h.x-cx,h.y-cy);
 for(const b of g.eb){const x=b.x-cx,y=b.y-cy;if(b.k)spr(IC.srp,x,y,g.t*14);else{X.fillStyle='#1a0c10';X.fillRect(x-4|0,y-3|0,8,6);X.fillRect(x-3|0,y-4|0,6,8);X.fillStyle='#2ea69f';X.fillRect(x-3|0,y-3|0,6,6);X.fillStyle='#8ff0e8';X.fillRect(x-2|0,y-2|0,2,2)}}
 for(const f of V.fx){const q=f.t/f.T;if(f.k=='slash'){const x=f.h.x-cx,y=f.h.y-6-cy,pr=1-q;for(let i=0;i<3;i++){X.beginPath();const a0=f.a-f.arc,a1=f.a-f.arc+f.arc*2*Math.min(1,pr*1.6);X.arc(x,y,f.r-i*4,Math.max(a0,a1-1.9),a1);X.lineWidth=[7,4,2][i]*(.4+q*.8);X.strokeStyle=['#1a0c10','#fff','#ff8b8b'][i];X.globalAlpha=Math.min(1,q*2);X.stroke()}X.globalAlpha=1}
  else if(f.k=='nova'){for(const[c,w]of[['#1a0c10',7],['#fff3c4',4]]){X.beginPath();X.arc(f.x-cx,f.y-cy,f.r*(1-q*q),0,TAU);X.lineWidth=w*q+1;X.strokeStyle=c;X.stroke()}}
  else{let x=f.x-cx,y=f.y-cy;const P=[[x,y]];let s=f.s;for(let i=1;i<9;i++){s=(s*97+31)%101;P.push([x+(s-50)*.22,y-i*26])}for(const[c,w]of[['#1a0c10',6],['#ffd83a',4],['#fff',2]]){X.strokeStyle=c;X.lineWidth=w*q+.5;X.beginPath();P.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.stroke()}}}
 for(const n of V.nm)digitsDraw(n,n.x-cx,n.y-cy);
 /* heat rises towards noon, red edge in amok and near death */
 const I=me(),lo=!demo&&!duo&&!I.down&&I.hp<I.m.hp*.3,h=cl((g.t-540)/180,0,1);if((h||night())&&!demo){X.fillStyle=night()?`rgba(14,16,58,${.16+h*.2})`:`rgba(255,250,215,${h*.2})`;X.fillRect(0,0,VW,VH)}
 if((am()&&!fxOn())||lo||!duo&&I.fl>0){const a=am()&&!fxOn()?.55:.4+Math.sin(g.t*8)*.12,q=X.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.42,VW/2,VH/2,Math.hypot(VW,VH)*.52);q.addColorStop(0,'rgba(180,0,16,0)');q.addColorStop(1,`rgba(180,0,16,${a})`);X.fillStyle=q;X.fillRect(0,0,VW,VH)}
 if(!demo&&!paused&&!g.over&&mouse&&(duo?duo.some(p=>p.dev=='mouse'):dev=='mouse')){const x=mouse[0]*DPR/SC|0,y=mouse[1]*DPR/SC|0;for(const[c,o]of[['#1a0c10',1],['#fff',0]]){X.fillStyle=c;for(const[a,b]of[[-6,0],[4,0]]){X.fillRect(x+a-o,y-o,3+o*2,1+o*2);X.fillRect(x-o,y+a-o,1+o*2,3+o*2)}}}
 const P=[...ptr.values()].filter(p=>!p.m);if(!demo)for(const p of P){const k=DPR/SC;X.globalAlpha=.6;X.lineWidth=2;X.strokeStyle='#1a0c10';X.beginPath();X.arc(p.x0*k,p.y0*k,56*k,0,TAU);X.stroke();X.fillStyle='#d3131f';X.beginPath();X.arc(p.x*k,p.y*k,20*k,0,TAU);X.fill();X.globalAlpha=1}}
const redOf=im=>{if(im.red)return im.red;const c=cv(im.width,im.height),q=c.getContext('2d');q.drawImage(im,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#e0101e';q.fillRect(0,0,99,99);return im.red=c};
const PC=['#fff','#6fb4ff','#ffb14a','#7be07b'],PD=PC.map(digits);
function hero(h,x,y){if(G.over)return;const s=SP[CH[h.ch][1]],f=h.mv?(G.t*9|0)&1:0,tag=(a,b)=>{if(duo)X.drawImage(PD[h.i],(h.i+1)*5,0,5,7,a-2|0,b|0,5,7)};
 if(h.gone)return;if(h.down){const u=Math.min(1,h.rev/RyeSim.REV),a=cl(x,16,VW-16),b=cl(y,26,VH-16),off=a!=x||b!=y;X.globalAlpha=.85;
  if(off){X.fillStyle='#1a0c10';X.fillRect(a-9|0,b-9|0,18,18);X.fillStyle='#d3131f';X.fillRect(a-7|0,b-7|0,14,14)}else spr(s.c[0],a,b-4,PI/2);
  X.globalAlpha=1;X.lineWidth=3;for(const[c,e]of[['#1a0c10',1],[PC[h.i],u]])if(e){X.strokeStyle=c;X.beginPath();X.ellipse(a,b,off?14:26,off?14:11,0,-PI/2,-PI/2+TAU*e);X.stroke()}tag(a,off?b-3:b-26);return}
 // a partner out of view: an arrowhead at the edge of the screen shows where they are
 if(online()&&(x<-6||y<-2||x>VW+6||y>VH+20)){const a=cl(x,12,VW-12),c=cl(y,22,VH-14),r=Math.atan2(y-c,x-a);X.save();X.translate(a,c);X.rotate(r);for(const[q,s]of[['#1a0c10',9],[PC[h.i],6]]){X.fillStyle=q;X.beginPath();X.moveTo(s+2,0);X.lineTo(-s*.7,-s);X.lineTo(-s*.7,s);X.fill()}X.restore();tag(a-Math.cos(r)*16,c-3-Math.sin(r)*16);return}
 if(am(h))V.ghost.filter(g=>g[3]==h.i).forEach(([a,b,q],i)=>{const im=redOf(s.f[q]);X.globalAlpha=.1+i*.07;X.drawImage(im,x+a-h.x-im.width/2|0,y+b-h.y-im.height+3|0)});X.globalAlpha=1;
X.lineWidth=1.5;X.strokeStyle=am(h)?'#d3131f':PC[h.i];X.beginPath();X.ellipse(x,y+1,12,5,0,0,TAU);X.stroke();if(h.inv>0&&(G.tick>>2)&1)return;
 const im=h.fl>0?s.f[f]:s.c[f];put(im,x-im.width/2|0,y-im.height+3-(h.mv?f:0)|0);tag(x,y-im.height-6);
 const a=run.aimA(h),w=IC[CH[h.ch][2]]||IC.kosa;X.save();X.translate(x+(Math.cos(a)<0?-9:9)|0,y-10|0);if(Math.cos(a)<0)X.scale(-1,1);put(w,-9,-11);X.restore();
 if(!demo){X.fillStyle='#1a0c10';X.fillRect(x-13|0,y+7|0,26,duo||online()?8:5);X.fillStyle='#d3131f';X.fillRect(x-12|0,y+8|0,24*h.hp/h.m.hp|0,3);if(duo||online()){X.fillStyle='#ffd83a';X.fillRect(x-12|0,y+12|0,24*(am(h)?h.amT/7:h.amok/h.amN)|0,2)}}}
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
// Canvas pixels per game pixel. It must divide SC, or the browser stretches pixels unevenly.
// Full resolution up to 4 Mpx; a slow graphics card steps down, which makes the effect coarser but never blurry.
let fxCut=0,fxMs=16;
function fxRes(){const D=[];for(let k=SC;k>0;k--)if(SC%k==0&&(k==1||VW*VH*k*k<4e6))D.push(k);return soft?1:D[Math.min(fxCut,D.length-1)]}
function post(real){const want=am()&&!demo&&!G.over?1:0;fxI+=(want-fxI)*Math.min(1,real*(want?7:3));if(fxI<.01&&!want)fxI=0;fxBeat=Math.max(0,fxBeat-real*3.2);fxShock+=real*1.5;
 if(!fxOn()||!fxI){F.hidden=true;return}const{gl,U}=GLx,k=fxRes(),w=VW*k,h=VH*k;if(F.width!=w||F.height!=h){F.width=w;F.height=h}F.style.width=C.style.width;F.style.height=C.style.height;F.hidden=false;
 fxMs+=(real*1000-fxMs)*.04;if(fxMs>26&&k>1){fxCut++;fxMs=16}
 gl.viewport(0,0,w,h);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,C);gl.uniform1f(U.i,fxI*(calm?.6:1));gl.uniform1f(U.t,G.t%10);gl.uniform1f(U.b,calm?0:fxBeat);gl.uniform1f(U.w,fxShock);gl.uniform1f(U.n,soft||calm?2:6);gl.uniform1f(U.m,calm?0:1);gl.uniform1f(U.as,VW/VH);gl.drawArrays(gl.TRIANGLES,0,3)}
/* ---------- hud and screens ---------- */
window.__fx=()=>[fxI,!!GLx,F.hidden];
let mT=0,tT=0;const msg=s=>{if(demo)return;$('msg').textContent=s;$('msg').style.opacity=1;clearTimeout(mT);mT=setTimeout(()=>$('msg').style.opacity=0,1500)},toast=s=>{$('toast').textContent=s;$('toast').style.opacity=1;clearTimeout(tT);tT=setTimeout(()=>$('toast').style.opacity=0,1800)};
const p2=n=>(''+n).padStart(2,'0'),mmss=t=>(t/60|0)+':'+p2(t%60|0),nf=n=>Math.floor(n).toLocaleString(en()?'en-US':'cs-CZ');
function hud(full){if(demo)return;const g=G;$('xp').firstChild.style.width=100*g.xp/need(g.lvl)+'%';$('am').className=am()?'on':'';$('am').firstChild.style.width=(am()?me().amT/7:me().amok/me().amN)*100+'%';$('clk').textContent=hms(g.t);$('st').innerHTML=`${t_('Úroveň')} ${g.lvl}<br>${nf(g.kills)} ${t_('zabito')}<br>${nf(g.n??g.E.length)} ${t_('v poli')}<br>${nf(g.gold)} ${t_('grošů')}${online()?`<br>${t_('odezva')} ${net.rtt} ms`:''}`;
 $('boss').hidden=!g.boss;if(g.boss){$('boss').firstChild.textContent=t_(g.boss.boss);$('boss').querySelector('i').style.width=100*Math.max(0,g.boss.hp/g.boss.mh)+'%'}
 if(full){$('inv').innerHTML=bag(me());$('inv2').innerHTML=duo?bag(g.pl[1]):''}}
// five places for weapons and five for items; the empty ones show how much room is left
const bag=g=>{const e=o=>'<span class="no"></span>'.repeat(Math.max(0,SLOTS-Object.keys(o).length));return Object.keys(g.W).map(k=>`<span class="${g.ev[k]?'e':''}">${img(k)}<b>${g.ev[k]?'★':g.W[k]}</b></span>`).join('')+e(g.W)+Object.keys(g.P).map(k=>`<span>${img(k)}<b>${g.P[k]}</b></span>`).join('')+e(g.P)};
const room5=h=>`${t_('Zbraně')} ${Object.keys(h.W).length}/${SLOTS}, ${t_('Předměty').toLowerCase()} ${Object.keys(h.P).length}/${SLOTS}`,isNew=o=>t_(o[1]?'Nová zbraň':'Nový předmět');
// two players: the cards wait in the player's corner while the run goes on
const nT=[0,0];function note(h,s){const e=$('co'+h.i).firstElementChild;e.textContent=`${who2(h)}: ${s}`;e.hidden=false;clearTimeout(nT[h.i]);nT[h.i]=setTimeout(()=>e.hidden=true,2600)}
function keysFor(d){if(d=='wasd')return['Q','E','F','R','X'];if(d=='arr')return['K','L','Enter','M','N'];if(d=='mouse')return null;const y=glyph([...navigator.getGamepads()][d.slice(1)]);return['◀','▶',y.ok,y.re,y.skip]}
function deal(h){const i=online()?0:h.i,e=$('co'+i).lastElementChild,d=h.offer;e.hidden=!d;if(!d)return;const o=d[pickAt[i]],k=online()?keysFor(dev=='pad'&&pad?'p'+pad.index:dev=='touch'?'mouse':'wasd'):keysFor(duo[i].dev);
 e.innerHTML=`<b>${online()?`${t_('Úroveň')} ${G.lvl}`:who2(h)}, ${t_('vyber kartu')}${h.q?` <small>(+${h.q} ${t_('čeká')})</small>`:''}</b><br><small>${room5(h)}</small><div class="cc">${d.map((o,j)=>`<button data-k="${j}" tabindex="-1" aria-pressed="${j==pickAt[i]}" aria-label="${t_(o[1]?WP[o[0]].n:PS[o[0]][0])}">${img(o[0])}${o[2]?`<i>${o[2]+1}</i>`:''}</button>`).join('')}</div><div class="cd"><b class="t">${t_(o[1]?WP[o[0]].n:PS[o[0]][0])}</b> <em>${o[2]?t_('Úroveň')+' '+(o[2]+1):isNew(o)}</em><br>${desc(o)}</div><div class="ck">${k?`<span>${k[0]} ${k[1]} ${t_('vybrat')}</span><span>${k[2]} ${t_('vzít')}</span>`:''}<button data-a="re" tabindex="-1" ${h.rer?'':'disabled'}>${k?k[3]+' ':''}${t_('přehodit')} (${h.rer})</button><button data-a="skip" tabindex="-1">${k?k[4]+' ':''}${t_('přeskočit')}</button></div>`}
for(const i of[0,1]){const e=$('co'+i);e.onclick=v=>{const b=v.target.closest('button');if(!b||paused)return;if(b.dataset.k){pickAt[i]=+b.dataset.k;cardDo(i,'ok')}else cardDo(i,b.dataset.a);b.blur()};
 e.addEventListener('pointerover',v=>{const k=v.target.closest('[data-k]')?.dataset.k;const h=online()?me():G.pl[i];if(k&&+k!=pickAt[i]&&h?.offer){pickAt[i]=+k;deal(h)}})}
const spl=v=>dec(v)+'×',dec=v=>en()?''+v:(''+v).replace('.',',');
const spdBar=()=>{$('spd').innerHTML=SPD.map((v,i)=>`<button id="s${i}" aria-pressed="${i==S.o.sp}">${spl(v)}</button>`).join('')};spdBar();
function setSpd(i){if(online())return;S.o.sp=cl(i,0,5);save();[...$('spd').children].forEach((b,j)=>b.setAttribute('aria-pressed',j==S.o.sp))}setSpd(S.o.sp);
$('spd').onclick=e=>{const b=e.target.closest('button');if(b){setSpd(+b.id[1]);b.blur();toast(GB[S.o.sp]>1?`${t_('Rychlost')} ${spl(SPD[S.o.sp])}, ${t_('groše')} +${Math.round(GB[S.o.sp]*100-100)}${en()?'':' '}%`:`${t_('Rychlost')} ${spl(SPD[S.o.sp])}`)}};
const show=id=>{openT=performance.now();navLock=true;for(const o of document.querySelectorAll('.ov'))o.hidden=o.id!=id;if(id)$(id).scrollTop=0;$('hud').hidden=demo;$('hud').classList.toggle('duo',!!duo);$('hud').classList.toggle('net',online());hints();C.style.cursor=demo||id||duo&&!duo.some(p=>p.dev=='mouse')?'':'none';for(const k in K)K[k]=0;ptr.clear();paused=!!id&&id!='menu'&&id!='shop'&&id!='stats'&&id!='save'&&id!='duo'&&id!='online'&&id!='book'||(!demo&&!!id);if(id)setTimeout(()=>$(id).querySelector('button:not(:disabled)')?.focus({preventScroll:true}),30);else document.activeElement?.blur()};
const fm=v=>dec(Math.round(v*100)/100);
function desc([k,w,l]){if(!w)return t_(PS[k][1]);if(!l)return t_(WP[k].d)+` ${t_('Vyvine se s předmětem')} ${t_(PS[WP[k].ev][0])}.`;const a=WP[k].s(l),b=WP[k].s(l+1);return Object.keys(a).filter(q=>Math.abs(a[q]-b[q])>.001).map(q=>`${t_(LB[q])} ${fm(a[q])} → ${fm(b[q])}`).join('<br>')}
function cards(d){$('lt').innerHTML=`${t_('Úroveň')} ${G.lvl-G.pl[0].q} <small>${room5(G.pl[0])}</small>`;$('cards').innerHTML=d.map((o,i)=>`<button id="k${i}" class="${o[2]?'':'new'}">${img(o[0])}<b class="t">${t_(o[1]?WP[o[0]].n:PS[o[0]][0])}</b><em>${o[2]?t_('Úroveň')+' '+(o[2]+1):isNew(o)}</em><span>${desc(o)}</span></button>`).join('');$('cards').onclick=e=>{const b=e.target.closest('button');if(b){run.choose(+b.id[1]);next()}};$('rr').textContent=`${t_('Přehodit')} (${G.pl[0].rer})`;$('rr').disabled=!G.pl[0].rer;$('rr').hidden=$('sk').hidden=false}
// several levels at once: show the next choice before going back to the field
function next(){while(G.pl[0].q)if(run.levelUp())return;show(null)}
$('rr').onclick=()=>{const d=run.reroll();if(d){cards(d);$('k0')?.focus()}};$('sk').onclick=()=>{run.skip();next()};
const OPT={auto:['Vybírat vylepšení automaticky','Hra se nezastaví při nové úrovni. Hodí se pro 3× a 5×.'],follow:['Chodit za kurzorem','Vypnuto: jde se jen s podrženým levým tlačítkem.'],mouse:['Mířit myší','Vypnuto: míří se na nejbližšího.'],gore:['Naplno krvavé','Vypnuto: méně krve, žádné kusy těl.'],fx:['Filmový Amok','Černobílé pole, rudá krev, rozostření a otřesy obrazu. Vypnuto: jen rudé okraje.'],num:['Čísla poškození',''],vib:['Vibrace ovladače',''],snd:['Zvuk a hudba','']};
function opts(){$('opts').innerHTML=Object.entries(OPT).map(([k,[a,b]])=>`<div class="li"><div><b>${t_(a)}</b><br>${t_(b)}</div><button id="o_${k}" aria-pressed="${!!S.o[k]}">${t_(S.o[k]?'Zapnuto':'Vypnuto')}</button></div>`).join('')}
$('opts').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.id.slice(2);S.o[k]=S.o[k]?0:1;save();opts();$(b.id).focus();vol()};
function openPause(){opts();hints();sheet();$('pt').textContent=t_(demo?'Ovládání':online()?'Hra běží dál':'Pauza');$('res').textContent=t_(demo?'Zpět':'Zpět do pole');$('quit').hidden=demo;show('pause')}
const closePause=()=>show(demo?'menu':null);
$('bp').onclick=openPause;$('res').onclick=closePause;$('bhelp').onclick=openPause;$('quit').onclick=()=>{finish(false,1);if(net)hangUp()};$('bs').onclick=e=>{S.o.snd=S.o.snd?0:1;save();vol();toast(t_(S.o.snd?'Zvuk zapnut':'Zvuk vypnut'));$('bs').blur()};
function finish(win,quit){const g=G,duo=G.pl.length>1;$('ag').textContent=t_(online()&&!quit?'Zpátky do lobby':'Znovu do pole');$('ag').hidden=online()&&!!quit;g.done=1;const ng=g.gold-(g.paid||0);S.gold+=ng;g.paid=(g.paid||0)+ng;tally(g);check(g);if(duo)together(g,win);else{S.best.k=Math.max(S.best.k,g.kills);S.best.t=Math.max(S.best.t,g.t);record(g,win?'win':quit?'quit':'dead',g.paid)}save();
 $('et').textContent=t_((night()?[['Půlnoc odbila. Hvozd je váš.','Utekli jste z hvozdu','Hvozd vás pohltil'],['Půlnoc odbila. Hvozd je tvůj.','Utekl jsi z hvozdu','Hvozd tě pohltil']]:[['Poledne odbilo. Pole je vaše.','Utekli jste z pole','Pole vás pohltilo'],['Poledne odbilo. Pole je tvoje.','Utekl jsi z pole','Pole tě pohltilo']])[duo?0:1][win?0:quit?1:2]);
 $('sum').innerHTML=[[nf(g.kills),'zabitých'],[mmss(g.t),'v poli'],[g.lvl,'úroveň'],['+'+nf(ng),'grošů'],...(duo?[[mmss(S.co.t),'společný rekord']]:[[nf(S.best.k),'rekord zabitých']]),...(!duo&&stN('runs')>1?[[mmss(stN('time')/stN('runs')),'průměrná výdrž']]:[])].map(a=>`<div><b>${a[0]}</b>${t_(a[1])}</div>`).join('')+(duo?g.pl.map(h=>`<div class="pw"><img src="${SP[CH[h.ch][1]].c[0].toDataURL()}" alt=""><span>${esc(who2(h))}<br>${nf(h.kills)} ${t_('zabitých')}<br>${nf(h.dmg)} ${t_('poškození')}</span></div>`).join(''):'');
 const D=Object.entries(g.dmgBy).sort((a,b)=>b[1]-a[1]),M=D[0]?.[1]||1;$('dm').innerHTML=D.map(([k,v])=>`<div>${img(k)}<span>${t_(g.pl.some(h=>h.ev[k])?WP[k].en:WP[k].n)}</span><i style="width:${v/M*100}%"></i><span>${nf(v)}</span></div>`).join('');$('cont').hidden=!win||online();const N=g.news||[];$('eu').innerHTML=N.length?`<h3 class="t">${t_('Odemčeno')}</h3><div class="nw">${N.map(k=>`<div>${pic(k)}<b>${nameOf(k)}</b></div>`).join('')}</div>`:'';show('end')}
$('cont').onclick=()=>{G.done=0;G.nb=G.t+180;show(null)};$('ag').onclick=()=>{if(net){room();show('online')}else start()};$('mn').onclick=menu;
// runs of two are not mixed into the statistics of one, only the best results are kept
function together(g,win){const c=S.co={runs:0,wins:0,t:0,k:0,...S.co};if(!g.rec)c.runs++;if(win)c.wins++;g.rec=1;c.t=Math.max(c.t,g.t);c.k=Math.max(c.k,g.kills)}
/* the screen where two players take their hero and device */
let crew=[{ch:'znec',dev:'wasd'},{ch:'znec',dev:'arr'}],lobbyPads='';
const DEV=d=>d=='wasd'?'WASD':d=='arr'?t_('Šipky'):d=='mouse'?t_('Myš'):`${t_(padName([...navigator.getGamepads()][d.slice(1)]||{id:''}))} ${+d.slice(1)+1}`;
function openDuo(){audio();const P=Object.keys(padSt).map(i=>'p'+i),o=S.o.duo||[];crew=[0,1].map(i=>({ch:S.own.includes(o[i])?o[i]:S.ch,dev:P.length>1?P[i]:P[0]&&i?P[0]:i?'arr':'wasd'}));lobby();show('duo')}
function lobby(){const P=Object.keys(padSt);lobbyPads=P.join();const all=['wasd','arr','mouse',...P.map(i=>'p'+i)],f=document.activeElement?.id;for(const i of[0,1])if(!all.includes(crew[i].dev))crew[i].dev=all.find(d=>d!=crew[1-i].dev);
 $('dq').textContent=S.co?.runs?`${t_('Nejdelší společná výdrž')}: ${mmss(S.co.t)}`:'';
 $('dp').innerHTML=crew.map((p,i)=>{const k=keysFor(p.dev);return`<section><h3 class="t" style="color:${PC[i]}">${t_('Hráč')} ${i+1}</h3><div class="dh">${S.own.map(c=>`<button id="dh${i}${c}" data-i="${i}" data-c="${c}" aria-pressed="${p.ch==c}"><img src="${SP[CH[c][1]].c[0].toDataURL()}" alt="">${t_(CH[c][0])}</button>`).join('')}</div><div class="dh">${all.map(d=>`<button id="dd${i}${d}" data-i="${i}" data-d="${d}" aria-pressed="${p.dev==d}">${DEV(d)}</button>`).join('')}</div><p>${t_('Karty:')} ${k?`${k[0]} ${k[1]} ${t_('vybrat')}, ${k[2]} ${t_('vzít')}, ${k[3]} ${t_('přehodit')}, ${k[4]} ${t_('přeskočit')}`:t_('kliknutím')}.</p></section>`}).join('');
 if(f&&/^d[hd]\d/.test(f))$(f)?.focus()}
$('dp').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,p=crew[i],{c,d}=b.dataset;if(c)p.ch=c;else if(d!=p.dev){if(crew[1-i].dev==d)crew[1-i].dev=p.dev;p.dev=d}S.o.duo=crew.map(p=>p.ch);save();lobby();$(b.id)?.focus()};
/* ---------- online ----------
 The server runs the simulation and sends 20 snapshots a second. Everything is shown at least LAG steps late (more on an uneven connection), so there are always two
 snapshots to move smoothly between. Only the own hero moves at once: its position is computed here and gently pulled to the server's. */
const LAG=7,WSURL=globalThis.RYE_SERVER||(location.protocol=='https:'?'wss://':'ws://')+location.host+'/ws';
const ERR={version:'Máš jinou verzi než server. Obnov stránku.',full:'Server má plno, zkus to za chvíli.',nocode:'Lobby s tímhle kódem není.',running:'V tomhle lobby už se hraje.',roomfull:'Lobby je plné.',lost:'Spojení se ztratilo a lobby už není.',crash:'Hra na serveru spadla.',badpass:'Nesprávné heslo.',needpass:'Tohle lobby má heslo.',kicked:'Zakladatel tě z lobby vyhodil.',tries:'Moc pokusů, zkus to za chvíli.'};
const send=o=>{if(net?.ws?.readyState==1)net.ws.send(JSON.stringify(o))};
function dial(first){const n=net||={on:false,i:0,rtt:0,code:'',key:'',pl:[]};let ws;try{ws=new WebSocket(WSURL)}catch{hangUp();oMsg('Server pro multiplayer tu neodpovídá.',1);return}
 n.ws=ws;n.up='';ws.binaryType='arraybuffer';ws.onopen=()=>ws.send(JSON.stringify(first));
 n.heard=performance.now();ws.onmessage=e=>{if(net!=n||n.ws!=ws)return;n.heard=performance.now();if(typeof e.data=='string')heard(JSON.parse(e.data));else snapshot(RyeNet.unpack(e.data))};
 ws.onclose=()=>{if(net!=n||n.ws!=ws)return;if(!n.key){hangUp();lobbies=[];room();oMsg('Server pro multiplayer tu neodpovídá.',1);setTimeout(()=>{if(!net&&!$('online').hidden)dial(LIST)},3000);return}
  n.cut||=performance.now();if(performance.now()-n.cut>65e3){gone('lost');return}const s='Spojení vypadlo, zkouším to znovu';n.on?toast(t_(s)):oMsg(s,1);setTimeout(()=>{if(net==n&&n.ws==ws)dial({t:'back',proto:RyeNet.PROTO,code:n.code,key:n.key})},Math.min(4000,500+(performance.now()-n.cut)/4))};
 // a connection can die without a word: silence for six seconds counts as a lost one
 clearInterval(n.timer);n.timer=setInterval(()=>{if(performance.now()-n.heard>6e3&&n.ws.readyState<2){const w=n.ws;n.heard=performance.now();w.close();w.onclose?.();return}send({t:'ping',n:performance.now()})},1500)}
// the seat survives a reload of the page in the same tab
const SEAT=KEY+'_seat',seat=v=>{try{v?sessionStorage.setItem(SEAT,JSON.stringify(v)):sessionStorage.removeItem(SEAT)}catch{}};
function hangUp(){const n=net;net=null;seat();if(n?.ws){n.ws.onclose=null;try{if(n.ws.readyState==1)n.ws.send('{"t":"leave"}');n.ws.close()}catch{}}clearInterval(n?.timer);for(const i of[0,1])$('co'+i).lastElementChild.hidden=true;$('nk').textContent=''}
// thrown out of a run: keep the coins, then say why
function gone(m){if(online())finish(false,1);hangUp();room();oMsg(ERR[m]||m,1);show('online');dial(LIST)}
// what was bought or unlocked since joining counts from the next run of the lobby
function tellUp(){if(!net?.key||net.ws?.readyState!=1)return;const o={t:'up',up:S.up,pool:S.un.filter(k=>!MAPS[k])},s=JSON.stringify(o);if(s!=net.up){net.up=s;send(o)}}
function heard(m){const n=net;if(m.t=='list'){lobbies=m.l;if($('om').dataset.s=='Připojuju se…')oMsg('');if(!n.key)room()}
 else if(m.t=='room'){n.code=m.code;n.name=m.name;n.lock=m.lock;n.map=m.map;want=null;n.key=m.key;n.host=m.host;n.seat=m.i;n.pl=m.pl;seat({code:n.code,key:n.key});if(!n.on)n.cut=0;oMsg('');room();tellUp();if(demo&&!m.run&&!$('menu').hidden)show('online')}
 else if(m.t=='go'){if(n.cut&&n.on){n.cut=0;n.q=[];n.hist=[];toast(t_('Zpátky ve hře'));n.off=null;return}n.i=m.i;n.names=m.names||[];n.map=m.map;n.fresh=1}
 else if(m.t=='pong')n.rtt=Math.round(performance.now()-m.n);
 else if(m.t=='end'){if(!n.on)return;Object.assign(G,{t:m.time,kills:m.kills,lvl:m.lvl,gold:m.gold,dmgBy:m.dmgBy,kt:m.kt,s:m.s,won:m.how=='win'});G.pl.forEach((h,i)=>{[h.kills,h.dmg]=m.pl[i];h.ev=m.ev});finish(m.how=='win');n.on=false;tellUp();$('nk').textContent='';$('co0').lastElementChild.hidden=true}
 else if(m.t=='err'){if(n.on){gone(m.m);return}if(m.m=='lost'||m.m=='kicked'||m.m=='crash')n.key='',seat();if(m.m=='needpass')want={code:m.code,name:m.name};room();oMsg(ERR[m.m]||m.m,1);if(want)$('opw').focus();if(!n.key)send(LIST)}}
function begin(s){const n=net;n.fresh=0;n.on=true;n.q=[];n.hist=[];n.seq=0;n.sent=0;n.cut=0;n.off=null;n.jit=0;duo=null;demo=false;chunks.clear();V={pt:[],gb:[],nm:[],fx:[],ghost:[],k0:0,slowAt:0};slow=0;
 G={map:n.map,tick:s.k,t:s.t,cx:0,cy:0,pl:s.p.map((_,i)=>({i,name:n.names[i]||'',W:{},P:{},ev:{},m:{hp:1,ar:1,n:0,dur:1,sp:68},b:{gold:1},amN:1,q:0,rer:0,offer:null})),E:[],pr:[],eb:[],gm:[],pk:[],pool:[],dmgBy:{},boss:null,lvl:1,xp:0,kills:0,gold:0};
 $('nk').innerHTML=G.pl.map(h=>`<span style="color:${PC[h.i]}">${esc(who2(h))}</span>`).join('');
 const h=me();h.x=n.x=s.p[n.i][0];h.y=n.y=s.p[n.i][1];n.rt=s.k-LAG;
 run={aimA:h=>h.a,wst(h,k){const s=WP[k].s(h.W[k]);if(s.n)s.n+=h.m.n;return s},choose(k){send({t:'c',a:k});me().offer=null;return true},reroll(){send({t:'c',a:'re'})},skip(){send({t:'c',a:'skip'});me().offer=null}};
 $('co0').firstElementChild.hidden=$('co0').lastElementChild.hidden=true;show(null);hud(1);msg(t_(night()?'Do půlnoci zbývá 12 minut':'Do poledne zbývá 12 minut'))}
function snapshot(s){const n=net;if(n.fresh)begin(s);if(!n.on)return;s.at=performance.now();
 // off: server steps against our clock for the fastest snapshots, jit: how late the slower ones are; the delay grows with jit
 const o=s.at*.06-s.k;if(n.off===null||o<n.off||o>n.off+120)n.off=o;else n.off+=.003;n.jit=Math.max(n.jit*.985,Math.min(24,o-n.off));
 for(const k of['E','pr','eb','gm']){const m=s['_'+k]=new Map();for(const o of s[k]){o.X=o.x;o.Y=o.y;m.set(o.id,o)}}
 if(s.iv){s.iv.forEach(([ch,W,P,ev,m],i)=>{const h=G.pl[i];Object.assign(h,{ch,W,P,ev});if(h!=me())Object.assign(h.m,m)});hud(1)}
 if(s.me){const h=me(),o=JSON.stringify(h.offer);[h.offer,h.q,h.rer,h.m]=s.me;h.b={gold:s.me[4]};if(JSON.stringify(h.offer)!=o)pickAt[0]=0;G.lvl=s.l;deal(h)}
 const a=s.p[n.i],i=n.hist.findIndex(h=>h[0]==s.sq);
 if(a[12]){n.x=a[0];n.y=a[1];n.hist=[]}else if(i>=0){const h=n.hist[i],dx=a[0]-h[1],dy=a[1]-h[2],f=Math.hypot(dx,dy)>80?1:.12;n.hist.splice(0,i);n.x+=dx*f;n.y+=dy*f;for(const o of n.hist){o[1]+=dx*f;o[2]+=dy*f}}
 n.q.push(s);if(n.q.length>40)n.q.splice(0,n.q.length-3)}
const shape=(a,p={})=>({ty:a[0],sc:a[1],x:a[2],y:a[3],hp:1,prop:a[0]=='snop',...p});
function play(ev){const P=G.pl,A=(k,...a)=>ON[k](...a);for(const[k,...a]of ev){
 if(k=='hit')A(k,shape(a[0]),a[1],a[2],a[3],a[4]);else if(k=='die')A(k,shape(a[0],{boss:a[3]}),a[1],a[2]);
 else if(k=='hurt')A(k,a[0],P[a[1]]);else if(k=='slash')A(k,a[0],a[1],a[2],a[3],P[a[4]]);else if(k=='boss')A(k,{boss:a[0]});
 else if(k=='auto'||k=='level')A(k,a[0],me());else if(k=='chest')A(k,a[0],a[1]||null,true,me());else if(k=='amok'||k=='wind'||k=='dead'||k=='down'||k=='up')A(k,P[a[0]]);else if(Object.hasOwn(ON,k))A(k,...a)}}
function netFrame(real){const n=net,Q=n.q,now=performance.now();if(!Q.length)return;
 // the clock of what is shown follows the server's, a little behind
 const goal=Math.min(now*.06-n.off-Math.max(LAG,4+n.jit),Q.at(-1).k+3);n.rt+=real*60;n.rt+=Math.abs(goal-n.rt)>40?goal-n.rt:(goal-n.rt)*Math.min(1,real*2);
 if(!n.cur||n.cur!=Q[0]){n.cur=Q[0];play(Q[0].ev)}while(Q.length>1&&Q[1].k<=n.rt){Q.shift();n.cur=Q[0];play(Q[0].ev)}
 const s=Q[0],q=Q[1],f=q?cl((n.rt-s.k)/(q.k-s.k),0,1):0,g=G,mix=(a,b)=>a+(b-a)*f,t0=g.tick;
 for(const k of['E','pr','eb','gm']){g[k]=s[k];if(q)for(const o of s[k]){const u=q['_'+k].get(o.id);if(u&&Math.abs(u.X-o.X)+Math.abs(u.Y-o.Y)<90){o.x=mix(o.X,u.X);o.y=mix(o.Y,u.Y)}}}
 g.pk=s.pk;g.pool=s.fl.map(([x,y,r,t])=>({x,y,r,t}));g.tick=Math.max(t0,Math.floor(n.rt));g.t=s.t+Math.max(0,n.rt-s.k)/60;g.xp=s.x;g.lvl=s.l;g.kills=s.ki;g.gold=s.g;g.n=s.n;g.over=!!s.over;g.boss=s.b?{boss:s.b[0],hp:s.b[1],mh:1}:null;
 s.p.forEach((a,i)=>{const b=q?.p[i]||a,h=g.pl[i];h.x=mix(a[0],b[0]);h.y=mix(a[1],b[1]);[,,h.face,h.mv,h.hp,h.mhp,h.fl,h.inv,h.amT,h.amok,,h.a,h.down,h.rev,h.gone,h.kills,h.dmg]=a;h.m.hp=h.mhp;let d=(b[10]-a[10])%TAU;if(d<-PI)d+=TAU;h.orb=a[10]+d*f});
 // own hero
 const h=me(),i=editable()||g.over?{x:0,y:0,aim:null}:move(),L=Math.hypot(i.x,i.y);if(L>1){i.x/=L;i.y/=L}
 if(!h.down){const v=h.m.sp*(h.amT>0?1.3:1)*real;if(!g.over&&!n.cut){n.x+=i.x*v;n.y+=i.y*v}h.x=n.x;h.y=n.y;h.mv=L>.1;if(i.aim)h.a=Math.atan2(i.aim[1],i.aim[0])}
 if(now-n.sent>30){n.sent=now;n.seq++;n.hist.push([n.seq,n.x,n.y]);if(n.hist.length>150)n.hist.shift();const r=v=>Math.round(v*100)/100;send({t:'i',s:n.seq,x:r(i.x),y:r(i.y),a:i.aim?i.aim.map(r):undefined})}
 if(n.vw!=VW||n.vh!=VH||n.au!=S.o.auto){n.vw=VW;n.vh=VH;n.au=S.o.auto;send({t:'view',v:[VW,VH]});send({t:'auto',on:!!S.o.auto})}
 g.cx=h.x;g.cy=h.y;if(!g.over)for(let t=t0+1;t<=g.tick;t++){trail(t);if(t%20==0)dry()}fly(real);
 // names are page text over the canvas, so they stay readable at any size
 const e=$('nk').children,k=SC/DPR;g.pl.forEach((h,i)=>{const x=cl((h.x-g.cx+VW/2)*k,50,innerWidth-50),y=cl((h.y-g.cy+VH/2-24)*k,70,innerHeight-50);e[i].hidden=!!h.gone||g.over;e[i].style.transform=`translate(${x|0}px,${y|0}px) translate(-50%,-100%)`})}
/* rooms */
let lobbies=[],want=null; // lobbies: the server's list; want: the locked lobby whose password is being typed
const LIST={t:'list',proto:RyeNet.PROTO};
const oMsg=(s,bad)=>{$('om').textContent=s?t_(s):'';$('om').dataset.s=s||'';$('om').className=bad?'bad':''};
const nick=()=>$('on').value.trim();
const hello=(t,o)=>({t,proto:RyeNet.PROTO,name:nick(),ch:S.ch,up:S.up,v:[VW,VH],auto:!!S.o.auto,pool:S.un.filter(k=>!MAPS[k]),map:S.map,...o});
function room(){const n=net?.key?net:null,f=document.activeElement?.id;$('oq').hidden=!!n;$('or').hidden=!n;
 $('oh').innerHTML=S.own.map(c=>`<button id="oh_${c}" data-c="${c}" aria-pressed="${(n?n.pl[n.seat]?.ch:S.ch)==c}"><img src="${SP[CH[c][1]].c[0].toDataURL()}" alt="">${t_(CH[c][0])}</button>`).join('');
 if(!n){$('oz').innerHTML=lobbies.length?lobbies.map(l=>{const no=l.run?'hraje se':l.n>=4?'plno':'';return`<div><b>${esc(l.name)}</b><span>${t_(MAPS[l.map]?.n||'')}${l.lock?', '+t_('s heslem'):''}</span><span>${l.n}/4</span><button id="oj_${l.code}" data-j="${l.code}" ${no?'disabled':''}>${t_(no||'Připojit se')}</button></div>`}).join(''):`<p>${t_('Zatím tu žádné lobby není. Založ první.')}</p>`;
  $('op').hidden=!want;if(want)$('opn').textContent=`${t_('Heslo')}: ${want.name}`;if(/^o[hj]_/.test(f))$(f)?.focus();return}
 $('ok').textContent=n.name;$('okc').textContent=n.code+(n.lock?', '+t_('s heslem'):'');$('omp').innerHTML=Object.keys(MAPS).map(k=>`<button id="oh_m${k}" data-m="${k}" aria-pressed="${n.map==k}" ${n.host&&S.un.includes(k)?'':'disabled'}>${t_(MAPS[k].n)}</button>`).join('');$('ol').innerHTML=n.pl.map((p,i)=>`<div><img src="${SP[CH[p.ch][1]].c[0].toDataURL()}" alt=""><b style="color:${PC[i]}">${esc(p.name||`${t_('Hráč')} ${i+1}`)}</b> ${p.on?t_(CH[p.ch][0]):t_('vypadlo spojení')}${i==n.seat?` (${t_('ty')})`:n.host?`<button data-k="${i}">${t_('Vyhodit')}</button>`:''}</div>`).join('');
 const here=n.pl.filter(p=>p.on).length;$('ogo').hidden=!n.host;$('ogo').disabled=here<2;$('ow').textContent=t_(here<2?'Čeká se na dalšího hráče.':n.host?'Můžete začít.':'Čeká se, až hru spustí zakladatel.');if(/^oh_/.test(f))$(f)?.focus()}
function openOnline(){audio();want=null;room();show('online');if(!net){oMsg('Připojuju se…');dial(LIST)}}
const call=o=>{oMsg('Připojuju se…');if(net?.ws.readyState==1)send(o);else{if(net)hangUp();dial(o)}};
const join=(code,pass)=>call(hello('join',{code,pass}));
$('on').value=S.o.nick||'';$('on').onchange=()=>{S.o.nick=nick();save();if(net?.key)send({t:'name',name:nick()})};
for(const[i,f]of[['on',()=>$('on').blur()],['oc',()=>$('ojoin').click()],['opw',()=>$('opg').click()],['onn',()=>$('onew').click()],['ons',()=>$('onew').click()]])$(i).onkeydown=e=>{if(e.key=='Enter')f()};
$('bnet').onclick=openOnline;
$('onew').onclick=()=>{call(hello('new',{title:$('onn').value.trim(),pass:$('ons').value}))};
$('oz').onclick=e=>{const c=e.target.closest('button')?.dataset.j,l=lobbies.find(l=>l.code==c);if(!l)return;if(l.lock){want=l;oMsg('');$('opw').value='';room();$('opw').focus()}else join(c)};
$('opg').onclick=()=>{if(want)join(want.code,$('opw').value)};$('opx').onclick=()=>{want=null;oMsg('');room()};
$('ojoin').onclick=()=>{const c=$('oc').value.trim().toUpperCase();if(/^[A-Z]{4}$/.test(c))join(c);else oMsg(ERR.nocode,1)};
$('oh').onclick=e=>{const c=e.target.closest('button')?.dataset.c;if(!c)return;S.ch=c;save();if(net?.key)send({t:'hero',ch:c});else room();$('oh_'+c)?.focus()};
$('ol').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k)send({t:'kick',i:+k})};
$('omp').onclick=e=>{const k=e.target.closest('button')?.dataset.m;if(k)send({t:'map',map:k})};$('ogo').onclick=()=>send({t:'start'});$('oleave').onclick=()=>{send({t:'leave'});net.key='';seat();oMsg('');if(net.ws.readyState!=1)hangUp();room();send(LIST);$('onew').focus()};$('oback').onclick=()=>{menu()};
$('ocopy').onclick=async()=>{const u=`${globalThis.RYE_PAGE||location.origin+location.pathname}?room=${net.code}`;try{await navigator.clipboard.writeText(u);oMsg('Odkaz je zkopírovaný.')}catch{oMsg(u)}};
$('bduo').onclick=openDuo;$('dgo').onclick=()=>{duo=crew.map(p=>({...p}));start()};
function start(){audio();newRun(S.ch,false);for(const i of[0,1]){const e=$('co'+i);e.firstElementChild.hidden=e.lastElementChild.hidden=true}show(null);hud(1);msg(t_(night()?'Do půlnoci zbývá 12 minut':'Do poledne zbývá 12 minut'))}
function menu(){if(net)hangUp();duo=null;newRun(S.ch,true);chr();maps();show('menu')}
function chr(){$('mg').textContent=`${t_('Úroveň postavy')} ${upLvl()}, ${nf(S.gold)} ${t_('grošů')}`;$('chr').innerHTML=Object.entries(CH).map(([k,c])=>{const ok=S.own.includes(k);return`<button id="h_${k}" aria-pressed="${S.ch==k}"><img src="${SP[c[1]].c[0].toDataURL()}" alt="">${t_(c[0])}<small>${ok?t_(c[3]):`${t_('Odemknout za')} ${c[4]} ${t_('grošů')}`}</small></button>`}).join('')}
function maps(){$('int').textContent=t_(S.map=='hvozd'?'Dvanáct minut do půlnoci. Stromy mají zuby a tma má jméno. Přežij hordu a zabij Klekánici.':'Dvanáct minut do poledne. Ty jen chodíš, zbraně sekají samy. Přežij hordu a zabij Polednici.');$('mps').innerHTML=Object.entries(MAPS).map(([k,m])=>{const ok=S.un.includes(k);return`<button id="m_${k}" data-m="${k}" aria-pressed="${S.map==k}" ${ok?'':'disabled'}><b>${t_(m.n)}</b><small>${ok?t_(k=='hvozd'?'Těžší nepřátelé, +30 % grošů':'Dvanáct minut do poledne'):t_(TASK[k][0])}</small></button>`}).join('')}
$('mps').onclick=e=>{const k=e.target.closest('button')?.dataset.m;if(!k||k==S.map)return;S.map=k;save();newRun(S.ch,true);maps();$('m_'+k).focus()};
/* ---------- unlocking ----------
 S.un: keys of unlocked weapons, items and maps. S.tk: sums over all runs, alone and together.
 TASK: what unlocks a key: [text, value so far, goal, 1 when it adds up over runs]; c is the run as check() sees it. Something unlocked in a run appears on cards from the next one. */
const TASK={perun:['Přežij 3 minuty',c=>c.t,180],podkova:['Dosáhni úrovně 6',c=>c.lvl,6],cesnek:['Sněz 3 koláče',c=>c.sum('kolac'),3,1],zvon:['Dosáhni úrovně 10',c=>c.lvl,10],mlyn:['Poraz Vlčího krále',c=>c.kt['vlk!']||0,1],
 srpy:['Zabij 5 000 nepřátel',c=>c.sum('kills'),5000,1],rukavice:['Dej 1 000 kritických zásahů',c=>c.sum('crit'),1000,1],hromnice:['Přežij 6 minut',c=>c.t,360],ruzenec:['Otevři 10 truhel',c=>c.sum('truhla'),10,1],vcely:['Vypij 10 medovin',c=>c.sum('medovina'),10,1],kalendar:['Přežij 10 minut',c=>c.t,600],
 kohout:['Vylepši Vařící smolu na úroveň 6',c=>c.W('smola'),6],zastera:['Poraz Starého hastrmana',c=>c.kt['vod!']||0,1],meluzina:['Přežij 3 minuty v Černém hvozdu',c=>c.map=='hvozd'?c.t:0,180],kolovrat:['Měj najednou 5 zbraní',c=>c.n,5],hvozd:['Poraz Lucipera',c=>c.kt['cert!']||0,1]};
const BEFORE=['perun','podkova','cesnek','zvon','mlyn'],START=[...Object.keys(WP),...Object.keys(PS),...Object.keys(MAPS)].filter(k=>!TASK[k]),TK=['kills','crit','truhla','medovina','kolac'];
const nameOf=k=>t_(WP[k]?.n||PS[k]?.[0]||MAPS[k].n),pic=k=>IC[k]?img(k):`<img src="${SP[k=='hvozd'?'mur':'snop'].c[0].toDataURL()}" alt="">`;
const now_=(g,k)=>k=='kills'?g.kills:g.s?.[k]||0;
// adds the run to the sums; a run that goes on after noon is added again, so only the difference counts
function tally(g){const d=g.tk||={};for(const k of TK){const v=now_(g,k);S.tk[k]=(S.tk[k]||0)+Math.max(0,v-(d[k]||0));d[k]=v}}
function check(g){const H=online()?[me()]:g.pl,c={t:g.t,lvl:g.lvl,map:g.map,kt:g.kt||{},W:k=>Math.max(0,...H.map(h=>h.W[k]||0)),n:Math.max(0,...H.map(h=>Object.keys(h.W).length)),sum:k=>(S.tk[k]||0)+now_(g,k)-(g.tk?.[k]||0)},got=[];
 for(const k in TASK)if(!S.un.includes(k)&&TASK[k][1](c)>=TASK[k][2]){S.un.push(k);got.push(k)}
 if(got.length){save();(g.news||=[]).push(...got);if(!demo&&!g.over&&!g.done){toast(`${t_('Odemčeno')}: ${got.map(nameOf).join(', ')}`);sfx('level')}}return got}
// saves from before unlocking keep everything the game had then; the rest is judged by their statistics
function adopt(s,old){const t=s.st||{},n=t.n||{};s.un=[...new Set([...START,...(old?BEFORE:[]),...(Array.isArray(s.un)?s.un.filter(k=>TASK[k]):[])])];if(!s.tk)s.tk=Object.fromEntries(TK.map(k=>[k,n[k]||0]));
 const c={t:s.best?.t||0,lvl:t.b?.lvl||0,map:'pole',kt:t.m?.kill||{},W:()=>0,n:0,sum:k=>s.tk[k]||0};if(old)for(const k in TASK)if(!s.un.includes(k)&&TASK[k][1](c)>=TASK[k][2])s.un.push(k);if(!s.un.includes(s.map))s.map='pole';return s}
function book(){const row=(k,sub)=>{const ok=S.un.includes(k),T=TASK[k];return`<div class="${ok?'':'lk'}">${pic(k)}<div><b>${nameOf(k)}</b><br>${ok?sub:`${t_(T[0])}${T[3]?` (${nf(Math.min(T[2],S.tk[({srpy:'kills',rukavice:'crit',ruzenec:'truhla',vcely:'medovina',cesnek:'kolac'})[k]]||0))} / ${nf(T[2])})`:''}`}</div></div>`},sec=(h,o,f)=>`<h3 class="t">${t_(h)} ${Object.keys(o).filter(k=>S.un.includes(k)).length}/${Object.keys(o).length}</h3><div class="bk">${Object.keys(o).map(k=>row(k,f(k))).join('')}</div>`;
 $('bb').innerHTML=`<p>${t_('Do jedné hry si vezmeš nejvýš 5 zbraní a 5 předmětů. Zbraně a předměty odemykáš úkoly a od další hry se objevují na kartách.')} ${t_('Zbraň na úrovni 6 se s uvedeným předmětem promění v truhle z bosse nebo obra.')}</p>`+sec('Zbraně',WP,k=>`${t_(WP[k].d)}<br><em>${t_(WP[k].en)}: ${S.un.includes(WP[k].ev)?nameOf(WP[k].ev):nameOf(WP[k].ev)+' ('+t_('Zamčeno').toLowerCase()+')'}</em>`)+sec('Předměty',PS,k=>t_(PS[k][1]))+sec('Mapy',MAPS,k=>MAPS[k].bosses.map(b=>t_(b[2])).join(', '))}
// these screens return to where they were opened: after a run in company that must not be the main menu, which leaves the lobby
let from='menu';const visit=id=>{from=['end','online'].find(k=>!$(k).hidden)||'menu';show(id)};
$('bbk').onclick=()=>{audio();book();visit('book')};$('ebk').onclick=()=>{book();visit('book')};
$('chr').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.id.slice(2);if(!S.own.includes(k)){if(S.gold<CH[k][4]){b.querySelector('small').textContent=`${t_('Chybí')} ${nf(CH[k][4]-S.gold)} ${t_('grošů')}`;return}S.gold-=CH[k][4];S.own.push(k)}S.ch=k;G.pl[0].ch=k;save();chr();$(b.id).focus()};
$('go').onclick=()=>{duo=null;start()};$('bshop').onclick=()=>{audio();shop();visit('shop')};$('es').onclick=$('osh').onclick=()=>{shop();visit('shop')};$('bst').onclick=()=>{audio();stats();visit('stats')};$('est').onclick=()=>{stats();visit('stats')};for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>{const to=b.closest('#shop,#book,#stats')?from:'menu';from='menu';if(to=='online')room();else if(to=='menu'){chr();maps()}show(to)};
function shop(){$('gld').textContent=nf(S.gold)+' '+t_('grošů');$('clv').textContent=`${t_('Úroveň postavy')} ${upLvl()}/${upMax}`;
 $('sl').innerHTML=Object.entries(UP).map(([k,u])=>{const l=S.up[k]||0,m=l>=u[2],c=upCost(k,l);return`<button id="u_${k}" class="${m?'max':S.gold<c?'no':''}" aria-disabled="${m||S.gold<c}">${img(u[4])}<b class="t">${t_(u[0])}</b><span class="pp">${Array.from({length:u[2]},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</span><span>${t_(u[1])}</span><em>${m?t_('Na maximu'):nf(c)+' '+t_('grošů')}</em></button>`}).join('');
 $('rf').disabled=!upLvl()}
$('sl').onclick=e=>{const b=e.target.closest('button');if(!b||b.getAttribute('aria-disabled')=='true')return;const k=b.id.slice(2),l=S.up[k]||0;S.gold-=upCost(k,l);S.up[k]=l+1;save();tellUp();sfx2('pick');shop();$(b.id).focus()};
$('rf').onclick=()=>{let g=0;for(const k in S.up)if(UP[k])for(let i=0;i<S.up[k];i++)g+=upCost(k,i);S.gold+=g;S.up={};save();tellUp();shop();$('sl').firstChild.focus()};
/* the hero's current numbers, shown on the pause screen */
function sheet(){if(demo){$('stt').innerHTML='';return}const pc=v=>Math.round(v*100)+(en()?'%':' %');$('stt').innerHTML=(online()?[me()]:G.pl).map(h=>{const m=h.m;return(duo?`<h3 class="t" style="color:${PC[h.i]}">${who2(h)}, ${t_(CH[h.ch][0])}</h3>`:'')+[['Síla',pc(m.dmg)],['Rychlost útoku',pc(1/m.cd)],['Kritický zásah',pc(m.cr)],['Drtivost',dec(Math.round(m.kd*10)/10)+'×'],['Velikost útoků',pc(m.ar)],['Výdrž útoků',pc(m.dur)],['Počet střel','+'+m.n],['Zdraví',nf(h.hp)+' / '+nf(m.hp)],['Regenerace',dec(Math.round(m.reg*10)/10)+' / s'],['Zbroj',m.arm],['Rychlost',nf(m.sp)],['Přitažlivost',nf(m.mag)],['Štěstí',pc(m.luck)],['Chamtivost',pc(h.b.gold)],['Učenlivost',pc(m.xp)]].map(([a,b])=>`<div>${t_(a)}<b>${b}</b></div>`).join('')}).join('')}
/* ---------- statistics ----------
 S.st = {since, n: sums, m: counts by key, b: bests, h: last runs, newest first}. Kept in this browser only.
 A run is recorded when it ends. Going on after noon ends it a second time, so only the difference is added then. */
const MON={imp:'Čertík',umr:'Umrlec',bub:'Bubák',blu:'Bludička',vlk:'Vlkodlak',vod:'Vodník',hej:'Hejkal',cert:'Čert','vlk!':'Vlčí král','vod!':'Starý hastrman','cert!':'Luciper','pol!':'Polednice',mur:'Můra',div:'Divoženka',par:'Pařez',jez:'Ježibaba',san:'Saň','par!':'Pařezí děd','jez!':'Ježibaba','san!':'Trojhlavá saň','klek!':'Klekánice'};
const stN=k=>S.st?.n?.[k]||0;
function snap(g,how,gold){const s=g.s,p=g.pl[0],dead=how=='dead',d=Object.values(g.dmgBy).reduce((a,b)=>a+b,0),W={},one=k=>({[k]:1});for(const k in p.W)W[k]=1;
 return{n:{runs:1,deaths:dead?1:0,wins:g.won?1:0,quits:how=='quit'&&!g.won?1:0,time:g.t,kills:g.kills,lvl:g.lvl,dmg:d,gold:gold||0,evo:Object.keys(p.ev).length,crit:s.crit,taken:s.taken,way:s.way,amok:s.amok,boss:s.boss,big:s.big,prop:s.prop,gems:s.gems,wind:s.wind,truhla:s.truhla||0,kolac:s.kolac||0,medovina:s.medovina||0},
  m:{kill:{...g.kt},dmg:{...g.dmgBy},wr:W,by:dead&&g.by?one(g.by):{},when:dead?one(Math.min(12,g.t/60|0)):{},hr:one(p.ch),ht:{[p.ch]:g.t},hk:{[p.ch]:g.kills}},
  b:{lvl:g.lvl,max:s.max},h:[Math.round(g.t),g.kills,g.lvl,p.ch,g.won?'win':how,dead?g.by:'']}}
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
addEventListener('pagehide',()=>{const g=G,how=g.over?'dead':'quit';if(demo||duo||online()||g.done||tiny(g,how))return;try{localStorage.setItem(LIVE,JSON.stringify([snap(g,how,g.paid),g.rec]))}catch{}});
addEventListener('pageshow',e=>{if(e.persisted)try{localStorage.removeItem(LIVE)}catch{}});
try{const d=JSON.parse(localStorage.getItem(LIVE));if(d){localStorage.removeItem(LIVE);addRun(d[0],d[1]);if(S.tk)for(const k of TK)S.tk[k]=(S.tk[k]||0)+Math.max(0,(d[0].n[k]||0)-(d[1]?.n[k]||0));S.best.k=Math.max(S.best.k,d[0].n.kills);S.best.t=Math.max(S.best.t,d[0].n.time);save()}}catch{}
adopt(S,OLD);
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
async function pack(){const k=await aes(),iv=crypto.getRandomValues(new Uint8Array(12)),{gold,up,ch,own,best,st,co,un,tk,map}=S,c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify({v:SAVEV,game:VERSION,at:Date.now(),s:{gold,up,ch,own,best,st,co,un,tk,map}}))));
 let b='';for(const x of[...iv,...c])b+=String.fromCharCode(x);return MAGIC+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function unpack(txt){txt=txt.replace(/\s+/g,'');if(!txt.startsWith(MAGIC))throw Error('Tohle není uložená hra z Rye or Die.');const k=await aes();let d;
 try{const a=Uint8Array.from(atob(txt.slice(MAGIC.length).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));d=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(0,12)},k,a.slice(12))))}catch{throw Error('Uložená hra je poškozená nebo ji někdo upravil. Nic se nezměnilo.')}
 if(d.v>SAVEV)throw Error('Uložená hra je z novější verze. Nejdřív obnov stránku.');return{at:+d.at||0,game:/^[\d.]{1,12}$/.test(d.game)?d.game:'',s:clean(d.s||{})}}
// keep only known keys and sane numbers: these values end up in the page and in the simulation
const nn=(v,m=1e15)=>Number.isFinite(v)?cl(v,0,m):0,only=(o,keys,m)=>{const q={};for(const k of keys)if(o&&Object.hasOwn(o,k)&&nn(o[k],m))q[k]=nn(o[k],m);return q};
function clean(d){const H=Object.keys(CH),own=H.filter(k=>k=='znec'||Array.isArray(d.own)&&d.own.includes(k)),up={};for(const k in UP){const l=nn(d.up?.[k],UP[k][2])|0;if(l)up[k]=l}
 const r={gold:Math.floor(nn(d.gold,1e12)),up,own,ch:own.includes(d.ch)?d.ch:'znec',best:{k:nn(d.best?.k),t:nn(d.best?.t)},st:undefined,co:d.co?{runs:0,wins:0,t:0,k:0,...only(d.co,['runs','wins','t','k'])}:undefined},t=d.st;
 if(t&&t.n){const W=Object.keys(WP),M=Object.keys(MON),m=t.m||{},K={kill:M,by:M,dmg:W,wr:W,hr:H,ht:H,hk:H,when:[...Array(13).keys()].map(String)};
  r.st={since:nn(t.since,8e15)||Date.now(),n:only(t.n,['runs','deaths','wins','quits','time','kills','lvl','dmg','gold','evo','crit','taken','way','amok','boss','big','prop','gems','wind','truhla','kolac','medovina']),m:Object.fromEntries(Object.keys(K).map(q=>[q,only(m[q],K[q])])),b:{lvl:nn(t.b?.lvl),max:nn(t.b?.max)},
   h:(Array.isArray(t.h)?t.h:[]).slice(0,50).filter(h=>Array.isArray(h)&&H.includes(h[3])&&['win','dead','quit'].includes(h[4])).map(h=>[nn(h[0]),nn(h[1]),nn(h[2]),h[3],h[4],M.includes(h[5])?h[5]:''])}}
 r.un=Array.isArray(d.un)?d.un.filter(k=>Object.hasOwn(TASK,k)):undefined;r.tk=d.tk?only(d.tk,TK):undefined;r.map=Object.hasOwn(MAPS,d.map)?d.map:'pole';return adopt(r,!r.un)}
let pend=null;
const say=(x,bad)=>{$('vm').textContent=x?t_(x):'';$('vm').className=bad?'bad':''};
const brief=s=>{const n=Object.values(s.up).reduce((a,b)=>a+b,0);return`${nf(s.gold)} ${t_('grošů')}, ${t_('Úroveň postavy').toLowerCase()} ${n}, ${t_('Hrdinové').toLowerCase()} ${s.own.length}/${Object.keys(CH).length}, ${t_('nejdelší výdrž')} ${mmss(s.best.t)}, ${t_('her')}: ${nf(s.st?.n?.runs||0)}`};
function saveUI(){let u=null;try{u=localStorage.getItem(PREV)}catch{}$('vt').placeholder=t_('Sem vlož text uložené hry');$('vu').hidden=!u||!!pend;$('vc').hidden=!pend;
 if(pend){$('v1').textContent=`${t_('Teď máš')}: ${brief(S)}.`;$('v2').textContent=`${t_('V souboru je')}: ${brief(pend.s)}${pend.at?`, ${t_('uloženo')} ${new Date(pend.at).toLocaleString(en()?'en-GB':'cs-CZ',{dateStyle:'medium',timeStyle:'short'})}`:''}.`}}
function openSave(){audio();pend=null;say('');$('vt').value='';saveUI();show('save')}
async function offer(txt){pend=null;say('');try{pend=await unpack(txt)}catch(e){say(e.message,1)}saveUI();if(pend){$('vy').focus();$('vc').scrollIntoView({block:'nearest'})}}
function use(s){let old=JSON.stringify(S);S={...S,...s,o:S.o};save();try{localStorage.setItem(PREV,old)}catch{}newRun(S.ch,true);chr();maps()}
$('bsv').onclick=openSave;
$('vd').onclick=async()=>{try{const u=URL.createObjectURL(new Blob([await pack()],{type:'text/plain'})),a=document.createElement('a'),d=new Date();a.href=u;a.download=`rye-or-die-${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}.save.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(u),9e3);say('Soubor je připravený ke stažení.')}catch(e){say(e.message,1)}};
$('vk').onclick=async()=>{let x;try{x=await pack()}catch(e){say(e.message,1);return}try{await navigator.clipboard.writeText(x);say('Zkopírováno.')}catch{$('vt').value=x;$('vt').focus();$('vt').select();say('Kopírování nevyšlo. Text je označený níže, zkopíruj ho ručně.',1)}};
$('vf').onclick=()=>$('vi').click();
$('vi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)offer(f.size>1e6?'':await f.text())};
$('vl').onclick=()=>offer($('vt').value);
$('vy').onclick=()=>{if(!pend)return;const s=pend.s;pend=null;use(s);$('vt').value='';saveUI();say('Hotovo, postup je načtený.');$('vu').focus()};
$('vn').onclick=()=>{pend=null;saveUI();say('Nic se nezměnilo.');$('vf').focus()};
$('vu').onclick=()=>{try{const s=JSON.parse(localStorage.getItem(PREV));if(!s)return;use(adopt({st:undefined,...s},!s.un));localStorage.removeItem(PREV);saveUI();say('Původní postup je zpátky.');$('vd').focus()}catch{}};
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
/* ---------- performance readout, F3 ---------- */
let perf=null;const PF={f:[],s:[],d:[],at:0};
function meter(on=!perf){if(!on){perf?.remove();perf=null;return}perf=document.createElement('pre');perf.id='perf';perf.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99;margin:0;padding:8px 10px;background:rgba(20,8,12,.85);color:#fff;font:600 13px/1.45 ui-monospace,Consolas,monospace;pointer-events:none;white-space:pre';document.body.append(perf);PF.f=[];PF.s=[];PF.d=[];PF.at=0;
 const e=GLx?.gl.getExtension('WEBGL_debug_renderer_info');PF.gpu=e?GLx.gl.getParameter(e.UNMASKED_RENDERER_WEBGL).replace(/^ANGLE \((.*)\)$/,'$1'):'?'}
// f: time between two frames, s: simulation, d: drawing calls; all in ms, over the last 5 seconds at 60 fps
function measure(f,s,d){if(f>1e3)return;for(const[k,v]of[['f',f],['s',s],['d',d]]){PF[k].push(v);if(PF[k].length>300)PF[k].shift()}PF.at+=f;if(PF.at<500)return;PF.at=0;
 const o=k=>PF[k].slice().sort((a,b)=>a-b),q=(a,p)=>a[Math.min(a.length-1,a.length*p|0)],A=o('f'),B=o('s'),D=o('d'),n=v=>v.toFixed(1).padStart(5),av=A.reduce((a,b)=>a+b,0)/A.length;
 perf.textContent=`v${VERSION}   ${t_('Výkon (F3 skryje)')}\nFPS   ${n(1000/av)}   ${t_('nejhorší 1 %')} ${n(1000/q(A,.99))}\n${t_('simulace')} ${n(q(B,.5))} ms   ${t_('špička')} ${n(q(B,.99))} ms\n${t_('kreslení')} ${n(q(D,.5))} ms   ${t_('špička')} ${n(q(D,.99))} ms\n${t_('v poli')} ${G.E.length}   ${t_('horda')} ${Math.round(capF*100)} %   ${spl(SPD[S.o.sp])}${am()?'   Amok':''}\n${innerWidth*DPR|0}×${innerHeight*DPR|0}   ${VW}×${VH}\n${PF.gpu}`}
addEventListener('keydown',e=>{if(e.code=='F3'){e.preventDefault();if(!e.repeat)meter()}});
/* ---------- loop ---------- */
let lt=0,acc=0,ht=0,ck=0;
function frame(n){requestAnimationFrame(frame);const gap=n-lt,real=Math.min(.05,gap/1000||0),m0=perf&&performance.now();lt=n;pads();
 if(online())netFrame(real);
 else if(!paused){let sp=demo?1:SPD[S.o.sp];if(slow>0){slow-=real;sp=Math.min(sp,.3)}acc+=real*sp;const t0=performance.now();let cut=0;while(acc>=DT&&!paused){acc-=DT;step();if(performance.now()-t0>15){cut=acc>DT;acc=0;break}}
  capF=cl(capF*(cut?.985:1.002),.3,1)}
 const m1=perf&&performance.now();draw(real);post(paused&&!online()?0:real);if(perf)measure(gap,m1-m0,performance.now()-m1);ht+=real;if(ht>.12){ht=0;hud();if(!demo&&!G.over&&(ck=++ck%8)==0)check(G)}}
window.__g={get net(){return net},get duo(){return duo},get G(){return G},step,start,S,get run(){return run},mk:(...a)=>run.mk(...a),set demo(v){demo=v},get paused(){return paused},auto(v){G.auto=v},spawn:()=>run.spawn(),newRun,get capF(){return capF},draw};
function lang(l){S.o.lang=l;save();document.documentElement.lang=l;for(const e of document.querySelectorAll('[data-t]')){e.dataset.t||=e.textContent.trim();e.textContent=t_(e.dataset.t)}$('blang').textContent=en()?'Česky':'English';spdBar();chr();maps();hints()}
$('blang').onclick=()=>lang(en()?'cs':'en');
for(const e of document.querySelectorAll('.ver'))e.textContent='v'+VERSION;
menu();lang(S.o.lang);{const c=/[?&]room=([a-z]{4})\b/i.exec(location.search);if(c){$('oc').value=c[1].toUpperCase();openOnline();history.replaceState(null,'',location.pathname)}
 let o=null;try{o=JSON.parse(sessionStorage.getItem(SEAT))}catch{}if(o?.key&&!c){room();show('online');oMsg('Vracím tě do hry…');dial({t:'back',proto:RyeNet.PROTO,code:o.code,key:o.key})}}requestAnimationFrame(frame);
}
