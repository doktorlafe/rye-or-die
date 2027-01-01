// The online server with real connections. Needs its one dependency: cd server && npm install
const test=require('node:test'),assert=require('node:assert/strict');let ws;try{ws=require('../server/node_modules/ws')}catch{}
if(!ws)test('online server',{skip:'run npm install in server/'},()=>{});else{
process.env.PORT='0';process.env.BACK_SECONDS='1';console.log=()=>{};
const{server,rooms,stop}=require('../server/server.js'),{PROTO,unpack}=require('../net.js');
const wait=async f=>{for(let i=0;i<400;i++){const v=f();if(v)return v;await new Promise(r=>setTimeout(r,10))}throw Error('timeout: '+f)};
const join=async first=>{const c={msg:[],snap:[],ws:new ws(`ws://127.0.0.1:${server.address().port}/ws`)};c.ws.binaryType='arraybuffer';c.ws.on('message',(d,b)=>b?c.snap.push(unpack(d)):c.msg.push(JSON.parse(Buffer.from(d))));c.send=o=>c.ws.send(typeof o=='string'?o:JSON.stringify(o));c.last=t=>c.msg.findLast(m=>m.t==t);await new Promise(r=>c.ws.on('open',r));if(first)c.send({proto:PROTO,...first});return c};
const pair=async()=>{const a=await join({t:'new',ch:'znec',up:{zdr:99,sila:-3,evil:1}}),r=await wait(()=>a.last('room')),b=await join({t:'join',code:r.code.toLowerCase(),ch:'kov'});await wait(()=>a.last('room').pl.length==2);return[a,b,r.code]};
test.before(()=>server.listening||new Promise(r=>server.once('listening',r)));test.after(()=>{stop()});
test('two players join by code, play and see the same run',async()=>{const[a,b,code]=await pair();assert.ok(a.last('room').host);assert.ok(!b.last('room').host);b.send({t:'start'});a.send({t:'start'});await wait(()=>a.snap.length>5&&b.snap.length>5);
 const G=rooms.get(code).run.G;assert.equal(G.pl[0].b.hp,55+20+12*(await import('../sim.js')).default.UP.zdr[2]);assert.equal(G.pl[1].ch,'kov');
 b.send({t:'i',s:1,x:50,y:0});await wait(()=>b.snap.at(-1).p[1][0]>40);assert.ok(G.pl[1].x-18<68*1.2*(G.t+.1));assert.equal(b.snap.at(-1).sq,1);await wait(()=>a.snap.at(-1).p[1][0]>40);
 G.xp=15;await wait(()=>a.snap.some(s=>s.me?.[0]));a.send({t:'c',a:0});await wait(()=>!G.pl[0].offer);assert.ok(G.pl[1].offer);
 for(const x of['x','{','null','[]','{"t":"constructor"}','{"t":"i","x":"a","a":[null,{}]}','{"t":"c","a":{"x":1}}','{"t":"view","v":[1e99,-1]}'])b.send(x);await new Promise(r=>setTimeout(r,60));assert.ok(Number.isFinite(G.pl[1].x));
 b.send({t:'leave'});await wait(()=>G.pl[1].gone);a.ws.close();await wait(()=>!rooms.has(code))});
test('a lost player can come back, later a bot hero is given up',async()=>{const[a,b,code]=await pair(),key=b.last('room').key;a.send({t:'start'});await wait(()=>b.snap.length);b.ws.terminate();await wait(()=>!a.last('room').pl[1].on);const G=rooms.get(code).run.G;
 const c=await join({t:'back',code,key});await wait(()=>c.snap.length>3);assert.equal(c.last('go').i,1);assert.ok(c.snap[0].iv&&c.snap[0].me);const d=await join({t:'back',code,key:'wrong'});await wait(()=>d.last('err'));c.ws.terminate();await wait(()=>G.pl[1].gone);assert.ok(!G.over);a.ws.close();d.ws.close();await wait(()=>!rooms.has(code))});
test('the end is announced and the room stays for another run',async()=>{const[a,b,code]=await pair();a.send({t:'start'});await wait(()=>b.snap.length);const r=rooms.get(code);for(const h of r.run.G.pl){h.down=1;h.hp=0}r.run.G.over=true;r.run.G.endT=.1;const e=await wait(()=>b.last('end'));assert.equal(e.how,'dead');a.send({t:'start'});await wait(()=>r.run);a.ws.close();b.ws.close();await wait(()=>!rooms.has(code))});
test('wrong code, old version and a full room are refused',async()=>{const x=await join({t:'join',code:'ZZZZ'});assert.equal((await wait(()=>x.last('err'))).m,'nocode');const o=await join({t:'new',proto:-1});assert.equal((await wait(()=>o.last('err'))).m,'version');
 const[a,b,code]=await pair(),c=await join({t:'join',code}),d=await join({t:'join',code});await wait(()=>a.last('room').pl.length==4);const e=await join({t:'join',code});assert.equal((await wait(()=>e.last('err'))).m,'roomfull');for(const q of[x,o,a,b,c,d,e])q.ws.close();await wait(()=>!rooms.size)});
}
