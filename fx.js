/* gk-v60 · the ☀️/🌙 switch on every page, and a one-time welcome after moving to www.gobezkids.com. Nothing here is sent anywhere. */
(function(){var d=document.documentElement;
function lg(){return (d.lang||"en").indexOf("am")===0?"am":"en"}
function rd(k,v){try{var x=localStorage.getItem("gk."+k);return x==null?v:JSON.parse(x)}catch(e){return v}}
function wr(k,v){try{localStorage.setItem("gk."+k,JSON.stringify(v))}catch(e){}}
var T={en:{toNight:"Switch to the dark look",toDay:"Switch to the light look",wH:"Welcome to our new home! 🎉",
  wP:"Gobez Kids now lives at www.gobezkids.com. Your stars came with you.",wS:"Put the new Gobez Kids on your home screen, so it opens here every time:",
  and:"Android phone",andS:["Tap the menu ⋮ (three dots) at the top right.","Tap “Add to Home screen” or “Install app”.","Press and hold the old Gobez Kids icon, then remove it."],
  ios:"iPhone or iPad",iosS:["Tap the Share button (a square with an arrow up).","Tap “Add to Home Screen”.","Press and hold the old Gobez Kids icon, then remove it."],ok:"Got it!"},
 am:{toNight:"ወደ ጨለማው ገጽታ ቀይሩ",toDay:"ወደ ብሩሁ ገጽታ ቀይሩ",wH:"ወደ አዲሱ ቤታችን እንኳን ደህና መጣችሁ! 🎉",
  wP:"ጎበዝ ልጆች አሁን በwww.gobezkids.com ይገኛል። ኮከቦቻችሁ አብረዋችሁ መጥተዋል።",wS:"ሁልጊዜ እዚህ እንዲከፈት አዲሱን ጎበዝ ልጆች በስልካችሁ መነሻ ገጽ ላይ አስቀምጡ፦",
  and:"የAndroid ስልክ",andS:["ከላይ በቀኝ በኩል ያሉትን ሦስት ነጥቦች ⋮ ንኩ።","“Add to Home screen” ወይም “Install app”ን ንኩ።","የድሮውን የጎበዝ ልጆች ምልክት ተጭናችሁ ያዙና አስወግዱት።"],
  ios:"iPhone ወይም iPad",iosS:["የShare ቁልፉን ንኩ (ወደ ላይ ቀስት ያለበት ካሬ)።","“Add to Home Screen”ን ንኩ።","የድሮውን የጎበዝ ልጆች ምልክት ተጭናችሁ ያዙና አስወግዱት።"],ok:"ገባኝ!"}};
/* the switch: in the top bar, just before the language button */
var top=document.querySelector(".top"),b=null;
if(top){b=document.createElement("button");b.type="button";b.className="btn ghost sm fxsw";
 var lb=top.querySelector("[data-lang]");if(lb)top.insertBefore(b,lb);else top.appendChild(b);
 b.onclick=function(){var t=d.getAttribute("data-fx")==="night"?"day":"night";wr("theme",t);d.classList.add("fxfade");
  if(window.gkFx)gkFx();draw();setTimeout(function(){d.classList.remove("fxfade")},450);
  try{window.dispatchEvent(new CustomEvent("gkfx",{detail:t}))}catch(e){}}}
function draw(){if(!b)return;var n=d.getAttribute("data-fx")==="night",L=T[lg()];b.textContent=n?"☀️":"🌙";
 b.setAttribute("aria-label",n?L.toDay:L.toNight);b.title=n?L.toDay:L.toNight;b.setAttribute("aria-pressed",String(n))}
/* follow the phone's own setting until the child picks one */
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){if(rd("theme",null)==null&&window.gkFx){gkFx();draw();window.dispatchEvent(new CustomEvent("gkfx"))}})}catch(e){}
new MutationObserver(function(){draw();if(card)fill()}).observe(d,{attributes:true,attributeFilter:["lang","data-fx"]});draw();
/* welcome, once, after arriving from the old address */
var card=null;
function fill(){var L=T[lg()],ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 function ol(h,s,first){return '<div class="fxst'+(first?' on':'')+'"><b></b><ol>'+s.map(function(){return "<li></li>"}).join("")+"</ol></div>"}
 var x=card.querySelector(".bx");x.innerHTML='<div class="fxwi" aria-hidden="true">🏡</div><h2 id="fxwH"></h2><p class="fxwp"></p><p class="fxws"></p>'+(ios?ol(0,L.iosS,1)+ol(0,L.andS):ol(0,L.andS,1)+ol(0,L.iosS))+'<button type="button" class="btn go"></button>';
 x.querySelector("h2").textContent=L.wH;x.querySelector(".fxwp").textContent=L.wP;x.querySelector(".fxws").textContent=L.wS;
 var st=x.querySelectorAll(".fxst"),order=ios?[["ios","iosS"],["and","andS"]]:[["and","andS"],["ios","iosS"]];
 st.forEach(function(s,i){s.querySelector("b").textContent=L[order[i][0]];s.querySelectorAll("li").forEach(function(li,j){li.textContent=L[order[i][1]][j]})});
 var ok=x.querySelector("button");ok.textContent=L.ok;ok.onclick=function(){card.remove();card=null}}
if(rd("moved",0)){wr("moved",0);card=document.createElement("div");card.className="party fxwelcome";card.setAttribute("role","dialog");card.setAttribute("aria-modal","true");card.setAttribute("aria-labelledby","fxwH");
 card.innerHTML='<div class="bx"></div>';var s=document.createElement("style");
 s.textContent=".fxwelcome .bx{text-align:left;align-items:stretch;max-height:92vh;overflow:auto}.fxwelcome h2{text-align:center;font-size:1.4rem}.fxwi{font-size:3rem;text-align:center}.fxwelcome p{margin:0}.fxws{font-weight:700}.fxst{border:1.5px solid var(--line);border-radius:16px;padding:10px 12px}.fxst.on{border-color:var(--sky3)}.fxst ol{margin:6px 0 0;padding-left:1.4em}.fxst li{margin:3px 0}.fxwelcome .bx{gap:10px;padding:20px}.fxwelcome .fxst{font-size:.95rem}.fxwi{font-size:2.4rem!important;line-height:1}.fxwelcome .btn{align-self:center}";
 document.head.appendChild(s);document.body.appendChild(card);fill();setTimeout(function(){var k=card&&card.querySelector("button");if(k)k.focus({preventScroll:true});var bx=card&&card.querySelector(".bx");if(bx)bx.scrollTop=0},50)}
})();
