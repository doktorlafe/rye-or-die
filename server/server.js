/* Rye or Die: online co-op server. Rooms of two to four players joined by a code; the whole run is computed here.
 Players send only their direction and choices, and get what they can see.
 Environment: PORT (8080), HOST (127.0.0.1), MAX_ROOMS (10), ORIGINS (allowed page addresses separated by commas, empty: any).
 GET /health reports load. The game's own files are served too, so the server can be tried without a web server. */
'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const{WebSocketServer}=require('ws'),{createRun,CH,UP,WP,PS,MAPS,DT}=require('../sim.js'),{PROTO,RATE,pack}=require('../net.js');
const env=process.env,PORT=+(env.PORT??8080),HOST=env.HOST||'127.0.0.1',MAX_ROOMS=+(env.MAX_ROOMS||10),ORIGINS=(env.ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
const BACK=+(env.BACK_SECONDS||60)*1000,MAX_EV=70,LETTERS='ABCDEFGHJKLMNPQRSTUVWXYZ';
const rooms=new Map(),num=(v,a,b,d=0)=>Number.isFinite(v)?Math.min(b,Math.max(a,v)):d,round=(v,k=10)=>Math.round(v*k)/k;
const log=(...a)=>console.log(new Date().toISOString(),...a);
/* ---------- what comes from the browser is never trusted ---------- */
const hero=ch=>typeof ch=='string'&&Object.hasOwn(CH,ch)?ch:'znec';
const upgrades=u=>{const r={};if(u&&typeof u=='object')for(const k in UP){const l=Math.floor(num(u[k],0,UP[k][2]));if(l)r[k]=l}return r};
// what the player's cards may offer; anything unknown is dropped, and a list that is too short means everything
const mapOf=m=>typeof m=='string'&&Object.hasOwn(MAPS,m)?m:'pole';
const poolOf=a=>{const r=Array.isArray(a)?[...new Set(a.slice(0,99))].filter(k=>typeof k=='string'&&(Object.hasOwn(WP,k)||Object.hasOwn(PS,k))):[];return r.length>5?r:undefined};
// visible characters only, at most n
const nameOf=(s,n=14)=>typeof s=='string'?[...s.slice(0,200).normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').replace(/\s+/g,' ').trim()].slice(0,n).join('').trim():'';
const viewOf=v=>Array.isArray(v)?{w:num(v[0],200,800,480),h:num(v[1],200,800,270)}:{w:480,h:270};
const same=(a,b)=>{const h=s=>crypto.createHash('sha256').update(s).digest();return crypto.timingSafeEqual(h(a),h(b))};
/* ---------- the list of lobbies, for everyone who is not in one ---------- */
let stale=false;
const list=()=>JSON.stringify({t:'list',l:[...rooms.values()].filter(r=>r.pl.length).map(r=>({code:r.code,name:r.name,n:r.pl.length,lock:!!r.pass,run:!!r.run,map:r.map})).sort((a,b)=>a.run-b.run)});
function tell(){if(!stale)return;stale=false;const s=list();for(const ws of wss.clients)if(ws.browse&&!ws.room&&ws.readyState==1&&ws.bufferedAmount<1e5)ws.send(s)}
/* ---------- rooms ---------- */
class Room{
 constructor(m){do this.code=Array.from({length:4},()=>LETTERS[crypto.randomInt(LETTERS.length)]).join('');while(rooms.has(this.code));this.pl=[];this.run=null;this.map=mapOf(m.map);this.ms=0;this.cap=1;this.idle=performance.now();this.name=nameOf(m.title,24)||`Lobby ${nameOf(m.name)||this.code}`;this.pass=typeof m.pass=='string'?m.pass.slice(0,32):'';this.bad=0;rooms.set(this.code,this);log('room',this.code,'opened')}
 say(p,o){if(p.ws?.readyState==1)p.ws.send(JSON.stringify(o))}
 lobby(){stale=true;const on=this.pl.findIndex(p=>p.ws);for(const[i,p]of this.pl.entries())this.say(p,{t:'room',code:this.code,name:this.name,lock:!!this.pass,map:this.map,key:p.key,i,host:i==on,run:!!this.run,pl:this.pl.map(q=>({name:q.name,ch:q.ch,on:!!q.ws}))})}
 add(ws,m){const p={ws,key:crypto.randomBytes(12).toString('hex'),name:nameOf(m.name),ch:hero(m.ch),up:upgrades(m.up),pool:poolOf(m.pool),view:viewOf(m.v),auto:!!m.auto,inp:null,seq:0,ev:[],iv:'',me:'',gone:0};this.pl.push(p);ws.room=this;ws.p=p;this.lobby();return p}
 back(ws,p){if(p.ws&&p.ws!=ws){p.ws.room=null;p.ws.close(4001,'replaced')}clearTimeout(p.timer);p.ws=ws;ws.room=this;ws.p=p;p.iv=p.me='';p.ev=[];p.inp=null;p.at=performance.now();this.lobby();if(this.run)this.say(p,{t:'go',i:p.i,names:this.names,map:this.map})}
 // a lost connection (or a browser tab in the background, see tick): a bot plays for the hero until the player is back or the time is up
 lost(p){p.ws=null;p.inp=null;p.timer=setTimeout(()=>this.remove(p),this.run?BACK:BACK/2);this.lobby()}
 remove(p){clearTimeout(p.timer);if(p.ws){p.ws.room=null;p.ws.p=null}this.pl=this.pl.filter(q=>q!=p);if(this.run)this.run.leave(p.i);if(!this.pl.length)this.close();else this.lobby()}
 close(){this.run=null;for(const p of this.pl)clearTimeout(p.timer);rooms.delete(this.code);stale=true;log('room',this.code,'closed')}
 start(){if(this.run)return;if(this.pl.filter(p=>p.ws).length<2)return;for(const p of this.pl)if(!p.ws)clearTimeout(p.timer);this.pl=this.pl.filter(p=>p.ws);
  this.acc=0;this.ms=0;this.n=0;const all=(x,y,e)=>{for(const p of this.pl){if(!p.ws)continue;const h=G.pl[p.i],v=p.view;if(x!==null&&(Math.abs(x-h.x)>v.w/2+60||Math.abs(y-h.y)>v.h/2+60))continue;if(p.ev.length<MAX_EV||x===null)p.ev.push(e)}};
  const what=e=>[e.ty,e.sc,round(e.x),round(e.y)],I=Math.round;
  const on={hit:(e,d,c,kx,ky)=>{if(c||Math.random()<.5)all(e.x,e.y,['hit',what(e),I(d),c?1:0,I(kx),I(ky)])},smash:e=>all(e.x,e.y,['smash']),die:(e,kx,ky)=>all(e.x,e.y,['die',what(e),I(kx),I(ky),e.boss?1:0]),
   amok:h=>all(null,0,['amok',h.i]),hurt:(d,h)=>all(h.x,h.y,['hurt',I(d),h.i]),wind:h=>all(null,0,['wind',h.i]),dead:h=>all(null,0,['dead',h.i]),down:h=>all(null,0,['down',h.i]),up:h=>all(null,0,['up',h.i]),
   nova:(x,y,r)=>all(x,y,['nova',I(x),I(y),I(r)]),slash:(a,r,arc,n,h)=>all(h.x,h.y,['slash',round(a,100),I(r),round(arc,100),n?1:0,h.i]),bolt:(x,y)=>all(x,y,['bolt',I(x),I(y)]),bell:()=>all(null,0,['bell']),
   gem:()=>{},pick:(t,h)=>this.to(h,['pick']),boss:e=>all(null,0,['boss',e.boss]),auto:(c,h)=>this.to(h,['auto',c]),level:(d,h)=>this.to(h,['level']),chest:(res,ev,a,h)=>this.to(h,['chest',res,ev||0]),end:w=>{this.ended=w?'win':'dead'}};
  this.ended='';this.run=createRun({heroes:this.pl.map(p=>({ch:p.ch,up:p.up,pool:p.pool})),map:this.map,split:true,seed:crypto.randomInt(4294967296),on});const G=this.run.G;
  for(const[i,p]of this.pl.entries()){Object.assign(p,{i,at:performance.now(),inp:null,seq:0,ev:[],iv:'',me:'',out:false});G.pl[i].view=p.view;G.pl[i].auto=p.auto}
  this.last=performance.now();log('room',this.code,'started with',this.pl.length,'players');this.lobby();this.names=this.pl.map(p=>p.name);for(const p of this.pl)this.say(p,{t:'go',i:p.i,names:this.names,map:this.map})}
 to(h,e){const p=this.pl.find(p=>p.i==h.i);if(p?.ws)p.ev.push(e)}
 tick(now){const r=this.run;if(!r)return;this.acc=Math.min(.1,this.acc+(now-this.last)/1000);this.last=now;
  while(this.acc>=DT&&this.run){this.acc-=DT;const inp=[];for(const p of this.pl){inp[p.i]=p.inp;r.G.pl[p.i].bot=!p.ws||now-p.at>3000}const t=performance.now();r.G.cap=this.cap;r.step(inp);
   const ms=performance.now()-t;this.ms+=(ms-this.ms)*.02;this.cap=num(this.cap*(this.ms>6?.998:1.001),.3,1);
   if(++this.n%RATE==0||this.ended)for(const p of this.pl)this.snap(p);if(this.ended)this.finish()}}
 snap(p){const ws=p.ws;if(!ws||ws.readyState!=1||ws.bufferedAmount>2e5)return;const G=this.run.G,h=G.pl[p.i],ox=Math.round(h.x),oy=Math.round(h.y),s={o:[ox,oy],k:G.tick,t:round(G.t,100),sq:p.seq,x:round(G.xp),l:G.lvl,ki:G.kills,g:G.gold,n:G.E.length,over:G.over?1:0,
   b:G.boss?[G.boss.boss,round(G.boss.hp/G.boss.mh,1000)]:0,
   p:G.pl.map(q=>[round(q.x),round(q.y),q.face,q.mv?1:0,Math.ceil(q.hp),Math.round(q.m.hp),q.fl>0?1:0,round(Math.max(0,q.inv)),round(Math.max(0,q.amT)),round(q.amok/q.amN,100),round(q.orb%6.2832*1,100),round(this.run.aimA(q),100),q.down,round(q.rev),q.gone?1:0,q.kills,Math.round(q.dmg)]),
   fl:G.pool.filter(o=>Math.abs(o.x-ox)<p.view.w/2+90&&Math.abs(o.y-oy)<p.view.h/2+90).map(o=>[Math.round(o.x),Math.round(o.y),Math.round(o.r),round(o.t)]),ev:p.ev};
  const iv=JSON.stringify(G.pl.map(q=>[q.ch,q.W,q.P,q.ev,{ar:q.m.ar,n:q.m.n}])),me=JSON.stringify([h.offer,h.q,h.rer,h.m,h.b.gold]);if(iv!=p.iv){p.iv=iv;s.iv=JSON.parse(iv)}if(me!=p.me){p.me=me;s.me=JSON.parse(me)}
  ws.send(pack(s,G,ox,oy,p.view.w,p.view.h),{binary:true});p.ev=[]}
 finish(){const G=this.run.G,o={t:'end',how:this.ended,time:round(G.t,100),kills:G.kills,lvl:G.lvl,gold:G.gold,dmgBy:G.dmgBy,ev:Object.assign({},...G.pl.map(h=>h.ev)),by:G.by,kt:G.kt,s:G.s,pl:G.pl.map(h=>[h.kills,Math.round(h.dmg)])};
  log('room',this.code,'ended',this.ended,Math.round(G.t)+'s',G.kills,'killed');this.run=null;this.ended='';for(const p of this.pl)this.say(p,o);this.idle=performance.now();this.lobby()}
}
/* ---------- messages ---------- */
const fail=(ws,m)=>ws.send(JSON.stringify({t:'err',m}));
const MSG={
 new(ws,m){if(m.proto!=PROTO)return fail(ws,'version');if(ws.room)return;if(rooms.size>=MAX_ROOMS)return fail(ws,'full');new Room(m).add(ws,m)},
 list(ws,m){if(m.proto!=PROTO)return fail(ws,'version');ws.browse=true;if(!ws.room)ws.send(list())},
 join(ws,m){if(m.proto!=PROTO)return fail(ws,'version');if(ws.room)return;const r=rooms.get(String(m.code).toUpperCase());if(!r)return fail(ws,'nocode');if(r.run)return fail(ws,'running');if(r.pl.length>=4)return fail(ws,'roomfull');
  // guessing: ten wrong passwords on a connection, thirty a minute on a lobby
  if(r.pass){if(typeof m.pass!='string')return ws.send(JSON.stringify({t:'err',m:'needpass',code:r.code,name:r.name}));if(ws.tries>=10||r.bad>=30)return fail(ws,'tries');if(!same(m.pass,r.pass)){ws.tries++;r.bad++;setTimeout(()=>r.bad--,6e4).unref();return fail(ws,'badpass')}}r.add(ws,m)},
 kick(ws,m,r,p){if(!r||r.run||r.pl.find(q=>q.ws)!=p)return;const q=r.pl[num(m.i,0,9,-1)|0];if(!q||q==p)return;const w=q.ws;r.remove(q);if(w)fail(w,'kicked')},
 back(ws,m){if(m.proto!=PROTO)return fail(ws,'version');if(ws.room)return;const r=rooms.get(String(m.code)),p=r?.pl.find(p=>p.key===m.key);if(!p)return fail(ws,'lost');r.back(ws,p)},
 map(ws,m,r,p){if(r&&!r.run&&r.pl.find(q=>q.ws)==p){r.map=mapOf(m.map);r.lobby()}},
 hero(ws,m,r,p){if(r&&!r.run){p.ch=hero(m.ch);r.lobby()}},
 // used from the next run on
 up(ws,m,r,p){if(p){p.up=upgrades(m.up);p.pool=poolOf(m.pool)}},
 name(ws,m,r,p){if(r&&!r.run){p.name=nameOf(m.name);r.lobby()}},
 start(ws,m,r,p){if(r&&r.pl.find(q=>q.ws)==p)r.start()},
 i(ws,m,r,p){if(!r?.run)return;const a=Array.isArray(m.a)?[num(m.a[0],-4e3,4e3),num(m.a[1],-4e3,4e3)]:null;p.at=performance.now();p.inp={x:num(m.x,-1,1),y:num(m.y,-1,1),aim:a&&(a[0]||a[1])?a:null};p.seq=num(m.s,0,1e9)},
 view(ws,m,r,p){if(p){p.view=viewOf(m.v);if(r.run)r.run.G.pl[p.i].view=p.view}},
 auto(ws,m,r,p){if(p){p.auto=!!m.on;if(r.run)r.run.G.pl[p.i].auto=p.auto}},
 c(ws,m,r,p){if(!r?.run)return;if(m.a=='re')r.run.reroll(p.i);else if(m.a=='skip')r.run.skip(p.i);else r.run.choose(num(m.a,0,9,-1)|0,p.i)},
 leave(ws,m,r,p){if(r)r.remove(p)},
 ping(ws,m){ws.send(JSON.stringify({t:'pong',n:num(m.n,0,1e15)}))}};
/* ---------- http ---------- */
const ROOT=path.join(__dirname,'..'),FILES={'/':['index.html','text/html'],'/index.html':['index.html','text/html'],'/game.js':['game.js','text/javascript'],'/sim.js':['sim.js','text/javascript'],'/net.js':['net.js','text/javascript']};
const server=http.createServer((q,a)=>{const u=q.url.split('?')[0];
 if(u=='/health'){const R=[...rooms.values()];a.writeHead(200,{'content-type':'application/json','cache-control':'no-store'});a.end(JSON.stringify({ok:true,proto:PROTO,rooms:R.length,running:R.filter(r=>r.run).length,players:wss.clients.size,stepMs:round(Math.max(0,...R.map(r=>r.run?r.ms:0)),100),rssMB:Math.round(process.memoryUsage().rss/1048576)}));return}
 const f=FILES[u];if(!f||q.method!='GET'){a.writeHead(404);a.end();return}fs.readFile(path.join(ROOT,f[0]),(e,d)=>{a.writeHead(e?404:200,{'content-type':f[1]+'; charset=utf-8','cache-control':'no-cache'});a.end(d)})});
const wss=new WebSocketServer({noServer:true,maxPayload:4096,perMessageDeflate:false});
server.on('upgrade',(q,s,h)=>{s.on('error',()=>{});const bad=c=>{s.end(`HTTP/1.1 ${c}\r\nConnection: close\r\n\r\n`)};if(q.url.split('?')[0]!='/ws')return bad('404 Not Found');if(ORIGINS.length&&!ORIGINS.includes(q.headers.origin))return bad('403 Forbidden');if(wss.clients.size>=MAX_ROOMS*4+200)return bad('503 Service Unavailable');wss.handleUpgrade(q,s,h,ws=>wss.emit('connection',ws,q))});
wss.on('connection',ws=>{ws._socket.setNoDelay(true);ws.alive=true;ws.tries=0;ws.budget=200;ws.on('pong',()=>ws.alive=true);ws.on('error',()=>{});
 ws.on('message',(d,bin)=>{if(--ws.budget<0){ws.close(4008,'flood');return}if(bin)return;let m;try{m=JSON.parse(d)}catch{return}if(!m||typeof m!='object'||!Object.hasOwn(MSG,m.t))return;try{MSG[m.t](ws,m,ws.room,ws.p)}catch(e){log('message',m.t,'failed:',e.stack)}});
 ws.on('close',()=>{if(ws.room&&ws.p?.ws==ws)ws.room.lost(ws.p);ws.room=null})});
const news=setInterval(tell,400);
const loop=setInterval(()=>{const now=performance.now();for(const r of rooms.values())try{r.tick(now)}catch(e){log('room',r.code,'failed:',e.stack);r.run=null;for(const p of[...r.pl]){if(p.ws)fail(p.ws,'crash');r.remove(p)}}},8);
const beat=setInterval(()=>{for(const ws of wss.clients)ws.budget=Math.min(300,ws.budget+100)},1000);
// a room nobody starts is closed after half an hour
const pulse=setInterval(()=>{for(const r of[...rooms.values()])if(!r.run&&performance.now()-r.idle>18e5){for(const p of r.pl)if(p.ws)fail(p.ws,'lost');for(const p of[...r.pl])r.remove(p)}
 for(const ws of wss.clients){if(!ws.alive){ws.terminate();continue}ws.alive=false;ws.ping()}},15000);
function stop(){clearInterval(loop);clearInterval(news);clearInterval(beat);clearInterval(pulse);for(const ws of wss.clients)ws.close(1012,'restart');server.close(()=>process.exit(0));setTimeout(()=>process.exit(0),1500).unref()}
if(require.main===module){process.on('SIGTERM',stop);process.on('SIGINT',stop)}
server.listen(PORT,HOST,()=>log(`listening on ${HOST}:${server.address().port}`));
module.exports={server,rooms,stop};
