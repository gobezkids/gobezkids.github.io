/* gk-v60 · Practice board for the notes pages (notes/ and study/).
   The drawing lives only in this page's memory: it stays while the page is open and is gone when the child leaves.
   Nothing drawn is ever stored or sent. The only thing counted (anonymously) is that the board was opened.
   While the board is open, nothing on the page can be selected, and no long-press menu, magnifier, scroll or zoom starts from the board. */
(function(){var d=document.documentElement;
function lg(){return (d.lang||"en").indexOf("am")===0?"am":"en"}
var T={en:{open:"Practice board",title:"Practice board",pen:"Pen colour",thin:"Thin line",thick:"Thick line",erase:"Eraser",undo:"Undo",
  bg:"Paper: plain, grid or lines",big:"Make the board bigger",small:"Make the board smaller",close:"Close the board",clear:"Clear the board",
  sure:"Clear the whole board?",yes:"Yes, clear",no:"No, keep it",c:["Dark","Blue","Red"]},
 am:{open:"መለማመጃ ሰሌዳ",title:"መለማመጃ ሰሌዳ",pen:"የብዕር ቀለም",thin:"ቀጭን መስመር",thick:"ወፍራም መስመር",erase:"ማጥፊያ",undo:"መልስ",
  bg:"ወረቀት፦ ባዶ፣ ሰንጠረዥ ወይም መስመሮች",big:"ሰሌዳውን አስፉ",small:"ሰሌዳውን አሳንሱ",close:"ሰሌዳውን ዝጉ",clear:"ሰሌዳውን አጽዱ",
  sure:"ሰሌዳውን በሙሉ ላጽዳው?",yes:"አዎ፣ አጽዳ",no:"አይ፣ ይቆይ",c:["ጥቁር","ሰማያዊ","ቀይ"]}};
var PAL={day:["#18204A","#3B4BDB","#E5484D"],night:["#EEF2FF","#7FD8FF","#FF7A85"]};
function theme(){return d.getAttribute("data-fx")==="night"?"night":"day"}
var css=document.createElement("style");css.textContent=
'.gkpb-fab{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:60;display:inline-flex;align-items:center;gap:8px;min-height:56px;padding:8px 18px;border:0;border-radius:999px;font:inherit;font-weight:700;color:#fff;background:linear-gradient(135deg,#4B5BFF,#00A9C2);box-shadow:0 10px 26px rgba(75,91,255,.42);cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}'+
'html[data-fx="night"] .gkpb-fab{background:linear-gradient(135deg,#7C5CFF,#16B8D8);box-shadow:0 0 26px rgba(124,92,255,.6)}'+
'.gkpb-fab .i{font-size:1.35rem}.gkpb-fab:focus-visible,.gkpb button:focus-visible{outline:4px solid #FFC93C;outline-offset:2px}'+
'.gkpb{position:fixed;left:0;right:0;bottom:0;height:60vh;height:60dvh;z-index:70;display:flex;flex-direction:column;background:#fff;border-radius:24px 24px 0 0;box-shadow:0 -14px 40px rgba(20,30,90,.35);border-top:2px solid rgba(110,125,255,.55);overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:contain}'+
'.gkpb.full{height:100vh;height:100dvh;border-radius:0}'+
'html[data-fx="night"] .gkpb{background:#121838;border-top-color:rgba(127,216,255,.5)}'+
'.gkpb-bar{display:flex;flex-direction:column;gap:6px;padding:8px 10px;padding-left:max(10px,env(safe-area-inset-left,0px));padding-right:max(10px,env(safe-area-inset-right,0px));background:linear-gradient(90deg,#4B5BFF,#00A9C2);color:#fff;touch-action:manipulation}'+
'html[data-fx="night"] .gkpb-bar{background:linear-gradient(90deg,#5A3FE0,#0F8FB0)}'+
'.gkpb-row{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.gkpb-row .t{flex:1;font-weight:700;font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.gkpb button{display:inline-grid;place-items:center;min-width:38px;height:40px;padding:0 5px;border-radius:11px;border:2px solid transparent;background:rgba(255,255,255,.2);color:#fff;font:inherit;font-size:1.15rem;font-weight:700;cursor:pointer;-webkit-touch-callout:none}'+
'.gkpb button[aria-pressed="true"]{background:rgba(255,255,255,.95);color:#18204A;border-color:#fff}'+
'.gkpb .sw{width:38px;padding:0}.gkpb .sw i{width:24px;height:24px;border-radius:50%;border:2px solid #fff;display:block}'+
'.gkpb .ask{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:rgba(0,0,0,.18);border-radius:12px;padding:6px 8px}.gkpb .ask[hidden]{display:none}.gkpb .ask b{flex:1}'+
'.gkpb .ask button{padding:0 12px;font-size:.95rem}'+
'.gkpb-pad{position:relative;flex:1;min-height:0}.gkpb canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}'+
'.gkpb-pad.grid{background-image:linear-gradient(rgba(75,91,255,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(75,91,255,.13) 1px,transparent 1px);background-size:28px 28px}'+
'.gkpb-pad.lines{background-image:linear-gradient(transparent 39px,rgba(75,91,255,.22) 39px,rgba(75,91,255,.22) 40px);background-size:100% 40px}'+
'html[data-fx="night"] .gkpb-pad.grid{background-image:linear-gradient(rgba(127,216,255,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(127,216,255,.13) 1px,transparent 1px)}'+
'html[data-fx="night"] .gkpb-pad.lines{background-image:linear-gradient(transparent 39px,rgba(127,216,255,.22) 39px,rgba(127,216,255,.22) 40px)}'+
'html.gkpb-on,html.gkpb-on body,html.gkpb-on body *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}'+
'html.gkpb-on body{padding-bottom:62vh}html.gkpb-on .gkpb-fab{display:none}'+
'@media print{.gkpb,.gkpb-fab{display:none!important}html.gkpb-on body{padding-bottom:0}}';
document.head.appendChild(css);
var fab=document.createElement("button");fab.type="button";fab.className="gkpb-fab";fab.setAttribute("aria-haspopup","dialog");fab.innerHTML='<span class="i" aria-hidden="true">✏️</span><span class="l"></span>';
document.body.appendChild(fab);
var box=null,cv,cx,pad,strokes=[],cur=null,pid=null,col=0,thick=false,erase=false,bgMode=0,BG=["","grid","lines"],dpr=1;
function txt(){var L=T[lg()];fab.querySelector(".l").textContent=L.open;fab.setAttribute("aria-label",L.open);if(!box)return;
 box.setAttribute("aria-label",L.title);box.querySelector(".t").textContent="✏️ "+L.title;
 var q=function(s){return box.querySelector(s)};
 box.querySelectorAll(".sw").forEach(function(b,i){b.setAttribute("aria-label",L.pen+": "+L.c[i]);b.title=L.c[i]});
 [["[data-a=size]",thick?L.thick:L.thin],["[data-a=erase]",L.erase],["[data-a=undo]",L.undo],["[data-a=bg]",L.bg],["[data-a=clear]",L.clear],["[data-a=close]",L.close],["[data-a=full]",box.classList.contains("full")?L.small:L.big]]
  .forEach(function(p){var b=q(p[0]);b.setAttribute("aria-label",p[1]);b.title=p[1]});
 q(".ask b").textContent=L.sure;q("[data-a=yes]").textContent=L.yes;q("[data-a=no]").textContent=L.no}
function tools(){var P=PAL[theme()];box.querySelectorAll(".sw").forEach(function(b,i){b.firstChild.style.background=P[i];b.setAttribute("aria-pressed",String(!erase&&col===i))});
 var s=box.querySelector("[data-a=size]");s.textContent=thick?"●":"•";s.setAttribute("aria-pressed",String(thick));
 box.querySelector("[data-a=erase]").setAttribute("aria-pressed",String(erase));
 box.querySelector("[data-a=full]").textContent=box.classList.contains("full")?"⤡":"⤢";pad.className="gkpb-pad "+BG[bgMode];txt()}
function size(){var r=pad.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,3);cv.width=Math.max(1,Math.round(r.width*dpr));cv.height=Math.max(1,Math.round(r.height*dpr));redraw()}
function line(s,a,b){cx.globalCompositeOperation=s.e?"destination-out":"source-over";cx.strokeStyle=s.e?"#000":PAL[theme()][s.c];cx.lineWidth=s.w;
 cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke()}
function dot(s,a){cx.globalCompositeOperation=s.e?"destination-out":"source-over";cx.fillStyle=s.e?"#000":PAL[theme()][s.c];cx.beginPath();cx.arc(a[0],a[1],s.w/2,0,7);cx.fill()}
function paint(s){var p=s.p;if(p.length===1){dot(s,p[0]);return}for(var i=1;i<p.length;i++)line(s,p[i-1],p[i])}
function redraw(){cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.setTransform(dpr,0,0,dpr,0,0);cx.lineCap="round";cx.lineJoin="round";strokes.forEach(paint)}
function pt(e){var r=cv.getBoundingClientRect();return [Math.round((e.clientX-r.left)*10)/10,Math.round((e.clientY-r.top)*10)/10]}
function down(e){if(pid!==null||(e.pointerType==="mouse"&&e.button!==0))return;e.preventDefault();pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(x){}
 cur={c:col,w:erase?26:(thick?9:4),e:erase,p:[pt(e)]};strokes.push(cur);dot(cur,cur.p[0])}
function move(e){if(e.pointerId!==pid||!cur)return;e.preventDefault();var ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];if(!ev.length)ev=[e];
 ev.forEach(function(x){var a=cur.p[cur.p.length-1],b=pt(x);if(Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])<0.6)return;cur.p.push(b);line(cur,a,b)})}
function up(e){if(e.pointerId!==pid)return;e.preventDefault();pid=null;cur=null}
function stop(e){if(box&&!box.hidden&&e.cancelable)e.preventDefault()}
function build(){box=document.createElement("section");box.className="gkpb";box.setAttribute("role","dialog");box.setAttribute("aria-modal","false");
 box.innerHTML='<div class="gkpb-bar"><div class="gkpb-row"><span class="t"></span><button type="button" data-a="full"></button><button type="button" data-a="close">✕</button></div>'+
  '<div class="gkpb-row"><button type="button" class="sw" data-c="0"><i></i></button><button type="button" class="sw" data-c="1"><i></i></button><button type="button" class="sw" data-c="2"><i></i></button>'+
  '<button type="button" data-a="size"></button><button type="button" data-a="erase">⌫</button><button type="button" data-a="undo">↶</button><button type="button" data-a="bg">▦</button><button type="button" data-a="clear">🗑</button></div>'+
  '<div class="ask" hidden><b></b><button type="button" data-a="yes"></button><button type="button" data-a="no"></button></div></div><div class="gkpb-pad"><canvas></canvas></div>';
 document.body.appendChild(box);pad=box.querySelector(".gkpb-pad");cv=box.querySelector("canvas");cx=cv.getContext("2d");
 box.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var a=b.getAttribute("data-a"),ask=box.querySelector(".ask");
  if(b.classList.contains("sw")){col=+b.getAttribute("data-c");erase=false}
  else if(a==="size"){thick=!thick;erase=false}else if(a==="erase"){erase=!erase}
  else if(a==="undo"){strokes.pop();redraw()}else if(a==="bg"){bgMode=(bgMode+1)%3}
  else if(a==="clear"){ask.hidden=false;box.querySelector("[data-a=no]").focus()}
  else if(a==="yes"){strokes=[];redraw();ask.hidden=true}else if(a==="no"){ask.hidden=true}
  else if(a==="full"){box.classList.toggle("full");requestAnimationFrame(size)}else if(a==="close"){hide();return}
  tools()});
 cv.addEventListener("pointerdown",down);cv.addEventListener("pointermove",move);cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("lostpointercapture",up);
 ["touchstart","touchmove","gesturestart","dblclick"].forEach(function(t){cv.addEventListener(t,function(e){if(e.cancelable)e.preventDefault()},{passive:false})});
 box.addEventListener("contextmenu",function(e){e.preventDefault()});box.addEventListener("selectstart",function(e){e.preventDefault()});
 box.addEventListener("touchmove",function(e){if(e.target.closest(".gkpb-bar")&&e.cancelable)e.preventDefault()},{passive:false});
 box.addEventListener("keydown",function(e){if(e.key==="Escape")hide()});
 window.addEventListener("resize",function(){if(box&&!box.hidden)size()});window.addEventListener("gkfx",function(){if(box){tools();redraw()}});}
function show(){if(!box)build();box.hidden=false;d.classList.add("gkpb-on");try{var s=getSelection();if(s)s.removeAllRanges()}catch(e){}
 tools();requestAnimationFrame(size);box.querySelector("[data-a=close]").focus({preventScroll:true});
 try{if(window.gamesTrack)gamesTrack("board-open",{page:location.pathname.indexOf("/study/")>=0?"study":"notes"})}catch(e){}}
function hide(){if(!box)return;box.hidden=true;d.classList.remove("gkpb-on");pid=null;cur=null;fab.focus({preventScroll:true})}
fab.onclick=show;
/* while the board is open, nothing on the page starts a selection or the long-press menu */
document.addEventListener("selectstart",stop);document.addEventListener("contextmenu",function(e){if(box&&!box.hidden&&box.contains(e.target))e.preventDefault()});
new MutationObserver(txt).observe(d,{attributes:true,attributeFilter:["lang"]});txt();
window.gkBoard={open:show,close:hide,n:function(){return strokes.length}};
})();
