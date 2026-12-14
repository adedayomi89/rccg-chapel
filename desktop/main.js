// Windows app: serves the bundled site from a tiny local web server so YouTube embeds work (they refuse file:// pages).
const{app,BrowserWindow,shell}=require("electron"),{autoUpdater}=require("electron-updater"),http=require("http"),fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"www"),TYPES={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webmanifest":"application/manifest+json",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split("?")[0]);if(p==="/")p="/index.html";const f=path.join(ROOT,path.normalize(p));
 if(!f.startsWith(ROOT)){res.writeHead(403);return res.end()}
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end()}res.writeHead(200,{"Content-Type":TYPES[path.extname(f)]||"application/octet-stream"});res.end(d)})});
function open(port){const w=new BrowserWindow({width:1280,height:850,minWidth:380,backgroundColor:"#150b35",icon:path.join(__dirname,"icon.png"),webPreferences:{contextIsolation:true,sandbox:true}});
 w.setMenuBarVisibility(false);w.loadURL(`http://127.0.0.1:${port}/`);
 w.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:"deny"}});
 w.webContents.on("will-navigate",(e,url)=>{if(!url.startsWith(`http://127.0.0.1:${port}`)){e.preventDefault();shell.openExternal(url)}})}
app.whenReady().then(()=>server.listen(0,"127.0.0.1",()=>{open(server.address().port);autoUpdater.checkForUpdatesAndNotify().catch(()=>{})}));
app.on("window-all-closed",()=>app.quit());
