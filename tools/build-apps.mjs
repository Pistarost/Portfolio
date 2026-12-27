#!/usr/bin/env node
/* Builds Mettle and Oakling for this site, from what is committed on their main branches.

     node tools/build-apps.mjs                       both, for /Portfolio/
     node tools/build-apps.mjs --only mettle         one of them
     node tools/build-apps.mjs --oakling-ref <ref>   another commit or branch of Oakling
     node tools/build-apps.mjs --site <https://…>    the address it will have, for the picture of a shared link

   The apps live in their own repositories, next to this one (METTLE_REPO and OAKLING_REPO say where if
   not). Nothing is written there: `git archive` copies the commit into .build/, and it is built there. */
import {execFileSync,spawnSync} from "node:child_process";
import {cpSync,existsSync,mkdirSync,readFileSync,readdirSync,rmSync,writeFileSync} from "node:fs";
import {constants,setPriority} from "node:os";
import {dirname,join,resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {arg,readBase} from "./base.mjs";

// A build is heavy, and this may be somebody's working day: let everything else go first.
try{ setPriority(constants.priority.PRIORITY_BELOW_NORMAL); }catch{}

const root=join(dirname(fileURLToPath(import.meta.url)),".."), work=join(root,".build");
const only=arg("only"), base=readBase(arg("base"));
const APPS={
  mettle:{repo:resolve(root,process.env.METTLE_REPO||"../Habbit tracker"),ref:arg("mettle-ref","main")},
  oakling:{repo:resolve(root,process.env.OAKLING_REPO||"../language learner"),ref:arg("oakling-ref","main")},
};

/* The commit as files in .build/<app>-src. What an earlier build left there goes first, except the
   installed packages, which stay for as long as the lock file is the same. */
function checkout(name){
  const {repo,ref}=APPS[name], src=join(work,name+"-src");
  const commit=execFileSync("git",["-C",repo,"rev-parse","--short",ref+"^{commit}"],{encoding:"utf8"}).trim();
  mkdirSync(src,{recursive:true});
  for(const f of readdirSync(src)) if(f!=="node_modules"&&f!==".installed-lock") rmSync(join(src,f),{recursive:true,force:true});
  const tar=join(work,name+".tar");
  execFileSync("git",["-C",repo,"archive","--format=tar","-o",tar,commit]);
  execFileSync("tar",["-xf",name+".tar","-C",name+"-src"],{cwd:work}); rmSync(tar);
  return {src,commit};
}
function run(cwd,cmd,args,env={}){
  const r=spawnSync(cmd,args,{cwd,stdio:"inherit",env:{...process.env,...env},shell:cmd==="npm"&&process.platform==="win32"});
  if(r.status!==0){ console.error(`\n${cmd} ${args.join(" ")} failed.`); process.exit(1); }
}
function keep(from,name,facts){
  const to=join(work,name); rmSync(to,{recursive:true,force:true}); cpSync(from,to,{recursive:true});
  writeFileSync(join(work,name+".json"),JSON.stringify(facts,null,1)+"\n"); console.log(`${name}: ${facts.commit} is in .build/${name}`);
}

const build={
  mettle(){ const {src,commit}=checkout("mettle"); run(src,process.execPath,["tools/assemble.mjs"]); keep(join(src,"dist"),"mettle",{commit}); },
  oakling(){
    const {src,commit}=checkout("oakling"), folder=base+"oakling";
    if(!existsSync(join(src,"scripts/base-path.mjs"))){ console.error(`Oakling at ${commit} cannot be built for a folder yet (OAKLING_BASE_PATH).`); process.exit(1); }
    const lock=readFileSync(join(src,"package-lock.json"),"utf8"), mark=join(src,".installed-lock");
    if(!existsSync(mark)||readFileSync(mark,"utf8")!==lock){ run(src,"npm",["ci","--ignore-scripts","--no-audit","--no-fund","--prefer-offline"]); writeFileSync(mark,lock); }
    // Next downloads the two typefaces while it builds. Node gives each address 250 ms to answer, which a
    // busy PC misses every time (ETIMEDOUT), so it gets ten seconds.
    const patient=[process.env.NODE_OPTIONS,"--network-family-autoselection-attempt-timeout=10000"].filter(Boolean).join(" ");
    run(src,process.execPath,["scripts/build-native.mjs"],{NODE_OPTIONS:patient,OAKLING_BASE_PATH:folder,NEXT_TELEMETRY_DISABLED:"1",NEXT_PUBLIC_SITE_URL:arg("site","https://pistarost.github.io")});
    keep(join(src,"out"),"oakling",{commit,base:folder});
  },
};
for(const name of only?[only]:["mettle","oakling"]) build[name]();
