// Desktop shell. Serves the game folder on a private app:// address, so saves persist and nothing goes over the network.
const {app,BrowserWindow,protocol,net,Menu,shell}=require('electron'),path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true}}]);
const root=path.join(__dirname,'game');
if(process.argv.some(a=>a.startsWith('--selftest=')))app.setPath('userData',require('fs').mkdtempSync(path.join(require('os').tmpdir(),'ballotbox-'))); // never touch a real save
// A .ballotbox file opened from the desktop goes straight into the game
let wait=null;const isBB=f=>/\.ballotbox$/i.test(f||'')&&fs.existsSync(f),argF=a=>a.slice(1).filter(isBB).pop();
function openBB(f){const w=BrowserWindow.getAllWindows()[0];if(!w||!w.ready_){wait=f;return}wait=null;let b;try{if(fs.statSync(f).size>4e7)return;b=fs.readFileSync(f).toString('base64')}catch(e){return}if(w.isMinimized())w.restore();w.focus();w.webContents.executeJavaScript(`(async()=>{for(let i=0;i<150&&document.getElementById('splash');i++)await new Promise(r=>setTimeout(r,200));fileIn(new Blob([Uint8Array.from(atob("${b}"),c=>c.charCodeAt(0))]))})()`).catch(()=>0)}
app.on('open-file',(e,f)=>{e.preventDefault();if(isBB(f))openBB(f)});
if(!process.argv.some(a=>a.startsWith('--selftest=')))if(!app.requestSingleInstanceLock())app.quit();
app.on('second-instance',(e,a)=>{const w=BrowserWindow.getAllWindows()[0];if(w){if(w.isMinimized())w.restore();w.focus()}const f=argF(a);if(f)openBB(f)});
function win(){const w=new BrowserWindow({width:1440,height:900,minWidth:900,minHeight:620,backgroundColor:'#eeece6',title:'The Ballot Box',icon:path.join(__dirname,'build/icon.png'),webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});
 w.webContents.setWindowOpenHandler(({url})=>{if(url.startsWith('https://'))shell.openExternal(url);return{action:'deny'}});w.webContents.on('will-navigate',(e,u)=>{if(!u.startsWith('app://game/'))e.preventDefault()});w.webContents.on('did-finish-load',()=>{w.ready_=1;if(wait)openBB(wait)});w.loadURL('app://game/index.html');return w}
app.whenReady().then(()=>{protocol.handle('app',q=>{const f=path.normalize(path.join(root,decodeURIComponent(new URL(q.url).pathname)));if(f!==root&&!f.startsWith(root+path.sep))return new Response('',{status:403});return net.fetch(pathToFileURL(f).toString())});
 Menu.setApplicationMenu(Menu.buildFromTemplate([...(process.platform=='darwin'?[{role:'appMenu'}]:[]),{label:'Game',submenu:[{role:'togglefullscreen'},{role:'close'}]},{role:'editMenu'},{label:'View',submenu:[{role:'zoomIn'},{role:'zoomOut'},{role:'resetZoom'}]}]));
 wait=wait||argF(process.argv)||null;
 const w=win();const st=process.argv.find(a=>a.startsWith('--selftest='));if(st)selftest(w,st.slice(11));
 app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)win()})});
app.on('window-all-closed',()=>{if(process.platform!='darwin')app.quit()});

// Used by the build: `--selftest=file` starts a quick career, plays 12 weeks, writes the result to the file and quits.
function selftest(w,file){const errs=[];let done=0;const end=t=>{if(done++)return;fs.writeFileSync(path.resolve(file),t+'\n');app.exit(t.startsWith('SELFTEST OK')?0:1)};
 w.webContents.on('console-message',e=>{if(e.level=='error')errs.push(e.message)});setTimeout(()=>end('SELFTEST TIMEOUT '+errs.join(' | ')),90000);
 w.webContents.once('did-finish-load',async()=>{try{const r=await w.webContents.executeJavaScript(`(async()=>{const S=ms=>new Promise(r=>setTimeout(r,ms));
  for(let i=0;i<150&&document.getElementById('splash');i++)await S(200);const ver=(document.querySelector('.ver')||{}).textContent;document.querySelector('[data-a=quick]').click();
  for(let i=0;i<100&&!(PRE[G.st]&&SHP[G.st]);i++)await S(200);while(G.q.length)G.q.shift();shut();draw();await S(800);const maps=document.querySelectorAll('svg path').length+document.querySelectorAll('canvas').length;
  for(let i=0;i<12;i++){while(G.q.length)G.q.shift();tick()}while(G.q.length)G.q.shift();save();for(const v of['camp','elec','gov','nation'])A.go(v),await S(300);
  return{ver,state:G.st,maps,week:fdate(G.w),fonts:document.fonts.size,saved:!!localStorage['ballotbox.save.1']}})()`);
  end((/\d\.\d/.test(r.ver)&&r.maps>50&&r.fonts>20&&r.saved&&!errs.length?'SELFTEST OK ':'SELFTEST FAILED ')+JSON.stringify(r)+' '+errs.join(' | '))}catch(e){end('SELFTEST FAILED '+e+' '+errs.join(' | '))}})}
