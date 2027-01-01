// The desktop window around the web game. The page has no access to Node.js or to the disk.
'use strict';
const {app,BrowserWindow,protocol,net,session,shell,Menu}=require('electron');
const path=require('path'),{pathToFileURL}=require('url');
const GAME=path.join(__dirname,'game'),HOME='app://game/index.html';
const CSP="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' ws: wss:; object-src 'none'; base-uri 'none'; form-action 'none'";

app.commandLine.appendSwitch('force_high_performance_gpu'); // the discrete card on machines with two
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true,codeCache:true}}]);
if(!app.requestSingleInstanceLock())app.quit();

let win=null;
function open(){
 win=new BrowserWindow({width:1280,height:720,minWidth:640,minHeight:360,fullscreen:!process.argv.includes('--windowed'),backgroundColor:'#1a0c10',show:false,autoHideMenuBar:true,
  webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,spellcheck:false,devTools:!app.isPackaged}});
 win.once('ready-to-show',()=>win.show());
 win.webContents.on('before-input-event',(e,i)=>{if(i.type=='keyDown'&&!i.isAutoRepeat&&(i.key=='F11'||i.alt&&i.key=='Enter')){e.preventDefault();win.setFullScreen(!win.isFullScreen())}});
 win.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith('https://'))shell.openExternal(url);return{action:'deny'}});
 win.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('app://game/'))e.preventDefault()});
 win.on('closed',()=>{win=null});
 win.loadURL(HOME)}

app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
app.on('window-all-closed',()=>app.quit());
app.whenReady().then(()=>{
 Menu.setApplicationMenu(null);
 protocol.handle('app',async q=>{
  const u=new URL(q.url),f=path.normalize(path.join(GAME,decodeURIComponent(u.pathname)));
  if(u.host!='game'||!f.startsWith(GAME+path.sep))return new Response('Not found',{status:404});
  const r=await net.fetch(pathToFileURL(f).toString()).catch(()=>null);
  if(!r)return new Response('Not found',{status:404});
  const h=new Headers(r.headers);h.set('Content-Security-Policy',CSP);h.set('X-Content-Type-Options','nosniff');
  return new Response(r.body,{status:r.status,headers:h})});
 // copying a saved game is the only thing the page may ask for
 const ok=p=>p=='clipboard-sanitized-write'||p=='fullscreen';
 session.defaultSession.setPermissionRequestHandler((w,p,cb)=>cb(ok(p)));
 session.defaultSession.setPermissionCheckHandler((w,p)=>ok(p));
 open()});
