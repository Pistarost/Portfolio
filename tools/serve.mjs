#!/usr/bin/env node
/* Serves a folder the way GitHub Pages does, so what works here works there:

     node tools/serve.mjs                          site/ at http://localhost:4173/Portfolio/
     node tools/serve.mjs --base /                 the same site at the root, like any other host
     node tools/serve.mjs --dir . --port 4174      another folder, another port
     node tools/serve.mjs --open                   and open it in the browser ("Open the portfolio.cmd" does this)
     node tools/serve.mjs --open --rest 180        and end by itself after 180 minutes in which nobody asked for
                                                   anything (the desktop shortcut, which has no window to close)

   Like Pages: a folder without its slash is redirected, /name finds name.html, a missing page gets the
   site's 404.html with status 404, everything may be cached for ten minutes, and no security header is
   ever sent. No dependencies. */
import {spawn} from "node:child_process";
import {existsSync} from "node:fs";
import {createServer} from "node:http";
import {readFile,stat} from "node:fs/promises";
import {extname,join,resolve,sep} from "node:path";
import {pathToFileURL} from "node:url";
import {gzipSync} from "node:zlib";
import {arg,readBase} from "./base.mjs";

const TYPES={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".webmanifest":"application/manifest+json",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp",".gif":"image/gif",".ico":"image/x-icon",".woff2":"font/woff2",".mp3":"audio/mpeg",".txt":"text/plain; charset=utf-8",".xml":"application/xml"};
const kind=async p=>{ try{ const s=await stat(p); return s.isDirectory()?"dir":"file"; }catch{ return null; } };

/* gzip: Pages sends text packed too. Only a measurement of loading times needs that. */
export function serve({dir="site",base="/Portfolio/",port=4173,gzip=false}={}){
  const root=resolve(dir), packed=new Map();
  const server=createServer(async (req,res)=>{
    const url=new URL(req.url,"http://localhost"), send=async (status,file)=>{ let body=await readFile(file); const pack=gzip&&/gzip/.test(req.headers["accept-encoding"]||"")&&/^(text|application\/(json|manifest|xml))|svg/.test(TYPES[extname(file).toLowerCase()]||""); if(pack) body=packed.get(file)??packed.set(file,gzipSync(body)).get(file);
      res.writeHead(status,{...(pack?{"content-encoding":"gzip"}:{}),"content-type":TYPES[extname(file).toLowerCase()]||"application/octet-stream","cache-control":"max-age=600","content-length":body.length}); res.end(req.method==="HEAD"?undefined:body); };
    const missing=async()=>{ const page=join(root,"404.html"); if(await kind(page)==="file") return send(404,page); res.writeHead(404,{"content-type":"text/plain"}); res.end("Not found"); };
    try{
      let path; try{ path=decodeURIComponent(url.pathname); }catch{ return missing(); }
      if(path+"/"===base){ res.writeHead(301,{location:base+url.search}); return res.end(); }
      if(!path.startsWith(base)) return missing();
      const file=resolve(root,"."+sep+path.slice(base.length));
      if(file!==root&&!file.startsWith(root+sep)) return missing();
      const k=await kind(file);
      if(k==="dir"){
        if(!path.endsWith("/")){ res.writeHead(301,{location:url.pathname+"/"+url.search}); return res.end(); }
        const index=join(file,"index.html"); return await kind(index)==="file"?send(200,index):missing();
      }
      if(k==="file"&&!path.endsWith("/")) return send(200,file);
      if(!path.endsWith("/")&&await kind(file+".html")==="file") return send(200,file+".html");
      return missing();
    }catch(e){ res.writeHead(500); res.end(String(e)); }
  });
  return new Promise((ok,no)=>{ server.once("error",no); server.listen(port,"127.0.0.1",()=>ok({server,url:`http://localhost:${server.address().port}${base}`})); });
}

if(import.meta.url===pathToFileURL(process.argv[1]||"").href){
  const dir=arg("dir","site"), base=readBase(arg("base")), port=Number(arg("port",4173)), here=`http://localhost:${port}${base}`;
  const show=()=>{ if(!process.argv.includes("--open")) return; const [cmd,...a]=process.platform==="win32"?["cmd","/c","start","",here]:[process.platform==="darwin"?"open":"xdg-open",here]; spawn(cmd,a,{stdio:"ignore",detached:true}).unref(); };
  if(!existsSync(join(dir,"index.html"))){ console.error(`There is no ${dir}/index.html. Make the site first: node tools/assemble.mjs`); process.exit(1); }
  const rest=Number(arg("rest",0));
  try{ const {server}=await serve({dir,base,port}); if(rest){ let last=Date.now(); server.on("request",()=>{ last=Date.now(); }); setInterval(()=>{ if(Date.now()-last>rest*60000) process.exit(0); },Math.min(30000,rest*20000)); } console.log(`The portfolio is at ${here}\nIt runs on this PC only. Close this window to stop it.`); show(); }
  catch(e){
    // Pressed twice: it is running already, so only the page has to open.
    const ours=e.code==="EADDRINUSE"&&await fetch(here).then(r=>r.text()).then(t=>t.includes("Pistarost"),()=>false);
    if(!ours){ console.error(e.code==="EADDRINUSE"?`Something else is using port ${port}. Try --port ${port+1}`:e.message); process.exit(1); }
    console.log(`It is running already, at ${here}`); show();
  }
}
