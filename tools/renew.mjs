#!/usr/bin/env node
/* One of the apps looks different now: this fetches it and renews everything in the room that is a copy of it.

     node tools/renew.mjs                       both apps, from their main branches
     node tools/renew.mjs --only oakling        one of them (or mettle)
     node tools/renew.mjs --oakling-ref <ref>   another commit or branch (also --mettle-ref)
     node tools/renew.mjs --no-build            the builds already in .build/ are the right ones

   What it renews: the colours of the garden outside the window and the place on the page where the flight has
   to end (room3d/oakling.json, read off the running app), the bars of the medal for every day of the week and the
   place where Mettle's own medal stands (room3d/mettle.json, too), the garden in the drawn window, the medal of the
   drawn room, the pictures of both apps on the shelf, the built room, the picture of a shared link, and site/.
   Then it lays the old and the new pictures side by side in .build/renewed.png: look at that one.

   What it cannot renew is drawing that was written again for the room: the medal's shape (room3d/medal.js, from Mettle's
   own metal) and the plants and the lie of the land (room3d/garden.js, from Oakling's GardenScene and what it
   draws with). It remembers how those looked in the apps, and says so when they have changed.
   Needs what a build needs, and Playwright's browser. Nothing in the apps' own folders is touched. */
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
import {cpSync,existsSync,mkdirSync,readFileSync,readdirSync,rmSync,writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {dirname,join} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {EXAMPLE,arg} from "./base.mjs";
import {serve} from "./serve.mjs";

// Oakling plays a lesson with its own tests' learner, written in a TypeScript that Node only reads when asked to
const TYPES="--experimental-transform-types"; if(!process.execArgv.includes(TYPES)) process.exit(spawnSync(process.execPath,[TYPES,...process.argv.slice(1)],{stdio:"inherit"}).status??1);
const root=join(dirname(fileURLToPath(import.meta.url)),".."), built=join(root,".build"), img=join(root,"front/img"), KEPT=join(root,"room3d/oakling.json"), COPIED=join(root,"room3d/copied.json");
const only=arg("only"), wants=app=>!only||only===app, notes=[], made=[], json=f=>JSON.parse(readFileSync(f,"utf8"));
const node=(file,...a)=>{ if(spawnSync(process.execPath,[join(root,"tools",file),...a],{cwd:root,stdio:"inherit"}).status!==0){ console.error(`\ntools/${file} failed, so nothing after it was renewed.`); process.exit(1); } };

if(!process.argv.includes("--no-build")) node("build-apps.mjs",...["only","mettle-ref","oakling-ref"].flatMap(n=>arg(n)?["--"+n,arg(n)]:[]));
node("assemble.mjs");

const oak=join(built,"oakling-src"), {chromium}=createRequire(join(oak,"package.json"))("playwright-core");
const {server,url}=await serve({dir:join(root,"site"),port:0});
const browser=await chromium.launch({args:["--enable-gpu","--ignore-gpu-blocklist",...(process.platform==="win32"?["--use-angle=d3d11"]:[])]});
const before=join(built,"before"); rmSync(before,{recursive:true,force:true}); cpSync(img,before,{recursive:true});
const MORNING=new Date("2026-12-23T09:00:00Z"), HOURS=["light","dark"], blank=await (await browser.newContext()).newPage();
/* A picture as WebP, made by the browser itself. */
async function keep(name,png,quality){ const b64=await blank.evaluate(async({png,quality})=>{ const i=new Image(); i.src="data:image/png;base64,"+png; await i.decode(); const c=document.createElement("canvas"); c.width=i.width; c.height=i.height; c.getContext("2d").drawImage(i,0,0); return c.toDataURL("image/webp",quality).split(",")[1]; },{png:png.toString("base64"),quality}); writeFileSync(join(img,name),Buffer.from(b64,"base64")); made.push(name); }
/* A device: the app as somebody sees it that morning, holding still. Without my strip over it. */
async function device(o){ const x=await browser.newContext({reducedMotion:"reduce",serviceWorkers:"block",...o}); x.setDefaultTimeout(60000); const p=await x.newPage(); await p.clock.setFixedTime(MORNING); await p.addInitScript(()=>addEventListener("DOMContentLoaded",()=>{ const s=document.createElement("style"); s.textContent=".room-way{display:none!important}:root{--room-way:0px!important;--safe-area-inset-top:0px!important}"; document.head.append(s); })); return p; }
const same=(app,files)=>{ const now=createHash("sha256").update(files.map(f=>typeof f==="string"?f:readFileSync(join(...f),"utf8")).join("\n").replace(/\r/g,"")).digest("hex").slice(0,16), all=existsSync(COPIED)?json(COPIED):{}; if(all[app]&&all[app]!==now) notes.push(app==="mettle"?"Mettle draws its medal differently now. Compare it with room3d/medal.js, by hand.":"Oakling draws its garden differently now. Compare it with room3d/garden.js, by hand; node tools/prove.mjs --only window says how far the two are apart."); all[app]=now; writeFileSync(COPIED,JSON.stringify(all,null,1)+"\n"); };

/* ---- Oakling ---- */
if(wants("oakling")){
  const COLOURS={sky1:"garden-sky-1",sky2:"garden-sky-2",sun:"garden-sun",moon:"garden-moon",cloud:"garden-cloud",hill1:"garden-hill-1",hill2:"garden-hill-2",hill3:"garden-hill-3",meadow1:"garden-meadow-1",meadow2:"garden-meadow-2",tuft:"garden-tuft",shade:"garden-shade",path:"garden-path",wall:"garden-wall",roof:"garden-roof",window:"garden-window",firefly:"garden-firefly",
    coral:"petal-coral",yellow:"petal-sun",pale:"petal-white",violet:"petal-violet",pink:"petal-pink",red:"petal-red",lilac:"petal-lilac",blue:"petal-blue",line:"art-ink",white:"art-white",cream:"art-cream",sand:"art-sand",wood:"art-wood",gold:"art-gold",leaf:"art-leaf",moss:"art-moss",berry:"art-berry",stone:"art-stone"};
  const drawn=readdirSync(join(oak,"src/components/art/garden")).filter(f=>/\.tsx?$/.test(f)&&!/\.test\./.test(f)).sort(); same("oakling",drawn.map(f=>[oak,"src/components/art/garden",f]));

  // the garden as the room needs it: its colours by day and by night, and where it lies on a page of any width
  { const p=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"reduce"}), hue={}; await p.goto(url+"oakling/"); await p.waitForSelector('a[href*="/study"]',{timeout:60000});
    for(const h of HOURS){ await p.emulateMedia({colorScheme:h}); await p.waitForFunction(d=>document.documentElement.classList.contains("dark")===d,h==="dark"); hue[h]=await p.evaluate(c=>{ const g=document.querySelector(".garden"), s=getComputedStyle(g); /* what grows has no outline; the line that is left is the one of the bought things */ const b=document.createElement("i"); b.dataset.decor=""; g.append(b); const line=getComputedStyle(b).getPropertyValue("--art-ink").trim(), out=Object.fromEntries(Object.entries(c).map(([k,n])=>[k,k==="line"?line:s.getPropertyValue("--"+n).trim()])); b.remove(); return {...out,outline:s.getPropertyValue("--art-ink").trim()}; },COLOURS); if(!/^(transparent|#0000)$/.test(hue[h].outline)) notes.push(`What grows in Oakling's garden has an outline again (${hue[h].outline}). room3d/garden.js draws none.`); }
    const read=(k,s)=>{ const m=s.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*\)$/); if(!m) throw Error(`Oakling's colour --${COLOURS[k]} is "${s}", not a plain oklch(). The room draws no see-through colours yet: look at TINT in room3d/garden.js and COLOURS in tools/renew.mjs.`); return [+(m[2]?+m[1]:m[1]*100).toFixed(2),+m[3],+m[4]]; };
    const seen=async(w,h)=>{ await p.setViewportSize({width:w,height:h}); await p.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[w,h]); await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))); return p.evaluate(()=>{ const r=document.querySelector(".garden").getBoundingClientRect(); return [r.x,r.y+scrollY,r.width,r.height].map(v=>+v.toFixed(2)); }); };
    // its height is the window's less so much, and never lower than so much: both are read here, and a height between must agree
    const at=async w=>{ const low=await seen(w,300), tall=await seen(w,1400); return [...low,+(1400-tall[3]).toFixed(2)]; };
    for(const w of [375,1280]) for(const h of [635,900]){ const [,,,low,less]=await at(w), is=(await seen(w,h))[3]; if(Math.abs(is-Math.max(low,h-less))>1) notes.push(`At ${w} by ${h} px Oakling's garden is ${is} px high, not ${Math.max(low,h-less)}: appBox in room3d/garden.js no longer knows its rule.`); }
    const box=[], close=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<=.6), between=(a,b,w)=>a[1].map((v,i)=>v+(b[1][i]-v)*(w-a[0])/(b[0]-a[0])); // straight pieces, and every place where one ends
    const pieces=async(a,b)=>{ if(b[0]-a[0]<2) return; const ws=[.25,.5,.75].map(k=>Math.round(a[0]+(b[0]-a[0])*k)); let straight=true; for(const w of new Set(ws)) if(w>a[0]&&w<b[0]&&!close(await at(w),between(a,b,w))){ straight=false; break; } if(straight) return; const m=[ws[1],await at(ws[1])]; await pieces(a,m); box.push(m); await pieces(m,b); };
    let last=[320,await at(320)]; box.push(last); for(const w of [640,768,1024,1280,1920,2560]){ const next=[w,await at(w)]; await pieces(last,next); box.push(next); last=next; }
    const lean=box.filter((k,i)=>!i||i===box.length-1||!close(k[1],between(box[i-1],box[i+1],k[0])));
    writeFileSync(KEPT,"{\n"+[`"from":${JSON.stringify(json(join(built,"oakling.json")).commit)}`,`"box":${JSON.stringify(lean.map(([w,b])=>[w,...b]))}`,`"tint":{\n${Object.keys(COLOURS).map(k=>`  ${JSON.stringify(k)}:${JSON.stringify([...read(k,hue.light[k]),...read(k,hue.dark[k])])}`).join(",\n")}\n }`].map(l=>" "+l).join(",\n")+"\n}\n"); await p.context().close(); }

  // people with some weeks behind them: Oakling makes them itself
  const people=join(built,"learners"); if(!existsSync(join(people,"year.json"))||!process.argv.includes("--no-build")){ const r=spawnSync(process.execPath,["node_modules/vite-node/vite-node.mjs","--config","vitest.config.ts","scripts/quality/learners.ts",people],{cwd:oak,stdio:"inherit"}); if(r.status!==0){ console.error("Oakling's scripts/quality/learners.ts failed."); process.exit(1); } }
  const open=async p=>{ await p.goto(url+"oakling/"); await p.waitForSelector('a[href*="/study"]'); await p.waitForTimeout(4000); };
  const become=(p,who)=>p.goto(url+"oakling/about/").then(()=>p.evaluate(async text=>{ const all=JSON.parse(text), tables=["decks","notes","cards","reviews","settings","meta","lessons","purchases"]; await new Promise((ok,no)=>{ const o=indexedDB.open("language-learner"); o.onerror=()=>no(o.error); o.onsuccess=()=>{ const have=tables.filter(t=>o.result.objectStoreNames.contains(t)), tx=o.result.transaction(have,"readwrite"); for(const t of have){ const s=tx.objectStore(t); s.clear(); for(const r of all[t]??[]) s.put(r); } for(const k of ["lastStraightInAt","lastBackupAt"]) tx.objectStore("meta").put({key:k,value:String(Date.now())}); tx.oncomplete=()=>{ o.result.close(); ok(); }; tx.onerror=()=>no(tx.error); }; }); },readFileSync(join(people,who+".json"),"utf8")));
  const lesson=async p=>{ const {Learner}=await import(pathToFileURL(join(oak,"e2e/support/learner.ts"))); await p.goto(url+"oakling/study/lesson/?id=de-hallo-w1"); await p.getByRole("button",{name:/^Got it/}).waitFor(); await new Learner(p).play(); await p.waitForTimeout(3000); };

  // the drawn window: the first day, after a lesson, after three weeks, after a year
  for(const [name,who,quality] of [["garden-0",null,.8],["garden-1","lesson",.8],["garden-5","unit5",.8],["garden-year","year",.78]]){
    const p=await device({viewport:{width:1300,height:1000},deviceScaleFactor:1.6}); await open(p); if(who==="lesson") await lesson(p); else if(who) await become(p,who);
    await p.goto(url+"oakling/garden/"); await p.waitForSelector(".garden svg",{state:"attached"}); await p.waitForFunction(()=>!document.querySelector("[data-waiting]")); /* until then it is the first visit's garden */ await p.waitForTimeout(1500);
    await p.evaluate(()=>{ const g=document.querySelector(".garden"); g.id="gg"; const s=document.createElement("style"); s.textContent="#gg{position:fixed!important;inset:auto!important;left:0!important;top:0!important;width:1000px!important;height:860px!important;max-width:none!important;max-height:none!important;border-radius:0!important;z-index:99999!important;margin:0!important} #gg>.relative{display:none!important}"; document.head.append(s); document.body.append(g); });
    for(const h of HOURS){ await p.emulateMedia({colorScheme:h,reducedMotion:"reduce"}); await p.waitForTimeout(700); const png=await p.screenshot({clip:{x:0,y:0,width:1000,height:860}}); await keep(name+(h==="dark"?"-dark":"")+".webp",png,quality); }
    await p.context().close(); }

  // the shelf: the start page after three weeks, and the end of a lesson
  for(const [name,who] of [["oak-learn","unit5"],["oak-end","lesson"]]){ const p=await device({viewport:{width:375,height:812},deviceScaleFactor:2,isMobile:true,hasTouch:true}); await open(p); if(who==="lesson") await lesson(p); else { await become(p,who); await p.goto(url+"oakling/"); await p.waitForSelector('a[href*="/study"]'); await p.waitForTimeout(2500); }
    for(const h of HOURS){ await p.emulateMedia({colorScheme:h,reducedMotion:"reduce"}); await p.waitForTimeout(700); await keep(name+(h==="dark"?"-dark":"")+".webp",await p.screenshot(),.84); } await p.context().close(); }
}

/* ---- Mettle ---- */
if(wants("mettle")){
  const page=readFileSync(join(built,"mettle/index.html"),"utf8"), ref=json(join(built,"mettle.json")).commit, file=join(root,"room3d/mettle.json");
  if(!page.includes('data-room="medal"')||!EXAMPLE.test(page)) notes.push('This Mettle has no medal with data-room="medal" or no ?demo=1: the medal in the room and its landing place stay as they are.');
  else { const MEDAL='[data-room="medal"]', WIDE=[320,375,430,568,600,667,768,844,899,900,1023,1024,1280,1440,1920,2560], HIGH=[320,375,430,500,560,640,720,800,900,1080,1440], j=JSON.stringify, old=json(file);
    // every day a visitor of its own: the example of one day must not be found by the next
    const visitor=async day=>{ const p=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:"reduce",serviceWorkers:"block"}); await p.clock.setFixedTime(new Date(Date.UTC(2026,11,21+day,9))); await p.goto(url+"mettle/?demo=1"); await p.waitForSelector(MEDAL,{timeout:60000}); await p.waitForTimeout(400); return p; };
    /* The bars of a week, out of Mettle's own hand: it paints the medal on a canvas that only listens. */
    const lines=(p,week)=>p.evaluate(week=>{ const out=[], cut=medalCut, deaf=new Proxy({arc:(x,y,r)=>{ if(r<20&&Math.hypot(x,y)>200) out.push([(Math.atan2(x,-y)+2*Math.PI)%(2*Math.PI),0,Math.hypot(x,y)/1000,Math.hypot(x,y)/1000,.35]); }},{get:(o,k)=>o[k]??(()=>{}),set:()=>true});
      window.medalCut=(g,u,...l)=>{ out.push(l); }; try{ medalPaint(deaf,1000,medalFace(week),true); }finally{ window.medalCut=cut; } return out.map(l=>l.map(v=>+v.toFixed(4))); },week);
    // this week as Mettle shows it on each of its days, and the metal the medal has by then
    const weeks=[]; for(let d=0;d<7;d++){ const p=await visitor(d), [week,metal]=await p.evaluate(()=>{ const w=mondayOf(todayStr()); return [w,medalWeek(w).medal||"steel"]; }), now=await lines(p,week); if(!now.length) throw Error("Mettle's example has no line on its medal on day "+(d+1)+". Look at medalFace and medalPaint."); weeks.push({metal,now}); await p.context().close(); }
    const p=await visitor(3);
    // the medal on the shelf and under the die: the newest whole week of the example that was won
    const best=await p.evaluate(()=>medalWeeks().filter(m=>m.over&&m.medal==="gold").pop()?.w), won=best?await lines(p,best):old.won; if(!best) notes.push("Mettle's example has no week that was won, so the medal on the shelf still shows the old one.");
    const box=[]; for(const w of WIDE){ const row=[]; for(const h of HIGH){ await p.setViewportSize({width:w,height:h}); await p.waitForTimeout(80); row.push(await p.evaluate(m=>{ const r=document.querySelector(m+" canvas").getBoundingClientRect(); return [r.x,r.y,r.width].map(v=>+v.toFixed(1)); },MEDAL)); } box.push(row); }
    // its ground by day and by night: lit from above on a phone, a column on a deeper page, or the whole window; and the shadow under the medal
    const ground=[], shade={}, nums=c=>(c.match(/[\d.]+/g)??[]).map(Number), hex=c=>"#"+nums(c).slice(0,3).map(v=>v.toString(16).padStart(2,"0")).join(""), plain=/^rgb\(/;
    for(const h of HOURS){ await p.emulateMedia({colorScheme:h}); await p.reload(); await p.waitForSelector(MEDAL); await p.waitForTimeout(400); let i=0;
      for(const w of [...WIDE,601].sort((a,b)=>a-b)){ /* 601: the first width with something beside a column of 600 */ await p.setViewportSize({width:w,height:800}); await p.waitForTimeout(80); const [lit,page,app,col]=await p.evaluate(()=>{ const b=getComputedStyle(document.body), a=document.querySelector(".app"); return [b.backgroundImage,b.backgroundColor,getComputedStyle(a).backgroundColor,a.getBoundingClientRect().width]; }), two=/^radial-gradient\(120% 70% at 50% 0(px|%)?, rgb/.test(lit)?lit.match(/rgb\([^)]*\)/g):null;
        const look=two?.length===2&&!plain.test(app)?two.map(hex):lit==="none"&&plain.test(app)?[hex(app),hex(app),...(col<w?[hex(page)]:[])]:null; if(!look){ notes.push(`Mettle's ground is painted differently now, at ${w} px by ${h==="dark"?"night":"day"} (${lit}; page ${page}; column ${app}). Look at \`ground\` in room3d/room.js: I kept the old colours.`); ground.length=0; ground.push(...old.ground); break; }
        if(h===HOURS[0]){ const row={from:w,col:look.length>2?col:0,light:look}, last=ground.at(-1); if(!last||last.col!==row.col||String(last.light)!==String(look)) ground.push(row); } else { while(ground[i+1]&&w>=ground[i+1].from) i++; ground[i].dark??=look; if(String(ground[i].dark)!==String(look)) notes.push(`By night Mettle's ground changes at ${w} px, by day it does not: the room cannot do that yet.`); } }
      if(ground[0]) ground[0].from=0; const s=await p.evaluate(m=>getComputedStyle(document.querySelector(m),"::after").backgroundColor,MEDAL); if(/^rgba?\(/.test(s)){ const [r,b,l,a=1]=nums(s); shade[h]=[r,b,l].map(v=>+(v/255).toFixed(4)).concat(a); } else { notes.push(`The shadow under Mettle's medal is painted differently now (${s}): I kept the old one.`); shade[h]=old.shade[h]; } }
    await p.setViewportSize({width:1280,height:800});
    const css=join(built,"mettle/fonts/fonts.css"), font=[...(existsSync(css)?readFileSync(css,"utf8"):"").matchAll(/@font-face\s*\{[^}]*\}/g)].map(m=>m[0]).find(f=>/Inter\b/.test(f)&&/font-weight:\s*700/.test(f)&&/U\+0000/i.test(f))?.match(/url\(["']?([^"')]+)/)?.[1]; if(!font) notes.push("I found no Inter 700 in Mettle's fonts.css: the letters on the medal are in the room's own font.");
    writeFileSync(file,`{\n "from":${j(ref)},\n "font":${j(font?"mettle/fonts/"+font.replace(/^\.?\//,""):"")},\n "ground":[\n${ground.map(g=>"  "+j(g)).join(",\n")}\n ],\n "shade":${j(shade)},\n "wide":${j(WIDE)},\n "high":${j(HIGH)},\n "box":[\n${box.map(r=>"  "+j(r)).join(",\n")}\n ],\n "won":${j(won)},\n "weeks":[\n${weeks.map(w=>"  "+j(w)).join(",\n")}\n ]\n}\n`);
    // the medal of the drawn room: the same week, struck by Mettle itself in silver, with nothing behind it
    await p.emulateMedia({colorScheme:"light"}); const b64=await p.evaluate(week=>{ const c=document.createElement("canvas"); c.width=480; metalDraw(c,medalFace(week),{to:"silver",dark:false,x:.10,y:-.14}); return c.toDataURL("image/webp",.9).split(",")[1]; },best??await p.evaluate(()=>mondayOf(todayStr()))); writeFileSync(join(img,"medal.webp"),Buffer.from(b64,"base64")); made.push("medal.webp"); await p.context().close();
    const metal=page.match(/\nconst TAU=Math\.PI\*2;[^]*?\/\* -+ the medals on a page/)?.[0]; if(metal) same("mettle",[metal]); else notes.push("I could not find Mettle's metal in its page, so I cannot tell whether its shape has changed."); }
  // the shelf, from Mettle's own example for visitors, on its Saturday: a silver medal, most of the week cut. The line that says it is an example belongs to the app, not to a picture of it
  if(EXAMPLE.test(page)) for(const h of HOURS){ const p=await device({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,colorScheme:h}); await p.clock.setFixedTime(new Date("2026-12-26T09:00:00Z")); await p.goto(url+"mettle/?demo=1"); await p.evaluate(()=>{ document.querySelector(".demobar").style.display="none"; }); await p.waitForTimeout(2000); await keep(`today-${h}.webp`,await p.screenshot(),.84); await p.getByRole("button",{name:/^progress$/i}).or(p.getByRole("tab",{name:/^progress$/i})).or(p.getByRole("link",{name:/^progress$/i})).first().click(); await p.waitForTimeout(1200); await keep(`progress-${h}.webp`,await p.screenshot(),.84); await p.context().close(); }
  else notes.push("This Mettle has no ?demo=1, so its four pictures on the shelf are still the old ones.");
}

/* ---- the room, with all of that in it ---- */
node("build-room.mjs"); node("assemble.mjs");
{ const p=await (await browser.newContext({viewport:{width:1200,height:630},colorScheme:"light"})).newPage();
  // only the room and the names: the sentences and buttons would be cut at the lower edge, and a small preview shows none of them
  await p.addInitScript(()=>{ const s=new CSSStyleSheet(); s.replaceSync(".lang,.thing :is(p,.btn,.txt){display:none!important}.room{min-height:100svh!important}"); document.adoptedStyleSheets=[s]; });
  await p.goto(url); const three=await p.waitForSelector("html.built3d",{timeout:60000}).then(()=>true,()=>false); if(!three) notes.push("The room stayed a drawing here, so the picture of a shared link was left alone.");
  else { await p.waitForTimeout(3500); const cut=await p.evaluate(()=>[...document.querySelectorAll(".room :is(h1,h2,p)")].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().bottom>innerHeight-12).map(e=>e.innerText)); if(cut.length) notes.push("Cut at the lower edge of the shared picture: "+cut.join(", ")); await p.screenshot({path:join(img,"share.jpg"),type:"jpeg",quality:88}); made.push("share.jpg"); } await p.context().close(); }
node("assemble.mjs");

/* Old and new, side by side. */
{ const data=f=>existsSync(f)?`data:image/${/jpg$/.test(f)?"jpeg":"webp"};base64,`+readFileSync(f).toString("base64"):"", p=await browser.newPage({viewport:{width:1800,height:900}}); await p.setContent(`<style>body{margin:16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(410px,1fr));gap:18px;font:14px system-ui;background:#ddd}figure{margin:0}div{display:flex;gap:6px}img{width:200px;height:200px;object-fit:contain;background:#888}</style>${made.map(n=>`<figure><div><img src="${data(join(before,n))}"><img src="${data(join(img,n))}"></div>${n}: before, now</figure>`).join("")}`); await p.waitForTimeout(500); await p.screenshot({path:join(built,"renewed.png"),fullPage:true}); }
await browser.close(); server.closeAllConnections(); server.close();
console.log(`\nRenewed: ${made.join(", ")}${wants("oakling")?", room3d/oakling.json":""}.\nLook at .build/renewed.png, then run node tools/prove.mjs --only room,window,back.`);
for(const n of notes) console.log("LOOK: "+n);
