// node --test    The simulation must run without a browser and give the same run for the same seed and inputs.
const test=require('node:test'),assert=require('node:assert/strict'),{createRun,UP,need}=require('../sim.js');
const sum=r=>{const G=r.G;return JSON.stringify([G.tick,G.x,G.y,G.hp,G.xp,G.lvl,G.gold,G.cents,G.kills,G.W,G.P,G.ev,G.s,r.rng,G.E.map(e=>[e.ty,e.x,e.y,e.hp])])};
const input=i=>({x:Math.cos(i/90),y:Math.sin(i/140),aim:i%600<300?[1,i%7-3]:null});
const auto={auto:1,bonus:1};
const make=(seed,o={})=>{const r=createRun({seed,opt:auto,up:{sila:5,zdr:6,reg:5,arm:3},...o});r.G.hp=r.G.m.hp=r.G.b.hp=5000;return r};
test('same seed and inputs, same run',()=>{const a=make(7),b=make(7);for(let i=0;i<9000;i++){a.step(input(i));b.step(input(i))}assert.ok(a.G.kills>100);assert.equal(sum(a),sum(b))});
test('another seed, another run',()=>{const a=make(7),b=make(8);for(let i=0;i<600;i++){a.step(input(i));b.step(input(i))}assert.notEqual(sum(a),sum(b))});
test('runs in one process do not touch each other',()=>{const a=make(7),b=make(7);for(let i=0;i<3000;i++)a.step(input(i));const c=make(99,{ch:'kov'});for(let i=0;i<3000;i++){b.step(input(i));c.step(null)}assert.equal(sum(a),sum(b))});
test('callbacks do not change the run',()=>{let n=0;const on=new Proxy({},{get:()=>()=>{n++;Math.random()}}),a=make(7),b=make(7,{on});for(let i=0;i<3000;i++){a.step(input(i));b.step(input(i))}assert.ok(n>100);assert.equal(sum(a),sum(b))});
test('a level waits for a choice, and every level gets one',()=>{const got=[],r=createRun({seed:3,on:{level:d=>got.push(d)}});r.G.hp=r.G.m.hp=1e6;r.G.xp=need(1)+need(2);r.step(null);assert.equal(r.G.lvl,3);assert.equal(got.length,1);assert.equal(r.G.q,1);r.give(got[0][0]);assert.equal(r.levelUp(),true);assert.equal(got.length,2);assert.equal(r.G.q,0)});
test('a full run ends at noon with a win',()=>{const end=[],r=createRun({seed:5,up:Object.fromEntries(Object.keys(UP).map(k=>[k,UP[k][2]])),opt:auto,on:{end:w=>end.push(w)}});const G=r.G;G.W={kosa:6,sekery:6,cepy:6,perun:6,mlyn:6};G.ev={kosa:1,sekery:1,cepy:1,perun:1,mlyn:1};G.b.dmg=60;G.b.hp=G.hp=1e6;r.give(['slivovice',0]);G.bot=1;G.t=690;let i=0;while(!end.length&&i++<12000)r.step();assert.deepEqual(end,[true]);assert.ok(G.won);assert.ok(Number.isInteger(G.gold))});
