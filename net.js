/* Rye or Die: the format of online play, shared by the server and the browser.
 A snapshot is one binary message: the length of a JSON part, the JSON part, then what the player can see:
 five lists (enemies, shots of heroes, shots of enemies, gems, pickups), each a count and records of fixed size.
 Positions are relative to the origin in the JSON part (o: [x, y]), in eighths of a pixel. */
(root=>{
const PROTO=3,RATE=3; // PROTO: bump when the messages change; RATE: simulation steps between two snapshots
const TY=['imp','umr','bub','blu','vlk','vod','hej','cert','pol','snop','mur','div','par','jez','san','klek'],SC=[1,2,3,1.6],PK=['gros','kolac','podkova','medovina','truhla'],WK=['kosa','sekery','cepy','vidle','smola','perun','mlyn','zvon','srpy','hromnice','vcely','kohout','meluzina'];
const TAU=Math.PI*2,enc=new TextEncoder(),dec=new TextDecoder();
function pack(json,G,ox,oy,w,h){const s=enc.encode(JSON.stringify(json)),X=w/2+50,Y=h/2+70,far=Math.abs,see=o=>far(o.x-ox)<X&&far(o.y-oy)<Y;
 const L=[G.E,G.pr,G.eb,G.gm,G.pk].map((a,i)=>{const r=a.filter(see);if(r.length>1600)r.length=1600;return r}),size=[7,9,7,7,5];
 const B=new ArrayBuffer(4+s.length+L.reduce((a,l,i)=>a+2+l.length*size[i],0)),u=new Uint8Array(B),v=new DataView(B);v.setUint32(0,s.length);u.set(s,4);let p=4+s.length;
 const u8=n=>v.setUint8(p++,n),u16=n=>{v.setUint16(p,n);p+=2},at=o=>{v.setInt16(p,Math.round((o.x-ox)*8));v.setInt16(p+2,Math.round((o.y-oy)*8));p+=4};
 u16(L[0].length);for(const e of L[0]){u16(e.id);at(e);u8(TY.indexOf(e.ty)|(e.fl>0?16:0)|Math.max(0,SC.indexOf(e.sc))<<5)}
 u16(L[1].length);for(const o of L[1]){u16(o.id);at(o);u8(WK.indexOf(o.k));u8(Math.round((o.rot%TAU+TAU)%TAU/TAU*255));u8(Math.min(255,Math.round(o.sc*16)))}
 u16(L[2].length);for(const o of L[2]){u16(o.id);at(o);u8(o.k?1:0)}
 u16(L[3].length);for(const o of L[3]){u16(o.id);at(o);u8(Math.min(255,Math.ceil(o.v)))}
 u16(L[4].length);for(const o of L[4]){at(o);u8(PK.indexOf(o.t))}
 return u}
function unpack(B){const v=new DataView(B),n=v.getUint32(0),s=JSON.parse(dec.decode(new Uint8Array(B,4,n))),[ox,oy]=s.o;let p=4+n;
 const u8=()=>v.getUint8(p++),u16=()=>{p+=2;return v.getUint16(p-2)},at=()=>{p+=4;return{x:ox+v.getInt16(p-4)/8,y:oy+v.getInt16(p-2)/8}},list=f=>Array.from({length:u16()},f);
 s.E=list(()=>{const id=u16(),e=at(),b=u8();e.id=id;e.ty=TY[b&15];e.fl=b&16?1:0;e.sc=SC[b>>5&3];e.ph=id%90/10;e.prop=e.ty=='snop';return e});
 s.pr=list(()=>{const id=u16(),o=at();o.id=id;o.k=WK[u8()];o.rot=u8()/255*TAU;o.sc=u8()/16;return o});
 s.eb=list(()=>{const id=u16(),o=at();o.id=id;o.k=u8();return o});
 s.gm=list(()=>{const id=u16(),o=at();o.id=id;o.v=u8();return o});
 s.pk=list(()=>{const o=at();o.t=PK[u8()];return o});return s}
const X={PROTO,RATE,pack,unpack};
if(typeof module=='object'&&module.exports)module.exports=X;else root.RyeNet=X})(globalThis);
