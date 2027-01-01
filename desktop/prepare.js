// Copies the game from the repository root into game/ and makes it work offline: local fonts and the address of the game server.
'use strict';
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),out=path.join(__dirname,'game');
const {SERVER='wss://ryeordie.laferrari.eu/ws'}=process.env;
if(!/^wss?:\/\/[\w.:-]+\/[\w/-]*$/.test(SERVER))throw Error('SERVER must look like wss://host/ws');
// room links open the web page of the same server, which runs the same version
const PAGE=SERVER.replace(/^ws/,'http').replace(/\/[^/]*$/,'/');
const version=/const VERSION='([^']+)'/.exec(fs.readFileSync(path.join(root,'game.js'),'utf8'))[1],own=require('./package.json').version;
if(version!=own)throw Error(`game.js is ${version} but desktop/package.json is ${own}`);
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
for(const f of['sim.js','net.js','game.js'])fs.copyFileSync(path.join(root,f),path.join(out,f));
fs.cpSync(path.join(__dirname,'fonts'),path.join(out,'fonts'),{recursive:true});
fs.writeFileSync(path.join(out,'server.js'),`globalThis.RYE_SERVER=${JSON.stringify(SERVER)};globalThis.RYE_PAGE=${JSON.stringify(PAGE)};\n`);
let h=fs.readFileSync(path.join(root,'index.html'),'utf8');
const swap=(re,to)=>{if(!re.test(h))throw Error('index.html changed, not found: '+re);h=h.replace(re,to)};
swap(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/,'<link rel="stylesheet" href="fonts/fonts.css">');
h=h.replace(/<link rel="preconnect"[^>]*>\s*/g,'');
swap(/<script src="sim\.js"><\/script>/,'<script src="server.js"></script>\n<script src="sim.js"></script>');
fs.writeFileSync(path.join(out,'index.html'),h);
console.log(`game ${version} ready, server ${SERVER}`);
