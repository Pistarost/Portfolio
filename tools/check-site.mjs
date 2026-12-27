#!/usr/bin/env node
/* Looks through every file of a finished site for what must not be public, and fails if it finds any:

     node tools/check-site.mjs [folder]      site/ if no folder is named

   Private names are not written here, because this file is public too. They come from the PC it runs on (git's
   name and e-mail, the account, the machine) and from private-words.local.txt, one word a line, which git ignores.
   Words that are meant to be public are listed in PUBLIC below. */
import {execFileSync} from "node:child_process";
import {existsSync,readFileSync,readdirSync} from "node:fs";
import {homedir,hostname,userInfo} from "node:os";
import {basename,dirname,extname,join,relative,resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {gunzipSync} from "node:zlib";

const here=join(dirname(fileURLToPath(import.meta.url)),".."), site=resolve(process.argv[2]||"site");
const PUBLIC=new Set(["pistarost","users","noreply","github","gmail","mail","outlook"]);
const plain=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const git=k=>{ const all=[]; for(const a of [["config",k],["config","--global",k]]) try{ all.push(execFileSync("git",a,{cwd:here,encoding:"utf8"}).trim()); }catch{} return all; };
const local=join(here,"private-words.local.txt");
const said=[...git("user.name"),...git("user.email"),userInfo().username,basename(homedir()),hostname(),...(existsSync(local)?readFileSync(local,"utf8").split(/\r?\n/):[])];
const words=[...new Set(said.flatMap(s=>plain(s).split(/[^a-z0-9]+/)).filter(w=>w.length>=4&&!PUBLIC.has(w)&&!/^\d+$/.test(w)))];
if(words.length<2) console.warn("Few private words are known on this PC: add them to private-words.local.txt.");

/* Files that have no business on the site, whatever is in them. */
const FILES=[[/\.map$/,"source map"],[/\.(md|mdx|log|bak|orig|psd|sqlite|db|ts|tsx|py|ps1|sh)$/i,"working file"],[/(^|\/)\.(?!nojekyll$)[^/]*/,"hidden file"],[/my-ascend-setup|credential|secret|\.env|package(-lock)?\.json$|node_modules/i,"private file"]];
const KNOWN=new Set([".html",".js",".css",".txt",".json",".webmanifest",".xml",".svg",".png",".jpg",".webp",".woff2",".mp3",".bin",".nojekyll",""]);
const TEXT=[
  [/[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}/gi,"e-mail address"],
  [/\bmailto:[^"'\s>]*/gi,"link to write to someone"],
  // a licence may name the project it belongs to (owner/project); a person's page, or anything of the owner's, may not be here
  [/\b(?:gist\.)?github\.com\/(?:pistarost\b[^\s"'<>)]*|(?!sponsors\/|orgs\/)[\w-]+(?=\/?(?:[\s"'<>)?#]|$)))/gi,"GitHub profile"],
  [/\b(?:(?:ghp|gho|ghs|github_pat|xox[abprs]|glpat|AIza|AKIA)[-_]?|sk[-_])[A-Za-z0-9_-]{16,}/g,"token"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY/g,"private key"],
  [/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\./g,"signed token"],
  [/[A-Za-z]:[\\/]+(Users|Projects)\b[^"'`\s<]{0,60}/g,"path on a PC"],
  [/\/(home|Users)\/[a-z][\w.-]+\//g,"path on a PC"],
  [/sourceMappingURL=(?!data:)[^\s*]+/g,"source map link"],
  [/my-ascend-setup/g,"private file"],
  [/content="https?:\/\/(localhost|127\.)[^"]*/g,"address on this PC (build Oakling with --site)"],
];
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(d,e.name)):[join(d,e.name)]);
const files=walk(site), found=[], hosts=new Map();
for(const f of files){
  const name=relative(site,f).replaceAll("\\","/"), ext=extname(f).toLowerCase(), raw=readFileSync(f), body=raw[0]===0x1f&&raw[1]===0x8b?gunzipSync(raw):raw;
  for(const [re,why] of FILES) if(re.test(name)) found.push([name,why]);
  if(!KNOWN.has(ext)) found.push([name,"unknown kind of file"]);
  // Pictures and sound carry notes too (camera, author, title), so every file is read as text as well.
  const text=body.toString("latin1").includes("\0")?body.toString("latin1"):body.toString("utf8"), low=plain(text);
  for(const w of words){ const i=low.search(new RegExp(`(?<![a-z0-9])${w}(?![a-z0-9])`)); if(i>=0) found.push([name,`private word no. ${words.indexOf(w)+1} (${w[0]}…, ${w.length} letters)`]); }
  if(![".png",".jpg",".webp",".woff2",".mp3",".bin"].includes(ext)){
    for(const [re,why] of TEXT) for(const m of text.matchAll(re)) found.push([name,`${why}: ${why.includes("token")||why.includes("key")?"(hidden)":m[0].slice(0,60)}`]);
    for(const m of text.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) hosts.set(m[1],(hosts.get(m[1])||new Set()).add(name));
  }
}
console.log(`Looked through ${files.length} files for ${words.length} private words, addresses, tokens and working files.`);
console.log("Other sites named: "+([...hosts].map(([h,s])=>`${h} (${s.size})`).join(", ")||"none"));
if(found.length){ console.error(`\n${found.length} things that must not be public:`); const by=new Map(); for(const [f,w] of found) by.set(w,(by.get(w)||new Set()).add(f)); for(const [w,f] of [...by].slice(0,40)) console.error(`  ${w}\n      in ${[...f].slice(0,3).join(", ")}${f.size>3?` and ${f.size-3} more`:""}`); process.exit(1); }
console.log("Nothing private found.");
