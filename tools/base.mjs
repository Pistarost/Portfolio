/* The folder of the host the site lives in, always with a slash at both ends: "/Portfolio/", or "/" alone.
   Git Bash on Windows turns --base /Portfolio/ into C:/Program Files/Git/Portfolio/ before Node sees it, which
   would build a site full of wrong links, so anything that is not a plain folder is refused. */
export function readBase(raw="/Portfolio/"){
  const base=("/"+raw+"/").replace(/\/+/g,"/");
  if(!/^\/([\w.~-]+\/)*$/.test(base)){ console.error(`"${raw}" is not a folder of a site. In Git Bash leave the first slash out (Portfolio), and use . for the root.`); process.exit(1); }
  return base.replace(/^\/\.\/$/,"/");
}
/* How Mettle asks whether to show its filled example (?demo=1). */
export const EXAMPLE=/demo=1|\.(?:get|has)\(["']demo["']\)/;
export const arg=(name,otherwise)=>{ const i=process.argv.indexOf("--"+name); return i>0?process.argv[i+1]:otherwise; };
