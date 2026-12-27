#!/usr/bin/env node
/* Puts the whole site together in site/: the front page, Mettle in mettle/, Oakling in oakling/, and the game
   Everglades: Overgrowth in overgrowth/.

     node tools/assemble.mjs                 for GitHub Pages, under /Portfolio/
     node tools/assemble.mjs --base /        for a host that serves the site at its root
     node tools/assemble.mjs --site <https://…>   its address, for the picture of a shared link

   The front page is front/page.html, filled in once for each language from front/words.json.

   It reads the finished builds in .build/ (tools/build-apps.mjs makes them) and changes neither. The last
   thing it does is tools/check-site.mjs, and a site that fails that check is not one to publish. */
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
import {cpSync,existsSync,mkdirSync,readFileSync,readdirSync,rmSync,statSync,writeFileSync} from "node:fs";
import {dirname,extname,join,relative} from "node:path";
import {fileURLToPath} from "node:url";
import {EXAMPLE,arg,readBase} from "./base.mjs";

const root=join(dirname(fileURLToPath(import.meta.url)),".."), out=join(root,"site"), built=join(root,".build");
const base=readBase(arg("base"));
const site=arg("site","https://pistarost.github.io").replace(/\/+$/,"")+base, raw=process.argv.includes("--as-built");
const fail=m=>{ console.error(m); process.exit(1); };
const walk=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)]);
const TEXT=new Set([".html",".js",".css",".txt",".json",".webmanifest",".xml",".svg"]);

for(const app of ["mettle","oakling"]) if(!existsSync(join(built,app,"index.html"))) fail(`There is no .build/${app}. Run: node tools/build-apps.mjs --only ${app}`);
rmSync(out,{recursive:true,force:true}); mkdirSync(out,{recursive:true});

/* The front page: one page a language, the first at the root and the other in a folder of its own. */
{ const front=join(root,"front"), page=readFileSync(join(front,"page.html"),"utf8"), words=JSON.parse(readFileSync(join(front,"words.json"),"utf8"));
  // Mettle opened from the room is a filled example, once it has one: nobody can judge an empty habit tracker
  const own=readFileSync(join(built,"mettle/index.html"),"utf8"), example=EXAMPLE.test(own)?"?demo=1":"";
  cpSync(front,out,{recursive:true,filter:f=>!/page\.html$|words\.json$|way-back\.html$|everglades[\\/]overgrowth(-sw\.js|\.html)$/.test(f)});
  for(const [lang,w] of Object.entries(words)){
    const here=lang==="en"?"":lang+"/", all={...w,here,up:here&&"../",site,example};
    const html=page.replace(/\{\{(\w+)\}\}/g,(_,k)=>all[k]??fail(`front/words.json has no "${k}" in ${lang}`)).replace(/^\s*\n/gm,"");
    mkdirSync(join(out,here),{recursive:true}); writeFileSync(join(out,here,"index.html"),html);
  } }

/* What a folder of another site has no use for: a host reads _headers and robots.txt only at the root. */
const HOME=new Set(["_headers","robots.txt",".nojekyll","sitemap.xml"]);
for(const app of ["mettle","oakling"]) cpSync(join(built,app),join(out,app),{recursive:true,filter:f=>!(HOME.has(relative(join(built,app),f)))});

/* Mettle's worker cleans up by deleting every cache that is not its own current one. Alone on an address
   that is right; here it would delete Oakling's offline copy. Its own caches all begin with "ascend-". */
{ const f=join(out,"mettle/sw.js"), s=readFileSync(f,"utf8"), all="keys.filter((k) => k !== CACHE)", own='keys.filter((k) => k.startsWith("ascend-") && k !== CACHE)';
  if(raw) console.warn("mettle/sw.js left as built: opening Mettle will delete Oakling's offline copy.");
  else if(s.includes(all)) writeFileSync(f,s.replace(all,own));
  else if(!s.includes('startsWith("ascend-")')) fail("mettle/sw.js cleans up caches in a way this script does not know. Look at it before publishing."); }

/* Oakling is built for one folder, written into its pages and scripts. For another, every mention moves. */
{ const from=JSON.parse(readFileSync(join(built,"oakling.json"),"utf8")).base, to=base+"oakling"; let n=0;
  if(from!==to) for(const f of walk(join(out,"oakling"))) if(TEXT.has(extname(f))){ const s=readFileSync(f,"utf8"), r=s.replaceAll(from,to); if(r!==s){ writeFileSync(f,r); n++; } }
  if(!readFileSync(join(out,"oakling/index.html"),"utf8").includes(`"${to}/_next/`)) fail(`oakling/ is not built for ${to}`);
  if(n) console.log(`oakling moved from ${from} to ${to} in ${n} files`); }

/* The way back to the room, in this site's copies only. */
{ const words=JSON.parse(readFileSync(join(root,"front/words.json"),"utf8")), rooms=Object.fromEntries(Object.entries(words).map(([lang,w])=>[base+(lang==="en"?"":lang+"/"),{lang,back:w.back??fail(`front/words.json has no "back" in ${lang}`),away:w.away??fail(`front/words.json has no "away" in ${lang}`)}]));
  const strip=readFileSync(join(root,"front/way-back.html"),"utf8").replace(/<!--[^]*?-->\s*/,"").replaceAll("{{home}}",base).replace("{{rooms}}",()=>JSON.stringify(rooms)).trim();
  const into=(f,change=s=>s)=>{ const s=change(readFileSync(f,"utf8")), at=s.indexOf("</head>"); if(at<0) fail(relative(out,f)+" has no head to put the way back in"); writeFileSync(f,s.slice(0,at)+strip+s.slice(at)); };
  for(const f of walk(join(out,"oakling"))) if(f.endsWith(".html")) into(f);
  // Everglades: Overgrowth, one page (front/everglades/overgrowth.html). It gets a folder of its own, and its notice goes along
  { const game=join(root,"front/everglades/overgrowth.html");
    const page=readFileSync(game,"utf8"), to=join(out,"overgrowth"), asks=page.match(/<(?:script|link|img|iframe|audio|video)\b[^>]*\b(?:src|href)=["']?(?:https?:)?\/\/[^"' >]+/i); if(asks) fail("overgrowth.html still asks another server: "+asks[0].slice(0,140));
    if(!page.includes("env(safe-area-inset-top,0px)")) fail("overgrowth.html no longer keeps the notch clear, so the way back would cover it");
    // it keeps one save, and one copy of it before another version writes; both names begin with greensward., so they meet nothing here
    const keys=new Set([...page.matchAll(/\b(?:localStorage|sessionStorage)(?:\.\w+\(\s*([^,)]+)|(?!\.\w+\())/g)].map(m=>m[1]??"another way in")), own=page.includes("SAVE = 'greensward.v1', SAVED = SAVE + '.before'"), odd=[...keys].filter(k=>k!=="SAVE"&&k!=="SAVED");
    if(!own||odd.length||/\bindexedDB\b|\bcaches\./.test(page)) fail("overgrowth.html stores things in a way this script does not know: "+(odd.join(", ")||"look for SAVE, indexedDB and caches"));
    mkdirSync(to,{recursive:true}); cpSync(join(root,"front/everglades/NOTICE.txt"),join(to,"NOTICE.txt")); writeFileSync(join(to,"index.html"),page); into(join(to,"index.html"),s=>s.replaceAll("env(safe-area-inset-top,0px)","var(--room-way,0px)").replace(/<\/body>/i,()=>'<script>if("serviceWorker" in navigator) addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));</script>\n</body>'));
    // three.js and the two fonts inside it are other people's work: their notices stand at the top of the page and must be sent along
    { const top=readFileSync(join(to,"index.html"),"utf8").split("<head>")[0]; for(const n of ["Three.js Authors","Permission is hereby granted","The EB Garamond Project Authors","Igino Marini","SIL Open Font License 1.1"]) if(!top.includes(n)) fail(`overgrowth/index.html has lost a notice at its top: "${n}"`); }
    writeFileSync(join(to,"sw.js"),readFileSync(join(root,"front/everglades/overgrowth-sw.js"),"utf8").replace("{{version}}",createHash("sha256").update(readFileSync(join(to,"index.html"))).digest("hex").slice(0,12))); }
  into(join(out,"mettle/index.html"),s=>{
    const once=(from,to,why)=>{ if(s.split(from).length!==2) fail("mettle/index.html has changed: "+why); s=s.replace(from,()=>to); };
    // Oakling reads the height of the notch from a name that can be set; Mettle asks the phone in each place
    if(!s.includes("env(safe-area-inset-top)")) fail("mettle/index.html no longer keeps the notch clear, so the way back would cover it"); s=s.replaceAll("env(safe-area-inset-top)","var(--room-way)");
    const bare=[...s.matchAll(/\.appbar\{[^}]*\}/g)].find(m=>/padding(-top)?:/.test(m[0])&&!m[0].includes("--room-way")); if(bare) fail("mettle/index.html has a header that the way back would cover: "+bare[0].slice(0,120));
    // On a wide screen the welcome fills the window: its header must keep clear of the notch there, or its close button would lie under the strip
    if(!/\.sheet\.first \.shead\{padding:calc\(var\(--room-way\)/.test(s)) fail("mettle/index.html: the header of the welcome no longer keeps the notch clear on a wide screen");
    once("calc(100dvh - 190px)","calc(100dvh - 190px - var(--room-way))","the medal of the welcome has another size on a wide screen");
    // The welcome opens by itself, so it is the first screen and no step of the visitor's: Back leaves from it, and
    // the reload when Mettle's worker takes over does not leave a second step behind
    once('setTimeout(()=>sheetOpen({v:"start"}),700);','setTimeout(()=>{ sheetEntry=true; sheetOpen({v:"start"}); sheetEntry=false; },700);',"the welcome opens in a way this script does not know");
    // A reload while a sheet is open closes the sheet but keeps its step: take that back too
    once("let sheetEntry=false,","if(history.state?.ascendSheet) history.back();\nlet sheetEntry=false,","sheets keep their step in a way this script does not know");
    return s; }); }

/* Mettle's own page about itself also says which tool it was built with. This site does not. */
{ const f=join(out,"mettle/landing.html"); if(existsSync(f)) writeFileSync(f,readFileSync(f,"utf8").replace(/, built with [^.<]{1,40}\./,".")); }

/* Pages shows this for any missing address, however deep, so its links cannot be relative. */
writeFileSync(join(out,"404.html"),readFileSync(join(out,"404.html"),"utf8").replaceAll("{{base}}",base));
writeFileSync(join(out,".nojekyll"),""); // Pages would otherwise drop _next/, as Jekyll does with every name that begins so

const files=walk(out); console.log(`site/ for ${base}: ${files.length} files, ${(files.reduce((a,f)=>a+statSync(f).size,0)/1048576).toFixed(1)} MB`);
process.exit(spawnSync(process.execPath,[join(root,"tools/check-site.mjs"),"site"],{cwd:root,stdio:"inherit"}).status??1);
