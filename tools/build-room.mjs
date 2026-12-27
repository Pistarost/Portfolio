#!/usr/bin/env node
/* Makes front/room3d.js, the built room, out of room3d/ and three.js: one file, with only the parts used.

     node tools/build-room.mjs            and then tools/assemble.mjs, as always

   The result is committed, so putting the site together needs neither three.js nor a bundler. This does:
   three.js 0.188.0 unpacked in .build/three/package (npm pack three@0.188.0), and esbuild, borrowed from
   Oakling's packages in .build/oakling-src or from wherever ESBUILD_FROM says. */
import {createRequire} from "node:module";
import {existsSync,readFileSync,statSync} from "node:fs";
import {gzipSync} from "node:zlib";
import {dirname,join} from "node:path";
import {fileURLToPath} from "node:url";

const root=join(dirname(fileURLToPath(import.meta.url)),".."), three=join(root,".build/three/package"), out=join(root,"front/room3d.js");
const from=process.env.ESBUILD_FROM||join(root,".build/oakling-src");
if(!existsSync(three)){ console.error("There is no .build/three/package. In .build/three run: npm pack three@0.188.0, and unpack it."); process.exit(1); }
const {version}=JSON.parse(readFileSync(join(three,"package.json"),"utf8")); if(version!=="0.188.0"){ console.error(`The room is written for three.js 0.188.0, this is ${version}.`); process.exit(1); }
const {build}=createRequire(join(from,"package.json"))("esbuild");
await build({entryPoints:[join(root,"room3d/room.js")],outfile:out,bundle:true,format:"esm",minify:true,target:["es2022","safari16"],alias:{three:join(three,"build/three.module.js")},legalComments:"none",logLevel:"warning",
  banner:{js:"/* The room in 3D. Source: room3d/ in this repository. Contains three.js 0.188.0, Copyright 2010-2026 three.js authors, MIT licence: three-LICENSE.txt */"}});
console.log(`front/room3d.js: ${(statSync(out).size/1024).toFixed(0)} KB, ${(gzipSync(readFileSync(out)).length/1024).toFixed(0)} KB sent`);
