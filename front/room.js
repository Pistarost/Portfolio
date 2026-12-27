/* The light switch in the room: day or night, whatever the device says, and it stays as you left it.
   Loaded before the page is drawn, so the room never flashes in the wrong light. Without it the page
   simply follows the device. */
{
  const root=document.documentElement, here=document.currentScript.src, KEY="pistarost.light", device=matchMedia("(prefers-color-scheme:dark)");
  let kept=null; try{ kept=localStorage.getItem(KEY); }catch{}
  const lit=()=>kept?kept==="on":!device.matches;
  function show(){
    root.dataset.light=lit()?"on":"off";
    for(const s of document.querySelectorAll("source.night")) s.media=lit()?"not all":"all";
    document.querySelector(".switch")?.setAttribute("aria-checked",lit());
    for(const m of document.querySelectorAll("meta[name=theme-color]")) m.content=lit()?"#f3c553":"#2b2f4e";
  }
  show();
  try{ sessionStorage.setItem("pistarost.room",location.pathname.replace(/index\.html$/,"")); }catch{} // the apps' way back leads here (way-back.html)
  addEventListener("DOMContentLoaded",()=>{
    const b=document.querySelector(".switch"); if(!b) return; b.hidden=false; show();
    b.addEventListener("click",()=>{ kept=lit()?"off":"on"; try{ localStorage.setItem(KEY,kept); }catch{} root.classList.add("switched"); show(); built?.light(); });
  });
  device.addEventListener("change",()=>{ show(); built?.light(); });

  /* The same room in 3D takes the drawing's place (room3d.js, made from room3d/). It comes after everything
     else has loaded, so it never keeps the page waiting, and it stays away from anyone who asked for less
     motion or less data. If anything about it fails, the drawing is simply still there. */
  let built=null;
  // Oakling's own rule for its light (its layout.tsx): a flight from this room to its garden ends at that hour
  const appDark=()=>{ let s=null; try{ s=localStorage.getItem("ll-theme"); }catch{} return s==="dark"||s!=="light"&&device.matches; };
  // a hand near an app: its first page can already come
  const asked=new Set(), near=href=>{ if(asked.has(href)) return; asked.add(href); const l=document.createElement("link"); l.rel="prefetch"; l.href=href; document.head.append(l); };
  // the last picture of the flight goes along, and the app starts from it (way-back.html)
  const leave=(href,view)=>{ if(view) try{ sessionStorage.setItem("pistarost.view",JSON.stringify(view)); }catch{} location.href=href; };
  addEventListener("load",()=>{
    const room=document.querySelector(".room");
    if(!room||!window.WebGL2RenderingContext||matchMedia("(prefers-reduced-motion:reduce),(forced-colors:active)").matches||navigator.connection?.saveData) return;
    const start=async()=>{ try{
      const {build}=await import("./room3d.js"); await document.fonts.load("800 40px Jakarta");
      built=await build({room,up:new URL("./",here).href,lit,weekday:(new Date().getDay()+6)%7,near,appDark,leave}); built?.show();
      // what moves by itself can be told to stop: the first Tab stop after the light switch, seen only when it has the focus
      const s=document.querySelector(".still"); if(built&&s){ s.hidden=false; s.addEventListener("click",()=>{ const on=s.getAttribute("aria-pressed")!=="true"; s.setAttribute("aria-pressed",on); built.still(on); }); }
    }catch(e){ built=null; room.querySelector(".built")?.remove(); document.documentElement.dataset.drawn=e.message; console.warn("The room stays a drawing:",e.message); } };
    window.requestIdleCallback?requestIdleCallback(start,{timeout:1500}):setTimeout(start,200);
  });
}
