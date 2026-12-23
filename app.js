(function(){
var P=["Tovuq","Tandir","Akarachka","Golen","File","Qanot","Butaka","Jigar"],K="gusht_v2",db={days:{},debts:[]},st={date:iso(new Date()),sheet:null};
try{var s=localStorage.getItem(K);if(s)db=JSON.parse(s)}catch(e){}
if(!db.days)db.days={};if(!db.debts)db.debts=[];if(!db.products)db.products=P.slice();P=db.products;if(!db.titles)db.titles={};
if(!db.manual)db.manual=[];
db.debts.forEach(function(x){if(x.a4==null)x.a4=x.amt});
db.debts.forEach(function(x){if(!x.log){x.log=[];x.g=x.amt;x.pb=x.paid?0:x.amt;if(x.paid){x.log.push({t:Date.now(),d:x.date,k:"p",a:-x.g});x.amt=0}}});
db.mTg2=1;db.mTg=1;
if(!db.rmTg){db.rmTg=1;var ri=db.products.indexOf("Tovuq go‘shti");if(ri>-1)db.products.splice(ri,1);db.manual=db.manual.filter(function(z){return z!=="Tovuq go‘shti"})}
function save(){try{localStorage.setItem(K,JSON.stringify(db))}catch(e){}}
var $=function(i){return document.getElementById(i)};
function iso(d){var m=d.getMonth()+1,k=d.getDate();return d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(k<10?"0":"")+k}
function addDays(s,n){var d=new Date(s+"T00:00:00");d.setDate(d.getDate()+n);return iso(d)}
function num(v){var x=parseFloat(String(v).replace(",",".").replace(/\s/g,""));return isFinite(x)?x:0}
function sumExpr(v){var s=String(v).replace(/\s/g,""),t=0,ok=0,re=/([+-]?)([^+-]+)/g,m;while((m=re.exec(s))){var n=numM(m[2]);if(n){t+=(m[1]==="-"?-n:n);ok=1}}return ok?r2(t):0}
function hasX(v){return /\+|\d-/.test(String(v))}
function numM(v){var s=String(v).trim();if(/^\d{1,3}([.,\s\u00a0]\d{3})+$/.test(s))return parseFloat(s.replace(/\D/g,""));return num(v)}
function q(n){return Number(n.toFixed(2)).toLocaleString("ru-RU")}
function sh(n){return Math.round(n).toLocaleString("ru-RU")}
function money(n){return sh(n)+" so‘m"}
function sg(n){return(n<0?"−":"+")+sh(Math.abs(n))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]})}
function fmtP(v){return String(v).split("+").map(function(p){var d=p.replace(/\D/g,"");return d.replace(/\B(?=(\d{3})+(?!\d))/g,".")}).join("+")}
window.fmtP=fmtP;
function vv(x){return x?String(+Number(x).toFixed(2)):""}
function wD(d){return db.days[d]||(db.days[d]={items:{},exp:[]})}
function r2(n){return Math.round(n*100)/100}
/* Kecha astatka: kiritilmagan bo‘lsa, oldingi kunning "Bugun qolgan" qiymati avtomatik olinadi */
function carryOpen(p,d){for(var n=1;n<=31;n++){var k=addDays(d,-n),x=db.days[k]&&db.days[k].items&&db.days[k].items[p];if(x&&x.left!=null)return x.left}return 0}
function calc(p,d){
  var it=(db.days[d]&&db.days[d].items[p])||{},open=it.open!=null?it.open:carryOpen(p,d),has=it.left!=null;
  var sold=has?r2(open+(it.in||0)-(it.home||0)-(it.left||0)):0,sell=it.sell||0,pf=it.pf||0;
  var auto=sold,autoHas=has;if(db.manual.indexOf(p)>-1||it.msold!=null){has=it.msold!=null;sold=has?(it.msold||0):0}
  return{auto:auto,autoHas:autoHas,it:it,open:open,has:has,sold:sold,sell:sell,rev:r2(sold*sell),pf:pf,p5:r2(sold*pf)};
}
function dayTot(d){
  var r=0,e=0,q2=0,p5=0,kg=0;P.forEach(function(p){var c=calc(p,d);r+=c.rev;p5+=c.p5;kg+=c.sold});kg=r2(kg);
  ((db.days[d]&&db.days[d].exp)||[]).forEach(function(x){e+=x.amt});
  db.debts.forEach(function(x){if(x.date===d)q2+=x.pb});
  return{p5:p5,kg:kg,rev:r,exp:e,debt:q2,out:e+q2,profit:r-(e+q2)};
}
function period(pre){
  var set={},t={rev:0,out:0,net:0,f:0,z:0,exp:0,debt:0,p5:0};Object.keys(db.days).forEach(function(k){set[k]=1});db.debts.forEach(function(x){set[x.date]=1});
  Object.keys(set).forEach(function(k){if(k.indexOf(pre)===0){var x=dayTot(k);t.rev+=x.rev;t.out+=x.exp+x.debt;t.exp+=x.exp;t.debt+=x.debt;t.p5+=x.p5}});
  t.net=t.rev-t.out;t.f=Math.max(0,t.net);t.z=Math.max(0,-t.net);return t;
}
function periodL(l){var t={rev:0,exp:0,debt:0};l.forEach(function(k){var x=dayTot(k);t.rev+=x.rev;t.exp+=x.exp;t.debt+=x.debt});t.out=t.exp+t.debt;t.net=t.rev-t.out;t.f=Math.max(0,t.net);t.z=Math.max(0,-t.net);return t}
function r4(x){return !x.paid&&!x.l7}
function keyOf(x){return String(x.name).trim().toLowerCase()}
function recalc(x){var a=x.g;x.log.forEach(function(l){a+=l.a});x.amt=Math.max(0,a);x.paid=x.amt<=0.0001}
function unpaidOf(k){return db.debts.filter(function(x){return !x.paid&&keyOf(x)===k}).sort(function(a,b){return a.date<b.date?-1:a.date>b.date?1:0})}
function totOf(k){return unpaidOf(k).reduce(function(a,x){return a+x.amt},0)}
function personObj(k){var u=unpaidOf(k);return u.length?{name:u[0].name,phone:u[0].phone,amt:totOf(k)}:null}
function setAmt(x,v){var dl=v-x.amt;if(!dl)return;x.log.push({t:Date.now(),d:st.date,k:"e",a:dl});recalc(x)}
function payPerson(k,p){var left=Math.min(p,totOf(k));unpaidOf(k).forEach(function(x){if(left<=0)return;var u=Math.min(x.amt,left);x.log.push({t:Date.now(),d:st.date,k:"p",a:-u});left-=u;recalc(x)})}
function lendPerson(k,a){var u=unpaidOf(k);if(!u.length)return;var l=u[u.length-1];db.debts.push({id:"q"+Date.now(),name:l.name,phone:l.phone,amt:a,a4:0,l7:true,g:a,pb:a,log:[],ts:Date.now(),date:st.date,paid:false})}
function setTotal(k,T){var u=unpaidOf(k),dl=T-totOf(k);if(!u.length||!dl)return;if(dl>0){var l=u[u.length-1];l.log.push({t:Date.now(),d:st.date,k:"e",a:dl});recalc(l)}else{var r=-dl;for(var i=u.length-1;i>=0&&r>0;i--){var c=Math.min(u[i].amt,r);u[i].log.push({t:Date.now(),d:st.date,k:"e",a:-c});r-=c;recalc(u[i])}}}
function debtTotal(){return db.debts.reduce(function(a,x){return a+(x.paid?0:x.amt)},0)}

function build(){
  var d=st.date;$("dt").value=d;
  var h="<div class=t1><div class=th><span>Mahsulot</span><span>Kecha astatka</span><span>Bugun kelgan</span><span>Uyga ketdi</span><span>Bugun qolgan</span></div>",it;
  var n1=0;P.forEach(function(p,i){
    if(db.manual.indexOf(p)>-1)return;n1++;var c=calc(p,d);it=c.it;
    h+="<div class=tr data-p="+i+"><span class='nm nmx'><em>"+n1+"</em><span class=nt>"+p+"</span><button class=pad data-act=padd data-i="+i+" aria-label=Qo‘shish>+</button>"+(/\s\d+$/.test(p)&&P.indexOf(p.replace(/\s+\d+$/,""))>-1?"<button class='pad pmn' data-act=pdel data-i="+i+" aria-label=Olib-tashlash>−</button>":"")+"</span>"+
    "<input inputmode=decimal data-f=open placeholder=0 value=\""+vv(c.open)+"\">"+
    "<input inputmode=decimal data-f=in placeholder=0 value=\""+(it.in!=null?it.in:"")+"\">"+
    "<input inputmode=decimal data-f=home placeholder=0 value=\""+(it.home!=null?it.home:"")+"\">"+
    "<input inputmode=decimal data-f=left placeholder=0 value=\""+(it.left!=null?it.left:"")+"\"></div>";
  });
  $("t1").innerHTML=h+"</div>";
  h="<div class=t2><div class=th><span>Mahsulot</span><span>Sotildi (kg)</span><span>Narxi (1 kg)</span><span style='text-align:right'>Summa</span></div>";
  P.forEach(function(p,i){
    var c=calc(p,d);
    h+="<div class=tr data-p="+i+"><span class=nm><em>"+(i+1)+"</em>"+p+"</span>"+"<input inputmode=decimal data-f=msold placeholder=0 value=\""+(c.it.msold!=null?c.it.msold:"")+"\">"+
    "<input inputmode=decimal data-f=sell placeholder=0 value=\""+fmtP(vv(c.sell))+"\"><span class=sm></span></div>";
  });
  $("t2").innerHTML=h+"</div>";
  h="<div class=t2><div class=th><span>Mahsulot</span><span>Jami kg</span><span>Foyda narxi (1 kg)</span><span style='text-align:right'>Foyda summa</span></div>";
  P.forEach(function(p,i){var c=calc(p,d);h+="<div class=tr data-p="+i+"><span class=nm><em>"+(i+1)+"</em>"+p+"</span><span class=sd></span><input inputmode=decimal data-f=pf placeholder=0 value=\""+fmtP(vv(c.pf))+"\"><span class=sm></span></div>"});
  h+="<div class=tr><span class=nm>Jami</span><span class=sd id=k5></span><span></span><span class=sm id=s5></span></div>";
  $("t5").innerHTML=h+"</div>";
  refresh();
}
/* ===== Aqlli tizim: kundagi hamma qarz to‘langanda "sana yopildi" tabrigi ===== */
var cdPrev=null,cdQ=[],cdOn=false,cdRaf=0;
function closedMap(){var M={};db.debts.forEach(function(x){var d=x.date||"";if(!d)return;var m=M[d]=M[d]||{n:0,open:0};m.n++;if(!x.paid)m.open++});return M}
function checkClosed(){
  var M=closedMap();
  if(cdPrev===null){cdPrev=M;return}
  Object.keys(M).sort().forEach(function(d){var m=M[d],p=cdPrev[d];
    if(m.n>0&&m.open===0&&p&&p.open>0&&m.n>=p.n)cdQ.push(d)});
  cdPrev=M;
  if(cdQ.length&&!cdOn)showClosed();
}
function showClosed(){
  var d=cdQ.shift();if(!d){cdOn=false;return}
  cdOn=true;var m=(cdPrev&&cdPrev[d])||{n:0};
  if(!document.getElementById("cdStyle")){var s=document.createElement("style");s.id="cdStyle";
    s.textContent="#cdv{position:fixed;inset:0;z-index:100050;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 40%,rgba(16,163,127,.55),rgba(3,10,22,.92) 70%);backdrop-filter:blur(6px);animation:cdF .35s ease}@keyframes cdF{from{opacity:0}to{opacity:1}}"+
    "#cdc{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}"+
    "#cdv .cdb{position:relative;width:100%;max-width:360px;text-align:center;padding:30px 22px 22px;border-radius:28px;color:#fff;background:linear-gradient(160deg,#0f2a44,#0b3b33);border:1px solid rgba(94,240,192,.6);box-shadow:0 0 60px rgba(25,230,176,.55),inset 0 1px 0 rgba(255,255,255,.2);animation:cdP .6s cubic-bezier(.2,1.2,.3,1)}@keyframes cdP{from{transform:scale(.5) translateY(30px);opacity:0}to{transform:none;opacity:1}}"+
    "#cdv .cde{font-size:74px;line-height:1;animation:cdB 1.6s ease-in-out infinite;filter:drop-shadow(0 0 18px rgba(255,200,60,.8))}@keyframes cdB{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-10px) rotate(4deg)}}"+
    "#cdv h2{margin:12px 0 4px;font-size:26px;background:linear-gradient(90deg,#fff,#ffd166,#5ef0c0,#fff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:cdS 2.4s linear infinite}@keyframes cdS{to{background-position:200% center}}"+
    "#cdv .cdd{font:800 30px system-ui;color:#5ef0c0;text-shadow:0 0 18px rgba(94,240,192,.8);margin-top:6px}#cdv .cdt{font:700 17px system-ui;margin:4px 0 8px}#cdv small{display:block;color:#a8c3cf;font-size:13.5px;margin-bottom:16px;line-height:1.4}"+
    "#cdv button{width:100%;border:0;border-radius:14px;padding:14px;font:800 16px system-ui;color:#04221b;background:linear-gradient(135deg,#19e6b0,#ffd166);box-shadow:0 0 20px rgba(25,230,176,.6)}";
    document.head.appendChild(s)}
  var el=document.createElement("div");el.id="cdv";
  el.innerHTML='<canvas id="cdc"></canvas><div class="cdb"><div class="cde">🏆</div><h2>Tabriklaymiz!</h2><div class="cdd">'+fdt(d)+'</div><div class="cdt">sana yopildi · '+WDN[new Date(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8)).getDay()]+'</div><small>Shu kundagi '+(m.n>1?"hamma "+m.n+" ta qarz":"qarz")+' to‘liq to‘landi. Bu kunda qarz qolmadi.</small><button type="button">Davom etish</button></div>';
  document.body.appendChild(el);
  try{navigator.vibrate&&navigator.vibrate([70,40,70,40,140])}catch(e){}
  var cv=document.getElementById("cdc"),cx=cv.getContext("2d"),W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1);
  function rs(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}rs();
  var calm=false;try{calm=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
  var cols=["#19e6b0","#ffd166","#ff6b6b","#7aa2ff","#ff9f2e","#fff"],P=[],N=calm?40:130;
  for(var i=0;i<N;i++)P.push({x:Math.random()*W,y:-20-Math.random()*H*.6,vx:(Math.random()-.5)*2.4,vy:2+Math.random()*3.2,s:5+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length],sh:Math.random()<.35});
  var t0=Date.now(),dead=false;
  function fr(){if(dead)return;cx.clearRect(0,0,W,H);var el2=Date.now()-t0;
    P.forEach(function(p){p.x+=p.vx+Math.sin((p.y+p.r)*.02)*.8;p.y+=p.vy;p.r+=p.vr;if(p.y>H+20&&el2<6000){p.y=-20;p.x=Math.random()*W}
      cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;if(p.sh){cx.beginPath();cx.arc(0,0,p.s/2,0,6.3);cx.fill()}else cx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);cx.restore()});
    cdRaf=requestAnimationFrame(fr)}
  fr();
  function close(){if(dead)return;dead=true;cancelAnimationFrame(cdRaf);el.style.transition="opacity .3s";el.style.opacity="0";setTimeout(function(){el.remove();cdOn=false;if(cdQ.length)showClosed()},300)}
  el.querySelector("button").onclick=close;el.addEventListener("click",function(e){if(e.target===el)close()});
  setTimeout(close,12000);
}
function refresh(){
  try{checkClosed()}catch(e){}
  var d=st.date,rev=0,d4s=0;
  db.debts.forEach(function(x){if(r4(x)&&x.date===d)d4s+=x.a4});
  P.forEach(function(p,i){
    var c=calc(p,d),r=document.querySelector("#t2 [data-p=\""+i+"\"]");if(!r)return;
    var s=r.querySelector(".sd");if(s){s.textContent=c.has?q(c.sold):"—";s.classList.toggle("neg",c.has&&c.sold<0)}
    var mq=r.querySelector("[data-f=msold]");if(mq){mq.placeholder=db.manual.indexOf(p)>-1?"0":(c.autoHas?q(c.auto):"0");mq.dataset.auto=db.manual.indexOf(p)>-1?"":(c.autoHas?String(c.auto):"");mq.classList.toggle("neg",c.has&&c.sold<0)}
    r.querySelector(".sm").textContent=sh(c.rev);rev+=c.rev;
  });
  P.forEach(function(p,i){var c=calc(p,d),r=document.querySelector("#t5 [data-p=\""+i+"\"]");if(!r)return;var s=r.querySelector(".sd");s.textContent=c.has?q(c.sold):"—";s.classList.toggle("neg",c.has&&c.sold<0);r.querySelector(".sm").textContent=sh(c.p5)});
  var t=dayTot(d),mo=period(d.slice(0,7)),yr=period(d.slice(0,4));
  $("k5").textContent=q(t.kg)+" kg";$("s5").textContent=sh(t.p5);$("fP5").textContent=money(t.p5);$("tRev").textContent=money(rev);$("tExp").textContent=money(t.exp);$("tDebt").textContent=money(d4s);
  $("fRev").textContent=sh(t.rev);$("fExp").textContent=sh(t.exp);
  var sfx=d===iso(new Date())?" · BUGUN":" · "+d.slice(5);$("fDebt").textContent=sh(t.debt);$("fOut").textContent=$("fOut2").textContent=sh(t.out);$("fF").textContent=sh(Math.abs(t.profit));$("fFl").textContent="FOYDA"+sfx;$("fRes").classList.remove("neg");var hi=Math.max(t.rev,t.out),lo=Math.min(t.rev,t.out);$("fNote").textContent=t.rev===t.out?"Tushum va chiqim teng: foyda ham zarar ham yo‘q":(t.rev>t.out?"Tushum ko‘p: "+sh(t.rev)+" − "+sh(t.out)+" = "+sh(hi-lo)+" FOYDA":"Chiqim ko‘p: "+sh(t.out)+" − "+sh(t.rev)+" = "+sh(hi-lo)+" FOYDA");
  /* 6-qator aqlli: katta son doim oldin turadi — Tushum>Chiqim: Tushum − Chiqim = FOYDA; Chiqim>Tushum: Chiqim − Tushum = ZARAR */
  var eb=document.querySelector(".eq.eb");
  if(eb){var sc=eb.querySelectorAll(".sc"),flip=t.out>t.rev;
    sc[0].querySelector("small").textContent=flip?"Chiqim (3+4)":"Tushum (2)";$("fRev").textContent=sh(flip?t.out:t.rev);
    sc[1].querySelector("small").textContent=flip?"Tushum (2)":"Chiqim";$("fOut2").textContent=sh(flip?t.rev:t.out);
    eb.setAttribute("data-st",t.rev===t.out?"teng":(flip?"zarar":"foyda"))}
  var wd=new Date(d+"T00:00:00"),ws=addDays(d,-((wd.getDay()+6)%7)),wl=[];for(var wi=0;wi<7;wi++)wl.push(addDays(ws,wi));
  var wk=periodL(wl);function rw(l,v){return"<span>"+l+"</span><b class=fy>"+sh(v.f)+"</b><b class=zr>"+sh(v.z)+"</b><b class=rx>"+sh(v.exp+v.debt)+"</b>"}
  $("fExt").innerHTML="<span></span><em>Foyda</em><em>Zarar</em><em>Rasxod</em>"+rw("Hafta",wk)+rw("Oy",mo)+rw("Yil",yr);
  var ne=((db.days[d]&&db.days[d].exp)||[]).length,nd=db.debts.filter(function(x){return r4(x)&&x.date===d}).length;
  $("lExp").textContent="Ro‘yxat ("+ne+")";$("lDebt").textContent="Ro‘yxat ("+nd+")";$("hDebt").textContent=money(d4s);
  renderD7();
  if(st.sheet)sheet();
}
var SVSHARE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="M8 7l4-4 4 4"/><path d="M6 11H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1"/></svg>',SVPLUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',SVCHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>',SVDOTS='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',SVDL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>';
function sheet(){
  var d=st.date,h;
  if(st.sheet==="exp"){
    $("shT").textContent="Xarajatlar · "+d;
    var ex=(db.days[d]&&db.days[d].exp)||[];
    h=ex.length?ex.map(function(x){return"<div class=li><div>"+esc(x.name)+"</div><div class=b><b>"+money(x.amt)+"</b><button class=del data-act=delExp data-id="+x.id+">×</button></div></div>"}).join(""):"<div class=empty>Xarajat yo‘q</div>";
  }else if(st.sheet==="inst"){
    $("shT").textContent="Ilovani o‘rnatish";
    var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
    var ua=navigator.userAgent,notSaf=ios&&/CriOS|FxiOS|EdgiOS|OPiOS|Instagram|FBAN|FBAV|Telegram|Line\//i.test(ua);
    function sp(n,t,s2,ic){return"<div class=stp><i>"+n+"</i><div><b>"+t+"</b><span>"+s2+"</span></div>"+ic+"</div>"}
    h="<div class=ist2><div class=ihd><div class=ilg>G</div><div><b>Ilovani telefonga o‘rnating</b><span>Bir daqiqa. Keyin bosh ekranda icon bo‘lib turadi</span></div></div>"+
      (ios?sp(1,"Ulashish tugmasini bosing","Safari pastidagi kvadrat va yuqoriga strelka",'__SHARE__')+sp(2,"“Bosh ekranga qo‘shish” ni tanlang","Ro‘yxatni pastga suring","__PLUS__")+sp(3,"“Qo‘shish” ni bosing","Ilova bosh ekranda paydo bo‘ladi","__CHECK__")
       :sp(1,"Brauzer menyusini oching","Yuqori o‘ng burchakdagi uch nuqta","__DOTS__")+sp(2,"“Ilovani o‘rnatish” ni tanlang","Yoki “Bosh ekranga qo‘shish”","__DL__")+sp(3,"“O‘rnatish” ni bosing","Ilova bosh ekranda paydo bo‘ladi","__CHECK__"))+
      (notSaf?"<div class=warn>⚠️ Bu brauzer o‘rnatishga ruxsat bermasligi mumkin. Havolani nusxalab, <b>Safari</b>da oching.</div><button class=icp data-act=instCopy>🔗 Havolani nusxalash</button>":"")+
      "<p class=fin>Tayyor bo‘lgach, shu oynani yopishingiz mumkin.</p></div>";
    h=h.replace("__SHARE__",SVSHARE).replace("__PLUS__",SVPLUS).replace("__CHECK__",SVCHECK).replace("__DOTS__",SVDOTS).replace("__DL__",SVDL);
  }else if(st.sheet==="person"){
    var k=st.pk,u=unpaidOf(k),p=personObj(k);
    $("shT").textContent=u.length?u[0].name:(function(){var z=db.debts.filter(function(y){return keyOf(y)===k})[0];return z?z.name:"Qarzdor"})();
    if(!p){h="<div class=empty>Qarz to‘liq yopildi</div>"}
    else{
      var ev=[];
      u.forEach(function(x){ev.push({d:x.date,t:x.ts||0,l:"Qarz berildi",a:x.g});x.log.forEach(function(l){ev.push({d:l.d,t:l.t||0,l:l.k==="p"?"Qarz olindi":"Tahrir",a:l.a})})});
      ev.sort(function(m,n){return m.d<n.d?-1:m.d>n.d?1:m.t-n.t});
      var ph=phoneN(p.phone),mt=encodeURIComponent(msgFor(p));
      h="<div class=ptot><small>Jami qarz</small><b>"+money(p.amt)+"</b></div>"+(p.phone?"<div class=pph>"+esc(p.phone)+"</div>":"")+
      (st.pm?"<div class=pf><label>"+(st.pm==="give"?"Qarz berilayotgan summa":"Olinayotgan qarz summasi")+"</label><input class=ei id=pam inputmode=decimal placeholder=Summa autocomplete=off><div class=er id=perr></div><div class=pbt><button class=pbk data-act=pm>Orqaga</button><button class=pbm data-act=psave>Saqlash</button></div></div>"
      :"<div class=pbt><button class='pbm give' data-act=pm data-m=give>Qarz berish</button><button class='pbm take' data-act=pm data-m=take>Qarz olish</button></div>")+
      (ph&&!st.pm?"<div class=la style='margin-bottom:6px'><a class='lb sms' href=\"sms:+"+ph+"?&body="+mt+"\" target=_blank rel=noopener>SMS</a><a class='lb tg' data-act=tg data-k=\""+esc(k)+"\" href=\"https://t.me/+"+ph+"\" target=_blank rel=noopener>Telegram</a><button class=lb data-act=cp data-k=\""+esc(k)+"\">Matnni nusxalash</button></div>":"")+
      "<div class=phs>"+ev.map(function(x){return"<div class='hr "+(x.a<0?"mn":"pp")+"'><span>"+wdt(x.d,x.t)+" · "+x.l+"</span><b>"+(x.a<0?"−":"+")+sh(Math.abs(x.a))+"</b></div>"}).join("")+"</div>";
    }
  }else{
    $("shT").textContent=st.allD?"Barcha qarzdorlar":"Qarzlar · "+d;
    var ds=db.debts.filter(function(x){return r4(x)&&(st.allD||x.date===d)});
    h="<div class=la style='margin:0 0 6px'><button class=abtn data-act=allD>"+(st.allD?"Faqat shu kun":"Barcha qarzdorlar")+"</button></div>"+(ds.length?ds.map(function(x){
      var ph=phoneN(x.phone),m=encodeURIComponent(msgFor(x));
      return"<div class=li style='flex-wrap:wrap'><div style='flex:1;min-width:90px'><input class=ei data-ed=name data-id="+x.id+" value=\""+esc(x.name)+"\" placeholder=Ism><input class=ei data-ed=phone data-id="+x.id+" value=\""+esc(x.phone||"")+"\" placeholder=Telefon inputmode=tel><small class=pdt>"+fdw(x.date)+"</small></div><div class=b>"+
      "<input class='ei am' inputmode=decimal data-ed=amt data-id="+x.id+" value=\""+vv(x.a4)+"\">"+"<button class=del data-act=delDebt data-id="+x.id+">×</button></div>"+
      (ph&&!x.paid?"<div class=la style='width:100%'><a class='lb sms' href=\"sms:+"+ph+"?&body="+m+"\" target=_blank rel=noopener>SMS</a><a class='lb tg' data-act=tg data-id="+x.id+" href=\"https://t.me/+"+ph+"\" target=_blank rel=noopener>Telegram</a><button class=lb data-act=cp data-id="+x.id+">Matnni nusxalash</button></div>":"")+"</div>"}).join(""):"<div class=empty>Qarz yo‘q</div>");
  }
  $("shB").innerHTML=h;$("ov").hidden=false;
}
document.addEventListener("focusout",function(e){var el=e.target;if(el&&el.dataset&&el.dataset.f==="open"&&el.value.trim()===""){var r=el.closest(".tr");if(!r)return;var p=P[+r.dataset.p];if(p)el.value=vv(calc(p,st.date).open)}});
function onField(e){
  var el=e.target,f=el.dataset.f;if(!f)return;
  var p=P[+el.closest(".tr").dataset.p],its=wD(st.date).items,it=its[p]=its[p]||{};
  if(el.value.trim()==="")delete it[f];else it[f]=hasX(el.value)?sumExpr(el.value):(f==="sell"||f==="pf"?numM:num)(el.value);
  if(!Object.keys(it).length)delete its[p];
  if(!Object.keys(its).length&&!wD(st.date).exp.length)delete db.days[st.date];
  save();refresh();
}
function plusFix(e){var el=e.target;if(el.dataset&&el.dataset.f&&hasX(el.value)){var v=sumExpr(el.value);el.value=v?String(v):""}}
$("t1").addEventListener("change",plusFix);$("t2").addEventListener("change",plusFix);$("t5").addEventListener("change",plusFix);
$("t1").addEventListener("input",onField);$("t2").addEventListener("input",onField);$("t5").addEventListener("input",onField);
$("dt").addEventListener("change",function(e){if(e.target.value){st.date=e.target.value;build()}});
$("ov").addEventListener("click",function(e){if(e.target.id==="ov"){st.sheet=null;$("ov").hidden=true}});
document.addEventListener("click",function(e){
  var t=e.target.closest?e.target.closest("[data-act]"):null;if(!t)return;var a=t.dataset.act;
  if(a==="nav"){st.date=addDays(st.date,+t.dataset.n);build();return}
  if(a==="close"){st.sheet=null;$("ov").hidden=true;return}
  if(a==="clr"){
    if(!t.classList.contains("sure")){t.classList.add("sure");t.textContent="Aniq tozalansinmi?";clearTimeout(window._ct);window._ct=setTimeout(function(){t.classList.remove("sure");t.textContent="Tozalash"},3500);return}
    clearTimeout(window._ct);t.classList.remove("sure");t.textContent="Tozalash";
    delete db.days[st.date];db.debts.forEach(function(x){if(x.date===st.date){x.l7=true;x.a4=0;x.pb=0}});
    ["en","ea","qn","qp","qa"].forEach(function(i){$(i).value=""});st.sheet=null;$("ov").hidden=true;save();build();return;
  }
  if(a==="allD"){st.allD=!st.allD;sheet();return}
  if(a==="tg"||a==="cp"){var xd=t.dataset.k?personObj(t.dataset.k):db.debts.filter(function(z){return z.id===t.dataset.id})[0];if(xd)copyTxt(msgFor(xd));if(a==="cp"){var o0=t.textContent;t.textContent="Nusxalandi";setTimeout(function(){t.textContent=o0},1500)}return}
  if(a==="padd"){var pi=+t.dataset.i,bs=P[pi].replace(/\s+\d+$/,""),pn2=2;while(P.indexOf(bs+" "+pn2)>-1)pn2++;P.splice(pi+1,0,bs+" "+pn2);save();build();return}
  if(a==="pdel"){if(!t.classList.contains("sure")){t.classList.add("sure");t.textContent="?";clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove("sure");t.textContent="−"},3000);return}var dn=P[+t.dataset.i];P.splice(+t.dataset.i,1);db.manual=db.manual.filter(function(z){return z!==dn});Object.keys(db.days).forEach(function(k){delete db.days[k].items[dn]});save();build();return}
  if(a==="st"){setTab(+t.dataset.i);var rw=document.querySelector(".row.on");if(rw)rw.scrollTop=0;return}
  if(a==="pg"){openPg(t.dataset.k);return}
  if(a==="pgx"){st.pg=null;$("pg").hidden=true;return}
  if(a==="man"){var pn=P[+t.dataset.i],mj=db.manual.indexOf(pn);if(mj>-1)db.manual.splice(mj,1);else db.manual.push(pn);afterAdmin();return}
  if(a==="aadd"){var nm=$("np").value.trim();if(nm&&P.indexOf(nm)<0){P.push(nm);afterAdmin()}return}
  if(a==="adel"){two(t,function(){var nm=P[+t.dataset.i];P.splice(+t.dataset.i,1);db.manual=db.manual.filter(function(z){return z!==nm});Object.keys(db.days).forEach(function(k){delete db.days[k].items[nm]});afterAdmin()});return}
  if(a==="theme"){db.theme=t.dataset.v;applyTheme();save();openPg("admin");return}
  if(a==="yadd"){var yv=$("ynp").value.trim();if(!yv){$("ynp").focus();return}var YL=ypGet();if(YL.some(function(z){return z.toLowerCase()===yv.toLowerCase()})){$("ynp").value="";$("ynp").placeholder="Bu mahsulot bor";return}YL.push(yv.charAt(0).toUpperCase()+yv.slice(1));ypSet(YL);openPg("admin");return}
  if(a==="ydel"){two(t,function(){var YL=ypGet();YL.splice(+t.dataset.i,1);ypSet(YL);openPg("admin")});return}
  if(a==="yreset"){two(t,function(){ypSet(null);openPg("admin")});return}
  if(a==="wipe"){two(t,function(){db.days={};db.debts=[];save();build();openPg("admin")});return}
  if(a==="gal"){saveDay();return}
  if(a==="install"){if(dip){dip.prompt();dip.userChoice.then(function(){dip=null})}else{st.sheet="inst";sheet()}return}
  if(a==="instX"){db.instX=1;save();$("inst").hidden=true;return}
  if(a==="instCopy"){try{navigator.clipboard.writeText(location.href).then(function(){t.textContent="✓ Nusxalandi. Safari‘da qo‘ying"},function(){t.textContent="Nusxalab bo‘lmadi"})}catch(x){t.textContent="Nusxalab bo‘lmadi"}return}
  if(a==="themeT"){db.theme=effTheme()==="dark"?"light":"dark";applyTheme();save();return}
  if(a==="person"){st.sheet="person";st.pk=t.dataset.k;st.pm=null;sheet();return}
  if(a==="pm"){st.pm=t.dataset.m||null;sheet();var pi=$("pam");if(pi)pi.focus();return}
  if(a==="psave"){var pv=numM($("pam").value),pt=totOf(st.pk);
    if(!pv){$("pam").focus();return}
    if(st.pm==="take"&&pv>pt){$("perr").textContent="Qarz "+money(pt)+" dan oshmasin";return}
    if(st.pm==="give")lendPerson(st.pk,pv);else payPerson(st.pk,pv);
    st.pm=null;save();refresh();return}
  if(a==="listExp"){st.sheet="exp";sheet();return}
  if(a==="listDebt"){st.sheet="debt";sheet();return}
  if(a==="addExp"){var am=sumExpr($("ea").value);if(!am){$("ea").focus();return}var nm=$("en").value.trim()||"Xarajat",ED=wD(st.date),ex0=ED.exp.filter(function(z){return z.name.toLowerCase()===nm.toLowerCase()})[0];if(ex0)ex0.amt=r2(ex0.amt+am);else ED.exp.push({id:"e"+Date.now(),name:nm,amt:am});$("en").value="";$("ea").value="";$("en").focus()}
  else if(a==="delExp"){var D=wD(st.date);D.exp=D.exp.filter(function(x){return x.id!==t.dataset.id})}
  else if(a==="addDebt"){var n=$("qn").value.trim(),m=numM($("qa").value);if(!n||!m){(n?$("qa"):$("qn")).focus();return}db.debts.push({id:"q"+Date.now(),name:n,phone:$("qp").value.trim(),amt:m,a4:m,g:m,pb:m,log:[],ts:Date.now(),date:st.date,paid:false});$("qn").value="";$("qp").value="";$("qa").value="";$("qn").focus()}
  else if(a==="payDebt"){db.debts.forEach(function(x){if(x.id!==t.dataset.id)return;if(!x.paid){x.log.push({t:Date.now(),d:st.date,k:"p",a:-x.amt});recalc(x)}else{for(var i=x.log.length-1;i>=0;i--){if(x.log[i].k==="p"){x.log.splice(i,1);break}}recalc(x)}})}
  else if(a==="pay"||a==="lend"){var pc=t.closest(".pc"),xx=db.debts.filter(function(z){return z.id===pc.dataset.id})[0],iv=numM(pc.querySelector("[data-amt]").value);if(!xx)return;if(a==="pay"){var u=Math.min(iv||xx.amt,xx.amt);xx.log.push({t:Date.now(),d:st.date,k:"p",a:-u});recalc(xx)}else{if(!iv){pc.querySelector("[data-amt]").focus();return}db.debts.push({id:"q"+Date.now(),name:xx.name,phone:xx.phone,amt:iv,a4:0,l7:true,g:iv,pb:iv,log:[],ts:Date.now(),date:st.date,paid:false})}}
  else if(a==="swNo"){swk="";renderD7();return}
  else if(a==="delDebt"){two(t,function(){db.debts=db.debts.filter(function(x){return x.id!==t.dataset.id});save();refresh()});return}
  save();refresh();
});

function drawReport(ctx,W,H){
  var d=st.date,t=dayTot(d),y=0,F="Onest,system-ui,sans-serif";
  function T(s,x,yy,sz,w,c,al){ctx.font=w+" "+sz+"px "+F;ctx.fillStyle=c;ctx.textAlign=al||"left";ctx.fillText(s,x,yy)}
  function B(yy,h,c){ctx.fillStyle=c;ctx.fillRect(40,yy,W-80,h)}
  function sec(n,title,col){y+=34;ctx.fillStyle=col;ctx.beginPath();ctx.arc(62,y+2,18,0,7);ctx.fill();T(n,62,y+10,22,"700","#fff","center");T(title,96,y+11,30,"700","#16213a");y+=50}
  function line(a,b,bold,col){T(a,40,y,27,bold?"700":"500","#16213a");T(b,W-40,y,27,"700",col||"#16213a","right");y+=46}
  if(H){ctx.fillStyle="#ffffff";ctx.fillRect(0,0,W,H)}
  y=76;T("Go‘sht hisobi",40,y,48,"700","#16213a");T(d,W-40,y,32,"500","#6a7690","right");y+=26;B(y,3,"#dfe5ef");
  sec("1",ttl("r1")+" va "+ttl("r2"),"#10a37f");
  var ex=[390,480,565,660,770,890,1040],hd=["Kecha","Kelgan","Uyga","Qolgan","Sotildi","Narx","Summa"];
  T("Mahsulot",40,y,21,"500","#6a7690");hd.forEach(function(h,i){T(h,ex[i],y,21,"500","#6a7690","right")});y+=14;B(y,2,"#dfe5ef");y+=40;
  var rows=P.map(function(p){return{p:p,c:calc(p,d)}}).filter(function(r){var i=r.c.it;return r.c.open||i.in||i.home||i.left!=null||r.c.sell||r.c.has});
  if(!rows.length)rows=P.map(function(p){return{p:p,c:calc(p,d)}});
  rows.forEach(function(r,k){var c=r.c,i=c.it;if(k%2===0)B(y-31,44,"#f3f6fb");T(r.p,48,y,26,"700","#16213a");
    [vv(c.open)||"0",vv(i.in)||"0",vv(i.home)||"0",i.left!=null?vv(i.left)||"0":"—",c.has?q(c.sold):"—",sh(c.sell),sh(c.rev)].forEach(function(v,j){T(v,ex[j]-(j===6?8:0),y,26,j>=5?"700":"500",j===4&&c.has&&c.sold<0?"#dc4b43":"#16213a","right")});y+=44});
  y+=6;B(y-31,48,"#e3f6ef");T("Jami tushum (2)",48,y+3,28,"700","#0b7a5e");T(sh(t.rev)+" so‘m",W-48,y+3,28,"700","#0b7a5e","right");y+=60;
  sec("3",ttl("r3"),"#f59e0b");
  var xs=(db.days[d]&&db.days[d].exp)||[];
  if(!xs.length){line("Xarajat yo‘q","0")}else xs.forEach(function(x){line(x.name,sh(x.amt)+" so‘m")});
  line("Jami xarajat",sh(t.exp)+" so‘m",true,"#b45309");
  sec("4",ttl("r4"),"#8b5cf6");
  var ds=db.debts.filter(function(x){return x.date===d});
  if(!ds.length){line("Qarz yo‘q","0")}else ds.forEach(function(x){line(x.name+(x.paid?" (to‘landi)":""),sh(x.pb)+" so‘m")});
  line("Jami qarz (chiqimga qo‘shiladi)",sh(t.debt)+" so‘m",true,"#6d28d9");
  sec("5",ttl("r5"),"#06b6d4");
  var r5=P.map(function(p){return{p:p,c:calc(p,d)}}).filter(function(r){return r.c.has&&r.c.pf});
  if(!r5.length)line("Ma’lumot yo‘q","0");else r5.forEach(function(r){line(r.p+"  "+q(r.c.sold)+" kg × "+sh(r.c.pf),sh(r.c.p5)+" so‘m")});
  line("Jami "+q(t.kg)+" kg · Jami foyda",sh(t.p5)+" so‘m",true,"#0e7490");
  sec("6",ttl("r6"),"#ec4899");
  line("Xarajat (3) + Qarz (4) = Jami chiqim",sh(t.out)+" so‘m");
  line("Tushum (2)",sh(t.rev)+" so‘m");
  y+=4;B(y-34,96,"#16213a");T(t.profit<0?"FOYDA (Chiqim − Tushum)":"FOYDA (Tushum − Chiqim)",64,y+12,27,"500","#c9d3ea");T(sh(Math.abs(t.profit))+" so‘m",W-64,y+16,44,"700","#5eead4","right");y+=100;
  return y+24;
}
async function savePng(blob,name){
  try{if(window.claude&&window.claude.use){var dl=await window.claude.use("downloads");if(dl){await dl.save({filename:name,data:blob});return true}}}catch(e){if(e&&e.code==="declined")return false}
  var f=new File([blob],name,{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:name});return true}catch(e){if(e&&e.name==="AbortError")return false}}
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();return true;
}
async function saveDay(){
  var b=$("gal"),msg="Saqlandi";b.disabled=true;
  try{
    if(document.fonts&&document.fonts.ready)await document.fonts.ready;
    var W=1080,c=document.createElement("canvas");c.width=W;c.height=100;
    var H=drawReport(c.getContext("2d"),W,0);c.height=H;drawReport(c.getContext("2d"),W,H);
    var blob=await new Promise(function(r){c.toBlob(r,"image/png")});
    if(!(await savePng(blob,"hisob-"+st.date+".png")))msg="Bekor qilindi";
  }catch(e){msg="Saqlanmadi"}
  b.textContent=msg;setTimeout(function(){b.textContent="Galereyaga saqlash";b.disabled=false},2200);
}

var DEFMSG="Assalomu alaykum, {ism}! Sizning {summa} so‘m qarzingiz bor. Iltimos, to‘lovni amalga oshiring. Rahmat!";
function msgFor(x){return(db.msg||DEFMSG).replace(/\{ism\}/g,x.name).replace(/\{summa\}/g,sh(x.amt))}
function phoneN(p){var d=String(p||"").replace(/\D/g,"");if(d.length===9)d="998"+d;return d}
function legacy(s){var a=document.createElement("textarea");a.value=s;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove()}
function copyTxt(s){try{if(navigator.clipboard){navigator.clipboard.writeText(s).catch(function(){legacy(s)});return}}catch(e){}legacy(s)}
function makeBg(){
  var E=["🧮","🧾","💰","💵","📊","📈","🪙","💳","📒","🔢","➕","➖","✖️","➗","🥩","🍗","🧮","💰"],box=$("bgfx");if(!box)return;
  function r(a,b){return a+Math.random()*(b-a)}
  E.forEach(function(e){
    var s=document.createElement("span");s.textContent=e;
    s.style.left=r(0,92)+"%";s.style.top=r(0,90)+"%";s.style.fontSize=r(26,58)+"px";
    s.style.setProperty("--dx",r(-45,45)+"vw");s.style.setProperty("--dy",r(-45,45)+"vh");
    s.style.setProperty("--r0",r(-25,25)+"deg");s.style.setProperty("--r1",r(-40,40)+"deg");
    s.style.setProperty("--d",r(22,48)+"s");s.style.animationDelay="-"+r(0,30)+"s";
    box.appendChild(s);
  });
}
function dLabel(dt){var t=iso(new Date());return dt===t?"Bugun":dt===addDays(t,-1)?"Kecha":dt===addDays(t,1)?"Ertaga":dt}
var WDN=["Yakshanba","Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba"];
function hm(t){var d=new Date(t);return(d.getHours()<10?"0":"")+d.getHours()+":"+(d.getMinutes()<10?"0":"")+d.getMinutes()}
function wdt(d,t){return WDN[new Date(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8)).getDay()]+", "+dmy(d)+(t?" · "+hm(t):"")}
function dots(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".")+" so‘m"}
function fdw(d){return d?fdt(d)+" · "+WDN[new Date(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8)).getDay()]:""}
function fdt(d){return d?d.slice(8)+"."+d.slice(5,7)+"."+d.slice(0,4):""}
function dmy(d){return +d.slice(8)+" "+MN[+d.slice(5,7)-1]+" "+d.slice(0,4)}
var swk="";
function renderD7(){
  var el=$("d7");if(!el)return;
  $("tD7").textContent="Jami: "+dots(debtTotal());
  var G={};
  db.debts.forEach(function(x){if(x.hide7)return;var d=x.date||"",k=keyOf(x),g=G[d]=G[d]||{};
    var p=g[k]=g[k]||{k:k,d:d,name:x.name,amt:0,op:0,t:x.ts||0};
    if(!x.paid){p.amt+=x.amt;p.op++}if((x.ts||0)<p.t)p.t=x.ts||0});
  var D=Object.keys(G).sort().reverse();
  if(!D.length){el.innerHTML="<div class=empty>Qarzdor yo‘q</div>";return}
  el.innerHTML=D.map(function(d){
    var L=Object.keys(G[d]).map(function(k){return G[d][k]}).sort(function(p,q){return String(p.name).localeCompare(String(q.name),"uz",{sensitivity:"base"})||p.t-q.t});
    var tot=L.reduce(function(s,p){return s+p.amt},0);
    return"<div class=dgh><span>"+fdw(d)+"</span><small>"+L.length+" ta · "+dots(tot)+"</small></div>"+L.map(function(p){
      var dn=!p.op,at=" data-k=\""+esc(p.k)+"\" data-d=\""+esc(p.d)+"\"";
      if(swk===p.k+"|"+p.d)return"<div class='prs ask'"+at+"><span class=prn>"+esc(p.name)+" o‘chirilsinmi?<small class=pdt>Yana chapga suring</small></span><button class=prx data-act=swNo>Bekor</button></div>";
      return"<button class='prs"+(dn?" done":"")+"' data-act=person"+at+"><span class=prn>"+esc(p.name)+"</span><b>"+(dn?"0 so‘m":dots(p.amt))+"</b></button>"}).join("")}).join("");
}
(function(){
  var el=$("d7"),sx=0,sy=0,tg=null,dx=0,mv=0,id=null,block=0;
  el.addEventListener("pointerdown",function(e){tg=e.target.closest?e.target.closest(".prs"):null;if(!tg||!tg.dataset.k){tg=null;return}sx=e.clientX;sy=e.clientY;dx=0;mv=0;id=e.pointerId});
  el.addEventListener("pointermove",function(e){if(!tg||e.pointerId!==id)return;var x=e.clientX-sx,y=e.clientY-sy;
    if(!mv){if(Math.abs(x)>10&&Math.abs(x)>Math.abs(y)*1.5)mv=1;else if(Math.abs(y)>10){tg=null;return}}
    if(mv){dx=Math.max(-140,Math.min(140,x));tg.style.transition="none";tg.style.transform="translateX("+dx+"px)";tg.dataset.sw=dx>20?"r":dx<-20?"l":""}});
  function end(){if(!tg)return;var t=tg,k=t.dataset.k,d=t.dataset.d;tg=null;t.style.transition="transform .2s";t.style.transform="";delete t.dataset.sw;
    if(mv&&dx<-70){block=1;setTimeout(function(){block=0},400);swipe(k,d)}
    else if(mv&&dx>70){block=1;setTimeout(function(){block=0},400);sms(k,d)}mv=0}
  el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
  el.addEventListener("click",function(e){if(block){e.stopPropagation();e.preventDefault()}},true);
  var tm=null;function tt(m){var b=document.getElementById("swToast");if(!b){b=document.createElement("div");b.id="swToast";b.style.cssText="position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:100002;background:#1f2937;color:#fff;padding:12px 18px;border-radius:14px;font:600 14px system-ui;max-width:86%;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.4)";document.body.appendChild(b)}b.textContent=m;b.style.display="block";clearTimeout(tm);tm=setTimeout(function(){b.style.display="none"},3200)}
  function dd(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".")}
  function sms(k,d){
    if(swk===k+"|"+d){swk="";renderD7();return}
    var u=unpaidOf(k);if(!u.length){tt("Bu qarzdorning qarzi yo‘q");return}
    var p=personObj(k),ph=phoneN(p.phone);
    if(!ph){tt("Telefon raqam yozilmagan. Qarzdor oynasida raqam kiriting");return}
    var td=iso(new Date()),today=u.filter(function(x){return x.date===td}).reduce(function(s,x){return s+(x.g||x.amt)},0);
    var m="Assalomu alaykum, "+p.name+"! Eslatma: "+(today?"bugun olgan qarzingiz "+dd(today)+" so'm, ":"")+"umumiy qarzingiz "+dd(p.amt)+" so'm. Iltimos, to'lovni unutmang. Rahmat!";
    var url="sms:+"+ph+"?&body="+encodeURIComponent(m);
    if(window.__sms)window.__sms(url);else location.href=url;
  }
  function swipe(k,d){var sk=k+"|"+d;if(swk===sk){db.debts=db.debts.filter(function(x){return!(keyOf(x)===k&&(x.date||"")===d)});swk="";save();refresh()}else{swk=sk;renderD7()}}
})();

/* ===== Umumiy qarzlar: 7-qator sarlavhasi ikki marta bosilganda katta oyna ===== */
(function(){
  var ov=document.createElement("div");ov.id="uq";document.body.appendChild(ov);
  var op="",cf="",lt="";
  var st=document.createElement("style");
  st.textContent="#uq{position:fixed;inset:0;z-index:100010;display:none;align-items:stretch;justify-content:center;background:rgba(2,6,16,.84);backdrop-filter:blur(6px)}#uq.on{display:flex}"+
  "#uq .w{width:100%;max-width:640px;display:flex;flex-direction:column;margin-top:max(env(safe-area-inset-top,0px),18px);border-radius:24px 24px 0 0;background:linear-gradient(180deg,#0c1530 0%,#08171c 65%,#06101a 100%);color:#eaf6ff;border-top:2px solid #ff9f2e;box-shadow:0 -8px 44px rgba(255,140,40,.32);animation:uqUp .3s ease}@keyframes uqUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}"+
  "#uq .h{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 6px}#uq h2{margin:0;font-size:22px;color:#fff;text-shadow:0 0 16px rgba(255,160,50,.85)}"+
  "#uq .x{border:1px solid #1f7f6d;background:#13243d;color:#8ff5d6;border-radius:12px;width:40px;height:40px;font-size:20px}"+
  "#uq .hero{margin:8px 16px 10px;padding:16px;border-radius:20px;text-align:center;background:linear-gradient(135deg,#ff4d5e,#ff8a1f);box-shadow:0 0 30px rgba(255,140,40,.55);animation:uqG 2.6s ease-in-out infinite}@keyframes uqG{0%,100%{box-shadow:0 0 18px rgba(255,140,40,.4)}50%{box-shadow:0 0 36px rgba(255,140,40,.8)}}"+
  "#uq .hero small{display:block;opacity:.92;font-size:13px}#uq .hero b{display:block;font-size:32px;margin:2px 0;text-shadow:0 0 16px rgba(255,255,255,.6)}"+
  "#uq .l{flex:1;overflow:auto;padding:0 16px calc(env(safe-area-inset-bottom,0px) + 20px)}"+
  "#uq .c{margin-bottom:10px;border-radius:18px;overflow:hidden;background:rgba(255,255,255,.05);border:1px solid rgba(255,159,46,.38);box-shadow:0 0 16px rgba(255,159,46,.12)}"+
  "#uq .r{display:flex;align-items:center;gap:12px;padding:13px 12px;cursor:pointer;background:linear-gradient(90deg,rgba(255,159,46,.13),transparent)}"+
  "#uq .av{flex:none;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 19px system-ui;color:#fff;background:linear-gradient(135deg,#19e6b0,#0b9f7c);box-shadow:0 0 14px rgba(25,230,176,.55)}"+
  "#uq .nm{flex:1;min-width:0}#uq .nm b{display:block;font-size:18px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#uq .nm small{color:#8ea6b4;font-size:12.5px}"+
  "#uq .am{font:800 18px system-ui;color:#ffc266;text-shadow:0 0 12px rgba(255,170,60,.7);white-space:nowrap}"+
  "#uq .c.z{opacity:.55}#uq .c.z .am,#uq .c.z .nm b{text-decoration:line-through}#uq .c.z .am{color:#8ea6b4;text-shadow:none}"+
  "#uq .b{padding:4px 12px 12px;border-top:1px solid rgba(255,255,255,.08)}#uq .bi{display:flex;justify-content:space-between;gap:8px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:14.5px}#uq .bi span small{display:block;color:#8ea6b4;font-size:12px}#uq .bi b{color:#5ef0c0;white-space:nowrap}#uq .bi.p b{text-decoration:line-through;color:#8ea6b4}"+
  "#uq .go{margin-top:10px;width:100%;border:0;border-radius:12px;padding:12px;font:700 15px system-ui;color:#04221b;background:linear-gradient(135deg,#19e6b0,#0fb88a);box-shadow:0 0 16px rgba(25,230,176,.5)}"+
  "#uq .acts .gv{background:linear-gradient(135deg,#ffa63d,#ff6a1a)}#uqd{position:fixed;inset:0;z-index:100020;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.65)}#uqd.on{display:flex}#uqd .dc{width:100%;max-width:380px;border-radius:20px;padding:18px;background:linear-gradient(180deg,#0d1832,#08171c);color:#eaf6ff;border:1px solid #19e6b0;box-shadow:0 0 36px rgba(25,230,176,.35)}#uqd h3{margin:0 0 6px;font-size:19px}#uqd .hz{font-size:15px;color:#ffc266;margin-bottom:10px}#uqd input{box-sizing:border-box;width:100%;border:1px solid #20806f;border-radius:12px;padding:13px;font-size:20px;background:#0d1a30;color:#fff;margin-bottom:8px}#uqd input:focus{outline:none;border-color:#19e6b0;box-shadow:0 0 0 3px rgba(25,230,176,.35)}#uqd .pv{min-height:20px;margin-bottom:8px;font-weight:700;color:#5ef0c0}#uqd .pv.e{color:#ff6b6b}#uqd .bt{display:flex;gap:10px}#uqd .bt button{flex:1;border:0;border-radius:12px;padding:14px;font:700 16px system-ui;color:#fff}"+"#uq .lt{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}#uq .tl{border:1px solid rgba(255,159,46,.45);background:linear-gradient(160deg,rgba(255,159,46,.2),rgba(255,255,255,.04));border-radius:16px;padding:10px 2px;color:#fff;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:0 0 14px rgba(255,159,46,.22)}#uq .tl b{font:800 26px system-ui;text-shadow:0 0 12px rgba(255,170,60,.9)}#uq .tl small{color:#8ea6b4;font-size:11px}#uq .tl i{font-style:normal;color:#ffc266;font:700 11px system-ui;max-width:100%;overflow:hidden;text-overflow:ellipsis}#uq .tl.z{opacity:.5}#uq .tl:active{transform:scale(.93)}#uq .sec{margin:6px 2px 8px;color:#8ea6b4;font:700 12px system-ui;letter-spacing:.6px}#uq .em{text-align:center;color:#8ea6b4;padding:30px 0}#uq .bi{align-items:center}#uq .ac{display:flex;gap:6px;flex:none}#uq .sm{border:0;border-radius:9px;padding:7px 10px;font:700 12px system-ui}#uq .ok{background:#10a37f;color:#fff}#uq .rm{background:#3a1520;color:#ff8b95;border:1px solid #7a2a38}#uq .ok.c,#uq .rm.c{background:#e5484d;color:#fff;border-color:#e5484d}#uq .acts{display:flex;gap:8px;margin-top:10px}#uq .acts button{flex:1;border:0;border-radius:12px;padding:12px 6px;font:700 14px system-ui;color:#fff}#uq .acts .ok{background:linear-gradient(135deg,#19b98a,#0b8a6a)}#uq .acts .rm{background:#3a1520;color:#ff8b95;border:1px solid #7a2a38}#uq .acts .c{background:#e5484d;color:#fff}";
  st.textContent+="#uq .snd{display:block;width:calc(100% - 32px);margin:0 16px 12px;border:0;border-radius:14px;padding:14px;font:800 17px system-ui;color:#04221b;background:linear-gradient(135deg,#19e6b0,#0fb88a);box-shadow:0 0 20px rgba(25,230,176,.6);animation:uqG 2.4s ease-in-out infinite}#uqd .dc{max-height:92vh;overflow:auto}#uqd textarea{box-sizing:border-box;width:100%;height:240px;border:1px solid #20806f;border-radius:12px;padding:12px;font:14px/1.5 system-ui;background:#0d1a30;color:#fff;margin-bottom:10px;resize:vertical}#uqd textarea:focus{outline:none;border-color:#19e6b0;box-shadow:0 0 0 3px rgba(25,230,176,.35)}";document.head.appendChild(st);
  function agg(){var M={};
    db.debts.forEach(function(x){var k=keyOf(x),p=M[k]=M[k]||{k:k,name:x.name,phone:"",rem:0,giv:0,rows:[]};
      if(x.phone&&!p.phone)p.phone=x.phone;p.giv+=(x.g||x.amt);if(!x.paid)p.rem+=x.amt;p.rows.push(x)});
    return Object.keys(M).map(function(k){return M[k]}).sort(function(u,v){return String(u.name).localeCompare(String(v.name),"uz",{sensitivity:"base"})})}
  function render(){
    var L=agg();
    function card(p){var h="";
      var z=p.rem<=0,o=op===p.k,rows=p.rows.slice().sort(function(u,v){return(u.date||"")<(v.date||"")?-1:(u.date||"")>(v.date||"")?1:(u.ts||0)-(v.ts||0)});
      h+='<div class="c'+(z?' z':'')+'"><div class="r" data-q="tg" data-k="'+esc(p.k)+'"><div class="av">'+esc(p.name.charAt(0).toUpperCase())+'</div><div class="nm"><b>'+esc(p.name)+'</b><small>'+rows.length+' ta yozuv'+(p.phone?' · '+esc(p.phone):'')+'</small></div><div class="am">'+(z?'0 so‘m':dots(p.rem))+'</div></div>';
      if(o){h+='<div class="b"><div class="acts" style="margin:8px 0 4px">'+(z?'':'<button class="ok" data-q="tk" data-k="'+esc(p.k)+'">Qarz olish</button>')+'<button class="gv" data-q="gv" data-k="'+esc(p.k)+'">Qarz berish</button></div>'+rows.map(function(x){var g=x.g||x.amt,ko="eo|"+x.id,kd="ed|"+x.id;return'<div class="bi'+(x.paid?' p':'')+'"><span>'+fdw(x.date)+(g!==x.amt&&!x.paid?'<small>Berilgan: '+dots(g)+'</small>':'')+'</span><b>'+(x.paid?dots(g):dots(x.amt))+'</b><div class="ac">'+(x.paid?'':'<button class="sm ok'+(cf===ko?' c':'')+'" data-q="eo" data-id="'+esc(x.id)+'">'+(cf===ko?'Ha':'Olindi')+'</button>')+'<button class="sm rm'+(cf===kd?' c':'')+'" data-q="ed" data-id="'+esc(x.id)+'">'+(cf===kd?'Ha':'✕')+'</button></div></div>'}).join("")+
        '<div class="acts">'+(z?'':'<button class="ok'+(cf==="ao|"+p.k?' c':'')+'" data-q="ao" data-k="'+esc(p.k)+'">'+(cf==="ao|"+p.k?'Ha, tasdiqlayman':'Hammasi olindi')+'</button>')+'<button class="rm'+(cf==="ad|"+p.k?' c':'')+'" data-q="ad" data-k="'+esc(p.k)+'">'+(cf==="ad|"+p.k?'Ha, o‘chir':'Hammasini o‘chirish')+'</button></div>'+
        '<button class="go" data-q="go" data-k="'+esc(p.k)+'">Qarzdor oynasini ochish</button></div>'}
      h+='</div>';return h}
    var LET=function(p){var c=String(p.name||"").trim().charAt(0).toLocaleUpperCase("uz");return /\S/.test(c)?c:"#"};
    var nf=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".")};
    var G={};L.forEach(function(p){var l=LET(p);(G[l]=G[l]||[]).push(p)});
    var keys=Object.keys(G).sort(function(u,v){return u.localeCompare(v,"uz")});
    var sm=function(A){return A.reduce(function(s,p){return s+p.rem},0)},cn=function(A){return A.filter(function(p){return p.rem>0}).length};
    var h;
    if(lt&&G[lt]){var LL=G[lt];
      h='<div class="w"><div class="h"><div style="display:flex;align-items:center;gap:10px"><button class="x" data-q="back" aria-label="Orqaga">‹</button><h2>“'+esc(lt)+'” harfi</h2></div><button class="x" data-q="close" aria-label="Yopish">✕</button></div>'+
        '<div class="hero"><small>“'+esc(lt)+'” harfi bo‘yicha qarz</small><b>'+dots(sm(LL))+'</b><small>'+cn(LL)+' ta qarzdor · '+LL.length+' ta ism</small></div><div class="l">'+LL.map(card).join("")+'</div></div>';
    }else{lt="";
      h='<div class="w"><div class="h"><h2>Umumiy qarzlar</h2><button class="x" data-q="close" aria-label="Yopish">✕</button></div>'+
        '<div class="hero"><small>Umumiy qarz</small><b>'+dots(sm(L))+'</b><small>'+cn(L)+' ta qarzdor</small></div>'+(L.length?'<button class="snd" data-q="send">📤 Yuborish</button>':'')+'<div class="l">';
      if(!L.length)h+='<div class="em">Hali qarzdor yo‘q</div>';
      else h+='<div class="sec">HARFNI TANLANG</div><div class="lt">'+keys.map(function(l){var A=G[l],q=cn(A);return'<button class="tl'+(q?'':' z')+'" data-q="lt" data-l="'+esc(l)+'"><b>'+esc(l)+'</b><small>'+A.length+' ta</small><i>'+nf(sm(A))+'</i></button>'}).join("")+'</div>';
      h+='</div></div>'}
    ov.innerHTML=h;
  }
  var dg=document.createElement("div");dg.id="uqd";document.body.appendChild(dg);var dm=null;
  function fm(el){var d=el.value.replace(/\D/g,"").replace(/^0+(?=\d)/,"");el.value=d.replace(/\B(?=(\d{3})+(?!\d))/g,".")}
  function ask(k,mode){
    var tt=totOf(k),nm="";db.debts.forEach(function(x){if(keyOf(x)===k)nm=x.name});dm={k:k,mode:mode};
    dg.innerHTML='<div class="dc"><h3>'+(mode==="take"?"Qarz olish":"Qarz berish")+' — '+esc(nm)+'</h3><div class="hz">Hozirgi qarz: '+dots(tt)+'</div><input id="uqa" inputmode="numeric" placeholder="Necha pul" autocomplete="off"><div class="pv" id="uqp"></div><div class="bt"><button style="background:#2a3a52" data-d="no">Bekor</button><button style="background:'+(mode==="take"?"#10a37f":"#ff7a1a")+'" data-d="ok">'+(mode==="take"?"Olish":"Berish")+'</button></div></div>';
    dg.classList.add("on");var inp=document.getElementById("uqa");
    inp.addEventListener("input",function(){fm(inp);var v=parseInt(inp.value.replace(/\D/g,""),10)||0,pv=document.getElementById("uqp");pv.className="pv";pv.textContent=v?(mode==="take"?"Qoladi: "+dots(Math.max(0,tt-v)):"Yangi jami: "+dots(tt+v)):""});
    setTimeout(function(){inp.focus()},50)}
  function okAsk(){
    var v=parseInt(document.getElementById("uqa").value.replace(/\D/g,""),10),pv=document.getElementById("uqp");pv.className="pv e";
    if(!(v>0)){pv.textContent="Summani yozing";return}
    var k=dm.k,tt=totOf(k);
    if(dm.mode==="take"){if(v>tt){pv.textContent="Qarz "+dots(tt)+" dan oshmasin";return}payPerson(k,v)}
    else if(tt>0)lendPerson(k,v);
    else{var s=null;db.debts.forEach(function(x){if(keyOf(x)===k)s=x});if(!s)return;db.debts.push({id:"q"+Date.now(),name:s.name,phone:s.phone,amt:v,a4:0,l7:true,g:v,pb:v,log:[],ts:Date.now(),date:st.date,paid:false})}
    dg.classList.remove("on");dm=null;save();refresh();render()}
  dg.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("[data-d]"):null;if(!t){if(e.target===dg){dg.classList.remove("on");dm=null}return}var d=t.dataset.d;if(d==="no"){dg.classList.remove("on");dm=null}else if(d==="cp")sendCopy();else if(d==="tg")sendTg();else if(d==="sh")sendShare();else okAsk()});
  dg.addEventListener("keydown",function(e){if(e.key==="Enter"&&dm)okAsk()});
  function nd(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".")}
  function msgText(){
    var M={};db.debts.forEach(function(x){if(x.paid||!(x.amt>0))return;var k=keyOf(x),p=M[k]=M[k]||{name:x.name,rows:[],rem:0};p.rem+=x.amt;p.rows.push(x)});
    var L=Object.keys(M).map(function(k){return M[k]}).sort(function(u,v){return String(u.name).localeCompare(String(v.name),"uz",{sensitivity:"base"})});
    if(!L.length)return"";
    var tot=0,out=["Qarzdorlar ro'yxati — "+dmy(iso(new Date())),""];
    L.forEach(function(p,i){tot+=p.rem;
      p.rows.sort(function(u,v){return(u.date||"")<(v.date||"")?-1:(u.date||"")>(v.date||"")?1:(u.ts||0)-(v.ts||0)});
      var tail=p.rows.length===1?" — "+dmy(p.rows[0].date):" ("+p.rows.map(function(r){return dmy(r.date)+": "+nd(r.amt)}).join("; ")+")";
      out.push((i+1)+". "+p.name+" — "+nd(p.rem)+" so'm"+tail)});
    out.push("","Jami: "+nd(tot)+" so'm ("+L.length+" ta qarzdor)");
    return out.join("\n")}
  function chunks(t){var P=[],cur="";t.split("\n").forEach(function(l){if((cur+"\n"+l).length>3500&&cur){P.push(cur);cur=l}else cur=cur?cur+"\n"+l:l});if(cur)P.push(cur);return P}
  var tp=0;
  function sendDlg(){
    var t=msgText();if(!t)return;dm=null;tp=0;
    dg.innerHTML='<div class="dc" style="max-width:430px"><h3>Yuborish</h3><div class="hz" style="color:#8ea6b4;font-size:13px">Matnni kerak bo‘lsa o‘zgartiring, so‘ng yuboring</div><textarea id="uqt" spellcheck="false"></textarea><div class="bt" style="flex-wrap:wrap"><button style="background:#2a3a52;flex:1 1 30%" data-d="no">Yopish</button><button style="background:#3b5f8a;flex:1 1 30%" data-d="cp">📋 Nusxa</button>'+(navigator.share?'<button style="background:#7a4fc1;flex:1 1 30%" data-d="sh">↗ Ulashish</button>':'')+'<button id="uqtg" style="background:#229ed9;flex:1 1 100%" data-d="tg">✈️ Telegram orqali yuborish</button></div><div class="pv" id="uqp"></div></div>';
    document.getElementById("uqt").value=t;dg.classList.add("on")}
  function tval(){var el=document.getElementById("uqt");return el?el.value:""}
  function toastq(m){var p=document.getElementById("uqp");if(p){p.className="pv";p.textContent=m}}
  function sendCopy(){var t=tval();try{navigator.clipboard.writeText(t).then(function(){toastq("Nusxalandi")},function(){toastq("Nusxalab bo‘lmadi")})}catch(e){toastq("Nusxalab bo‘lmadi")}}
  function sendShare(){var t=tval();try{navigator.share({text:t}).catch(function(){})}catch(e){}}
  function sendTg(){
    var t=tval(),P=chunks(t);if(!P.length)return;if(tp>=P.length)tp=0;
    var part=P[tp];try{navigator.clipboard.writeText(part).catch(function(){})}catch(e){}
    var url="https://t.me/share/url?url="+encodeURIComponent(" ")+"&text="+encodeURIComponent(part);
    tp++;var b=document.getElementById("uqtg");
    if(P.length>1){if(tp>=P.length){tp=0;b.textContent="✈️ Telegram orqali yuborish (1-qism)";toastq("Oxirgi qism ochildi")}else{b.textContent="✈️ Keyingi qism ("+(tp+1)+"/"+P.length+")";toastq(tp+"/"+P.length+"-qism ochildi. Qaytib keyingisini bosing")}}
    if(window.__sms)window.__sms(url);else window.open(url,"_blank")||(location.href=url)}
  function fnd(name){var P=agg(),q=VCP.norm(name||"");if(!q)return null;var best=null;
    P.forEach(function(p){var n=VCP.norm(p.name);if(!n)return;var ok=q===n||(n.length>=3&&q.indexOf(n)===0&&q.length-n.length<=4)||(n.length>=4&&VCP.lev(q,n)<=1)||(n.length>=5&&VCP.near(q,n));if(ok&&(!best||n.length>VCP.norm(best.name).length))best=p});return best}
  window.__app={
    list:function(){return agg()},
    find:fnd,
    total:function(){return agg().reduce(function(s,p){return s+p.rem},0)},
    count:function(){return agg().filter(function(p){return p.rem>0}).length},
    openUq:function(){show()},
    openLetter:function(c){show();lt=String(c).toLocaleUpperCase("uz");render()},
    send:function(){if(!msgText())return false;show();sendDlg();return true},
    take:function(k,v){var t=totOf(k);if(v>t)return -1;payPerson(k,v);save();refresh();if(ov.classList.contains("on"))render();return totOf(k)},
    give:function(k,v){var tt=totOf(k);if(tt>0)lendPerson(k,v);else{var s=null;db.debts.forEach(function(x){if(keyOf(x)===k)s=x});if(!s)return -1;db.debts.push({id:"q"+Date.now(),name:s.name,phone:s.phone,amt:v,a4:0,l7:true,g:v,pb:v,log:[],ts:Date.now(),date:st.date,paid:false})}save();refresh();if(ov.classList.contains("on"))render();return totOf(k)},
    del:function(k){db.debts=db.debts.filter(function(x){return keyOf(x)!==k});save();refresh();if(ov.classList.contains("on"))render()},
    rem:function(k){return totOf(k)}
  };
  function show(){op="";cf="";lt="";render();ov.classList.add("on")}
  ov.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("[data-q]"):null;if(!t){if(e.target===ov)ov.classList.remove("on");return}
    var a=t.dataset.q,k=t.dataset.k,id=t.dataset.id;
    function done(){cf="";save();refresh();render()}
    function hide(x){x.hide7=true}
    if(a==="close")ov.classList.remove("on");
    else if(a==="tg"){op=op===k?"":k;cf="";render()}
    else if(a==="lt"){lt=t.dataset.l;op="";cf="";render();var lw=ov.querySelector(".l");if(lw)lw.scrollTop=0}
    else if(a==="back"){lt="";op="";cf="";render()}
    else if(a==="send")sendDlg();
    else if(a==="tk")ask(k,"take");
    else if(a==="gv")ask(k,"give");
    else if(a==="ao"||a==="ad"||a==="eo"||a==="ed"){
      var ck=a+"|"+(id||k);if(cf!==ck){cf=ck;render();return}
      if(a==="ao"){var t0=totOf(k);if(t0>0)payPerson(k,t0);db.debts.forEach(function(x){if(keyOf(x)===k&&x.paid)hide(x)});done()}
      else if(a==="ad"){db.debts=db.debts.filter(function(x){return keyOf(x)!==k});op="";done()}
      else if(a==="eo"){db.debts.forEach(function(x){if(x.id===id&&!x.paid){x.log.push({t:Date.now(),d:st.date,k:"p",a:-x.amt});recalc(x);if(x.paid)hide(x)}});done()}
      else{var kk="";db.debts.forEach(function(x){if(x.id===id)kk=keyOf(x)});db.debts=db.debts.filter(function(x){return x.id!==id});if(!db.debts.some(function(x){return keyOf(x)===kk}))op="";done()}}
    else if(a==="go"){ov.classList.remove("on");var c=document.querySelector('#d7 [data-act="person"][data-k="'+k.replace(/"/g,'\\"')+'"]');if(c)c.click()}});
  var dtl=0;
  document.addEventListener("click",function(e){var h=e.target.closest?e.target.closest(".row.r7 .rh"):null;if(!h)return;var n=Date.now();if(n-dtl<450){dtl=0;show()}else dtl=n});
})();
$("d7").addEventListener("change",function(e){var t=e.target;if(t.dataset.tot==null)return;var x=db.debts.filter(function(z){return z.id===t.closest(".pc").dataset.id})[0];if(!x)return;setAmt(x,Math.max(0,numM(t.value)));save();refresh()});
$("shB").addEventListener("change",function(e){
  var t=e.target,f=t.dataset.ed;if(!f)return;var x=db.debts.filter(function(z){return z.id===t.dataset.id})[0];if(!x)return;
  if(f==="name"){if(t.value.trim())x.name=t.value.trim()}else if(f==="phone")x.phone=t.value.trim();else if(f==="amt"){var nv=Math.max(0,numM(t.value)),dl=nv-x.a4;x.a4=nv;if(dl){if(!x.l7)x.pb=Math.max(0,x.pb+dl);x.log.push({t:Date.now(),d:st.date,k:"e",a:dl});recalc(x)}}
  save();refresh();
});
var WD=["Du","Se","Ch","Pa","Ju","Sh","Ya"],MN=["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],MS=["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"];
var DEF={r1:"Mahsulotlar",r2:"Sotuv hisobi",r3:"Xarajatlar",r4:"Qarzlar",r5:"Foyda hisobi",r6:"Jami hisob",r7:"Barcha qarzdorlar"};
function ttl(k){return db.titles[k]||DEF[k]}
function applyTitles(){document.querySelectorAll("[data-tk]").forEach(function(h){h.textContent=ttl(h.dataset.tk)})}
function scl(){var r=db.scale||100;return r+"%"+(st.eff&&st.eff*100<r-1?" → ekranga sig‘gani: "+Math.round(st.eff*100)+"%":"")}
function setTab(i){st.tab=i;document.querySelectorAll(".row").forEach(function(r){r.classList.toggle("on",+r.dataset.s===i)});document.querySelectorAll("#stabs button").forEach(function(b){b.classList.toggle("on",+b.dataset.i===i)})}
function fit(){
  var s=(db.scale||100)/100;
  document.documentElement.style.setProperty("--s",s);
  document.querySelector(".app").classList.add("tabs");
  st.eff=s;var sv=$("scv");if(sv)sv.textContent=scl();
}
function applyScale(){fit()}
var _ft;window.addEventListener("resize",function(){clearTimeout(_ft);_ft=setTimeout(fit,150)});
window.addEventListener("load",fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
function effTheme(){return db.theme==="light"||db.theme==="dark"?db.theme:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}
function applyTheme(){var r=document.documentElement;if(db.theme==="light"||db.theme==="dark")r.setAttribute("data-theme",db.theme);else r.removeAttribute("data-theme");var tb=$("thm");if(tb)tb.textContent=effTheme()==="dark"?"☀":"☾"}
function pad(n){return(n<10?"0":"")+n}
function fin(v){v.out=v.exp+v.debt;v.net=v.rev-v.out;return v}
function norm(x){return fin({rev:x.rev,exp:x.exp,debt:x.debt,p5:x.p5})}
function sumL(a){var t={rev:0,exp:0,debt:0,p5:0};a.forEach(function(r){var v=r.v;t.rev+=v.rev;t.exp+=v.exp;t.debt+=v.debt;t.p5+=v.p5});return fin(t)}
function sn(n){return(n<0?"−":"")+sh(Math.abs(n))}
function report(kind){
  var d=st.date,y=d.slice(0,4),ym=d.slice(0,7),items=[],title,rng,i,x;
  if(kind==="week"){var s=addDays(d,-((new Date(d+"T00:00:00").getDay()+6)%7));title="1 haftalik hisob";rng=s+" — "+addDays(s,6);
    for(i=0;i<7;i++){var dd=addDays(s,i);items.push({l:WD[i]+" "+dd.slice(8),v:norm(dayTot(dd))})}}
  else if(kind==="month"){title="1 oylik hisob";rng=MN[+ym.slice(5)-1]+" "+y;var n=new Date(+y,+ym.slice(5),0).getDate();
    for(i=1;i<=n;i++){x=dayTot(ym+"-"+pad(i));if(x.rev||x.exp||x.debt||x.p5)items.push({l:pad(i)+"."+ym.slice(5),v:norm(x)})}}
  else{title="1 yillik hisob";rng=y+"-yil";for(i=1;i<=12;i++)items.push({l:MS[i-1],v:period(y+"-"+pad(i))})}
  var t=sumL(items);
  function row(l,v,c){return"<div class='rr "+(c||"")+"'><span>"+l+"</span><span>"+sh(v.rev)+"</span><span>"+sh(v.out)+"</span><span>"+sh(v.p5)+"</span><b>"+sn(v.net)+"</b></div>"}
  var h="<div class=rg>"+rng+"</div><div class=cards><div class='cd big'><small>"+(t.net<0?"ZARAR (Chiqim − Tushum)":"FOYDA (Tushum − Chiqim)")+"</small><b>"+sn(Math.abs(t.net))+" so‘m</b></div>"+
  "<div class=cd><small>Jami tushum</small><b>"+money(t.rev)+"</b></div><div class=cd><small>Jami chiqim</small><b>"+money(t.out)+"</b></div>"+
  "<div class=cd><small>Xarajatlar</small><b>"+money(t.exp)+"</b></div><div class=cd><small>Qarzlar (chiqimga qo‘shiladi)</small><b>"+money(t.debt)+"</b></div>"+
  "<div class='cd' style='grid-column:1/-1'><small>Foyda hisobi (5-qator)</small><b>"+money(t.p5)+"</b></div></div>"+
  "<div class=rpt><div class='rr h'><span>Sana</span><span>Tushum</span><span>Chiqim</span><span>Foyda (5)</span><span>Natija</span></div>"+
  (items.length?items.map(function(r){return row(r.l,r.v)}).join("")+row("Jami",t,"tl"):"<div class=empty>Ma’lumot yo‘q</div>")+"</div>";
  return{title:title,html:h};
}
var YPD=["Tovuq","Son","Golen","File","Qanot","Qanot o‘rta qismi","Qanot ragatka","Butaka","Jigar","Urdak","Urdak tire"];
function ypGet(){try{var z=JSON.parse(localStorage.getItem("gusht_yuk_prod"));if(Array.isArray(z))return z.filter(function(s){return typeof s==="string"&&s})}catch(e){}return YPD.slice()}
function ypSet(L){try{if(L===null)localStorage.removeItem("gusht_yuk_prod");else localStorage.setItem("gusht_yuk_prod",JSON.stringify(L))}catch(e){}}
function adminHTML(){
  var h="<div class=ad><h3>Harf o‘lchami: <span id=scv>"+scl()+"</span></h3><input type=range min=70 max=150 step=5 data-sc value="+(db.scale||100)+"><div style='display:flex;justify-content:space-between;color:var(--mute);font-size:12px;margin-top:4px'><span>Kichik</span><span>Katta</span></div></div><div class=ad><h3>Mahsulotlar</h3>"+P.map(function(p,i){return"<div class=ar style='grid-template-columns:1fr auto auto'><input data-pn="+i+" value=\""+esc(p)+"\"><button class=abtn data-act=man data-i="+i+">1-qator: "+(db.manual.indexOf(p)>-1?"Yo‘q":"Ha")+"</button><button class='abtn red' data-act=adel data-i="+i+">O‘chirish</button></div>"}).join("")+
  "<div class=ar><input id=np placeholder='Yangi mahsulot nomi'><button class=abtn data-act=aadd>Qo‘shish</button></div></div>";
  h+="<div class=ad><h3>Yuklar mahsulotlari</h3>"+ypGet().map(function(p,i){return"<div class=ar style='grid-template-columns:1fr auto'><input data-yn="+i+" value=\""+esc(p)+"\"><button class='abtn red' data-act=ydel data-i="+i+">O‘chirish</button></div>"}).join("")+"<div class=ar><input id=ynp placeholder='Yangi mahsulot nomi'><button class=abtn data-act=yadd>Qo‘shish</button></div><button class='abtn' style='width:100%;margin-top:8px' data-act=yreset>Boshlang‘ich ro‘yxatga qaytarish</button><div style='color:var(--mute);font-size:12px;margin-top:6px'>Yuklar oynasidagi mahsulot tugmalari shu yerdan boshqariladi. O‘chirilgan mahsulotning eski yozuvlari saqlanib qoladi.</div></div>";
  h+="<div class=ad><h3>Qator nomlari</h3>"+Object.keys(DEF).map(function(k){return"<div style='margin-bottom:8px'><label>"+k.slice(1)+"-qator</label><input data-tk2="+k+" value=\""+esc(ttl(k))+"\"></div>"}).join("")+"</div>";
  h+="<div class=ad><h3>Ko‘rinish</h3><div class=themes>"+[["auto","Avto"],["light","Yorug‘"],["dark","Qorong‘i"]].map(function(a){return"<button class='abtn"+((db.theme||"auto")===a[0]?" on":"")+"' data-act=theme data-v="+a[0]+">"+a[1]+"</button>"}).join("")+"</div></div>";
  h+="<div class=ad><h3>SMS va Telegram matni</h3><input data-msg value=\""+esc(db.msg||DEFMSG)+"\"><div style='color:var(--mute);font-size:12px;margin-top:6px'>{ism} va {summa} o‘rniga qarzdor ismi va summasi qo‘yiladi.</div></div>";
  h+="<div class=ad><h3>Ma’lumotlar</h3><button class='abtn red' style='width:100%' data-act=wipe>Barcha kunlarni o‘chirish</button></div>";
  return h;
}
function openPg(k){
  var r=k==="admin"?{title:"Admin panel",html:adminHTML()}:report(k);
  st.pg=k;$("pg").classList.toggle("rep",k!=="admin");$("pgT").textContent=r.title;$("pgB").innerHTML=r.html;$("pg").hidden=false;
}
function two(t,fn){
  if(!t.classList.contains("sure")){var o=t.textContent;t.classList.add("sure");t.textContent="Aniq?";clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove("sure");t.textContent=o},3500);return}
  clearTimeout(t._t);fn();
}
function afterAdmin(){save();build();applyTitles();openPg("admin")}
$("pgB").addEventListener("change",function(e){
  var yel=e.target;if(yel.dataset&&yel.dataset.yn!=null){var yi=+yel.dataset.yn,YL=ypGet(),nm=yel.value.trim();
    if(!nm||YL.some(function(z,k){return k!==yi&&z.toLowerCase()===nm.toLowerCase()})){yel.value=YL[yi];return}
    YL[yi]=nm;ypSet(YL);return}
  var el=e.target;if(el.dataset.pn==null)return;
  var i=+el.dataset.pn,old=P[i],nn=el.value.trim();
  if(!nn||nn===old||P.indexOf(nn)>-1){el.value=old;return}
  Object.keys(db.days).forEach(function(k){var it=db.days[k].items;if(it[old]){it[nn]=it[old];delete it[old]}});
  P[i]=nn;var mi=db.manual.indexOf(old);if(mi>-1)db.manual[mi]=nn;afterAdmin();
});
$("pgB").addEventListener("input",function(e){
  if(e.target.dataset.msg!=null){db.msg=e.target.value;save();return}
  if(e.target.dataset.sc!=null){db.scale=+e.target.value;applyScale();save();return}
  var k=e.target.dataset.tk2;if(!k)return;
  if(e.target.value.trim())db.titles[k]=e.target.value;else delete db.titles[k];
  save();applyTitles();
});
st.today=iso(new Date());
function syncToday(){
  var n=iso(new Date());if(n===st.today)return;
  if(st.date===st.today){st.date=n;st.allD=false}
  st.today=n;build();
}
setInterval(syncToday,30000);
function tick(){var n=new Date(),p=function(v){return(v<10?"0":"")+v};
  $("clkD").textContent=WDN[n.getDay()]+", "+n.getDate()+" "+MN[n.getMonth()]+" "+n.getFullYear();
  $("clkT").textContent=p(n.getHours())+":"+p(n.getMinutes())+":"+p(n.getSeconds())}
tick();setInterval(tick,1000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)syncToday()});
window.addEventListener("focus",syncToday);
var dip=null;
function showInst(){var b=$("inst"),sa=(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;b.hidden=sa||db.instX===1}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dip=e;showInst()});
window.addEventListener("appinstalled",function(){dip=null;$("inst").hidden=true});
if("serviceWorker"in navigator&&/^https?:/.test(location.protocol)){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})}
makeBg();build();applyTitles();applyTheme();applyScale();showInst();setTab(st.tab||1);
})();

/* "+" qo'shish paneli: katakka bosilganda pastda chiqadi, 200 turgan joyga "+300" yozishga yordam beradi */
(function(){
var bar=document.createElement("div");
bar.id="plusBar";
bar.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:9998;display:none;justify-content:center;gap:10px;padding:8px 12px;background:rgba(20,20,24,.92);backdrop-filter:blur(8px)";
bar.innerHTML='<button type="button" id="plusBtn" style="flex:1;max-width:220px;font:700 20px system-ui;padding:10px 0;border:0;border-radius:12px;background:#10a37f;color:#fff">+ qo‘shish</button><button type="button" id="minBtn" style="display:none;flex:1;max-width:220px;font:700 20px system-ui;padding:10px 0;border:0;border-radius:12px;background:#e5484d;color:#fff">− ayirish</button><button type="button" id="okBtn" style="padding:10px 18px;border:0;border-radius:12px;background:#fff;color:#111;font:600 16px system-ui">Tayyor</button>';
document.body.appendChild(bar);
var cur=null;
function isF(el){return el&&el.tagName==="INPUT"&&(el.dataset&&el.dataset.f||el.id==="ea")}
function place(){var vv=window.visualViewport;bar.style.bottom=vv?Math.max(0,window.innerHeight-vv.height-vv.offsetTop)+"px":"0px"}
if(window.visualViewport){visualViewport.addEventListener("resize",place);visualViewport.addEventListener("scroll",place)}
document.addEventListener("focusin",function(e){if(isF(e.target)){cur=e.target;bar.style.display="flex";document.getElementById("minBtn").style.display=cur.dataset&&(cur.dataset.f==="sell"||cur.dataset.f==="pf")?"none":"block";place()}});
document.addEventListener("focusout",function(){setTimeout(function(){if(!isF(document.activeElement)){bar.style.display="none";cur=null}},150)});
bar.addEventListener("pointerdown",function(e){e.preventDefault()});
document.getElementById("plusBtn").addEventListener("click",function(){if(!cur)return;var v=cur.value;if(v.trim()===""||/[+-]$/.test(v))return;cur.value=v+"+";cur.dispatchEvent(new Event("input",{bubbles:true}));try{cur.setSelectionRange(cur.value.length,cur.value.length)}catch(x){}});
document.getElementById("minBtn").addEventListener("click",function(){if(!cur)return;var v=cur.value;if(v.trim()===""||/[+-]$/.test(v))return;cur.value=v+"-";cur.dispatchEvent(new Event("input",{bubbles:true}));try{cur.setSelectionRange(cur.value.length,cur.value.length)}catch(x){}});
document.getElementById("okBtn").addEventListener("click",function(){if(cur){cur.dispatchEvent(new Event("change",{bubbles:true}));cur.blur()}});
})();

/* Narx katakchalarida avtomatik nuqta: 12000 -> 12.000, 123000 -> 123.000 */
(function(){
function isP(el){return el&&el.tagName==="INPUT"&&(el.id==="ea"||el.id==="pam"||(el.dataset&&(el.dataset.f==="sell"||el.dataset.f==="pf")))}
document.addEventListener("input",function(e){var el=e.target;if(!isP(el))return;var f=window.fmtP(el.value);if(f!==el.value){el.value=f;try{el.setSelectionRange(f.length,f.length)}catch(x){}}},true);
})();

/* ===== Jami pullar: bitta oyna, pul qo'shish / pul olish ===== */
(function(){
var KEY="gusht_pul1",OLD="gusht_pul";
function sum(s){var t=0;String(s).split("+").forEach(function(p){var d=p.replace(/\D/g,"");if(d)t+=parseInt(d,10)});return t}
function fm(s){return String(s).split("+").map(function(p){return p.replace(/\D/g,"").replace(/\B(?=(\d{3})+(?!\d))/g,".")}).join("+")}
function money(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".")}
function hm(ts){var d=new Date(ts),h=d.getHours(),m=d.getMinutes();return d.getDate()+"."+(d.getMonth()+1)+"."+d.getFullYear()+" "+(h<10?"0":"")+h+":"+(m<10?"0":"")+m}
function load(){
  var r=null;try{r=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
  if(!r||typeof r.a!=="number"){ // eski 8 qatorli ma'lumotni bittaga yig'ish
    r={a:0,h:[]};
    try{var o=JSON.parse(localStorage.getItem(OLD)||"[]");if(Array.isArray(o))o.forEach(function(x){if(!x)return;var v=typeof x.a==="number"?x.a:sum(x.t||"");r.a+=v;(x.h||[]).forEach(function(e){r.h.push(e)})})}catch(e){}
    r.h.sort(function(p,q){return p.at-q.at});
  }
  if(!Array.isArray(r.h))r.h=[];return r}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}
var D=load();
var st=document.createElement("style");
st.textContent="#pulBtn{position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);left:8px;z-index:9999;background:#10a37f;color:#fff;border:0;border-radius:20px;padding:7px 14px;font:600 13px system-ui;box-shadow:0 2px 10px rgba(0,0,0,.3)}"+
"#pulBox,#pulAct{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;align-items:flex-end;justify-content:center;font-family:system-ui,sans-serif}"+
"#pulBox{z-index:2147483000}#pulAct{z-index:2147483100}#pulBox.on,#pulAct.on{display:flex}"+
".pSh{background:#fff;color:#111;width:100%;max-width:520px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 16px)}"+
".pSh h2{margin:0 0 4px;font-size:20px}.pSh h3{margin:0 0 4px;font-size:18px}.pSh .hn{color:#556;font-size:13px;margin:0 0 10px;line-height:1.5}"+
".pSh .lg{display:flex;gap:8px;font-size:12px;margin-bottom:10px;flex-wrap:wrap}.pSh .lg span{padding:4px 10px;border-radius:10px}.pSh .l1{background:#dff7ee;color:#05795a}.pSh .l2{background:#fde4e2;color:#b3261e}"+
".pSh .tot{width:100%;border:0;border-radius:20px;background:linear-gradient(135deg,#0b9a74,#10c9a0);color:#fff;padding:22px 12px;text-align:center;box-shadow:0 6px 20px rgba(16,163,127,.4)}.pSh .tot small{display:block;opacity:.9;font:500 13px system-ui}.pSh .tot b{display:block;font:800 34px system-ui;margin:4px 0}.pSh .tot i{font:normal 12px system-ui;opacity:.9}"+
".pSh input{box-sizing:border-box;border:1px solid #cfd8d5;border-radius:10px;padding:12px;font-size:18px;background:#fff;color:#111;min-width:0;width:100%}"+
".pSh .two{display:flex;gap:10px;margin:12px 0}.pSh .two button{flex:1;border:0;border-radius:16px;padding:22px 8px;font:700 17px system-ui;color:#fff}.pSh .ad{background:#10a37f}.pSh .sb{background:#e5484d}"+
".pSh .fr{display:flex;gap:8px;align-items:center;margin:8px 0}.pSh .fr button{flex:none;width:48px;height:48px;border:0;border-radius:12px;background:#10a37f;color:#fff;font:700 24px system-ui}"+
".pSh .pv{margin:10px 0;padding:12px;border-radius:12px;background:#f0f4f3;font-size:15px;font-weight:600;text-align:center;min-height:20px}.pSh .pv.bad{background:#fde4e2;color:#b3261e}"+
".pSh .ok{text-align:center;padding:10px 0}.pSh .ok .c{font-size:44px;color:#10a37f}.pSh .ok b{font-size:26px;display:block;margin-top:4px}"+
".pSh .full{width:100%;border:0;border-radius:12px;padding:14px;font:700 16px system-ui;margin-top:6px}"+
".pSh .hs{margin:14px 0 4px;font-weight:700;font-size:14px}.pSh .it{display:flex;justify-content:space-between;padding:8px 2px;border-bottom:1px solid #eef1f0;font-size:14px}.pSh .it b.p{color:#0a8f6a}.pSh .it b.m{color:#d33a3f}.pSh .it span{color:#778;font-size:12px}";
document.head.appendChild(st);
var btn=document.createElement("button");btn.id="pulBtn";btn.type="button";btn.textContent="Jami pullar";document.body.appendChild(btn);
var box=document.createElement("div");box.id="pulBox";document.body.appendChild(box);
var act=document.createElement("div");act.id="pulAct";document.body.appendChild(act);
var mode="";
function render(){
  var h='<div class="pSh"><h2>Jami pullar</h2><p class="hn">Pulning ustiga bosing: <b>Pul qo‘shish</b> yoki <b>Pul olish</b> oynasi ochiladi.</p><div class="lg"><span class="l1">Yoziladi: yashil summa</span><span class="l2">O‘chiriladi: qizil tugma</span></div>'+
  '<button type="button" class="tot" id="pulTotBtn"><small>JAMI PUL</small><b>'+money(D.a)+' so‘m</b><i>Qo‘shish yoki olish uchun bosing</i></button>'+
  '<div class="hs">Oxirgi harakatlar</div>';
  var l=D.h.slice(-30).reverse();
  if(!l.length)h+='<div class="it"><span>Hali harakat yo‘q</span></div>';
  l.forEach(function(e){h+='<div class="it"><div><b class="'+(e.o==="+"?"p":"m")+'">'+(e.o==="+"?"+":"−")+money(e.v)+' so‘m</b><br><span>'+hm(e.at)+'</span></div><span>'+(e.o==="+"?"qo‘shildi":"olindi")+'</span></div>'});
  h+='<button type="button" class="full" id="pulClr" style="background:#fde4e2;color:#b3261e;margin-top:12px">Hamma pulni o‘chirish</button><button type="button" class="full" id="pulX" style="background:#10a37f;color:#fff">Yopish</button></div>';
  box.innerHTML=h;
}
function step(){
  mode="";
  act.innerHTML='<div class="pSh"><h3>Jami pul</h3><p class="hn">Hozirgi pul: <b>'+money(D.a)+' so‘m</b></p><div class="two"><button type="button" class="ad" data-m="+">➕ Pul qo‘shish</button><button type="button" class="sb" data-m="-">➖ Pul olish</button></div><button type="button" class="full" data-x="1" style="background:#e8eeec;color:#333">Orqaga</button></div>';
  act.classList.add("on");
}
function form(m){
  mode=m;var add=m==="+";
  act.innerHTML='<div class="pSh"><h3>'+(add?"Pul qo‘shish":"Pul olish")+'</h3><p class="hn">Hozirgi pul: <b>'+money(D.a)+' so‘m</b></p><div class="fr"><input id="pIn" inputmode="decimal" placeholder="'+(add?"Qancha qo‘shiladi?":"Qancha olinadi?")+'"><button type="button" id="pPlus">+</button></div><div class="pv" id="pPv"></div><button type="button" class="full" id="pOk" style="background:'+(add?"#10a37f":"#e5484d")+';color:#fff">'+(add?"Qo‘shish":"Olish")+'</button><button type="button" class="full" data-b="1" style="background:#e8eeec;color:#333">Orqaga</button></div>';
  document.getElementById("pIn").focus();preview();
}
function preview(){
  var inp=document.getElementById("pIn");if(!inp)return;var v=sum(inp.value),pv=document.getElementById("pPv");pv.className="pv";
  if(!v){pv.textContent=mode==="+"?"Qo‘shiladigan summani yozing":"Olinadigan summani yozing";return}
  if(mode==="+")pv.textContent="Qo‘shilgach jami: "+money(D.a+v)+" so‘m";
  else if(v>D.a){pv.className="pv bad";pv.textContent="Yetarli pul yo‘q. Bor: "+money(D.a)+" so‘m"}
  else pv.textContent="Olingandan keyin qoladi: "+money(D.a-v)+" so‘m";
}
function apply(){
  var v=sum(document.getElementById("pIn").value);if(!v){preview();return}
  if(mode==="-"&&v>D.a){preview();return}
  D.a=mode==="+"?D.a+v:D.a-v;D.h.push({o:mode,v:v,at:Date.now()});if(D.h.length>200)D.h.shift();save();
  act.innerHTML='<div class="pSh"><div class="ok"><div class="c">✓</div>'+(mode==="+"?"Qo‘shildi: +"+money(v)+" so‘m<b>Jami: "+money(D.a)+" so‘m</b>":"Olindi: −"+money(v)+" so‘m<b>Qoldi: "+money(D.a)+" so‘m</b>")+'</div><button type="button" class="full" data-x="1" style="background:#10a37f;color:#fff">Tayyor</button></div>';
  render();
}
btn.addEventListener("click",function(){D=load();render();box.classList.add("on")});
box.addEventListener("click",function(e){
  var t=e.target;
  if(t===box||t.id==="pulX"){box.classList.remove("on");return}
  if(t.closest&&t.closest("#pulTotBtn")){step();return}
  if(t.id==="pulClr"){if(confirm(money(D.a)+" so‘m va hamma harakatlar o‘chirilsinmi?")){D={a:0,h:[]};save();render()}}
});
act.addEventListener("click",function(e){
  var t=e.target;
  if(t===act||t.dataset.x){act.classList.remove("on");return}
  if(t.dataset.m){form(t.dataset.m);return}
  if(t.dataset.b){step();return}
  if(t.id==="pPlus"){var inp=document.getElementById("pIn"),v=inp.value;if(v.trim()===""||/\+$/.test(v)){inp.focus();return}inp.value=v+"+";inp.focus();preview();return}
  if(t.id==="pOk")apply();
});
act.addEventListener("input",function(e){var t=e.target;if(t.id!=="pIn")return;var f=fm(t.value);if(f!==t.value)t.value=f;preview()});
window.__pul={bal:function(){D=load();return D.a},open:function(){btn.click()},
 add:function(v){D=load();D.a+=v;D.h.push({o:"+",v:v,at:Date.now()});if(D.h.length>200)D.h.shift();save();return D.a},
 take:function(v){D=load();if(v>D.a)return -1;D.a-=v;D.h.push({o:"-",v:v,at:Date.now()});if(D.h.length>200)D.h.shift();save();return D.a}};
})();

var VCP=(function(){
var CY={"а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"j","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"x","ц":"ts","ч":"ch","ш":"sh","щ":"sh","ъ":"","ь":"","ы":"i","э":"e","ю":"yu","я":"ya","ў":"o","қ":"q","ғ":"g","ҳ":"h"};
function norm(s){s=String(s).toLowerCase().replace(/[ʻʼ‘’`´']/g,"");var o="";for(var i=0;i<s.length;i++){var c=s.charAt(i);o+=CY.hasOwnProperty(c)?CY[c]:c}return o.replace(/[^a-z0-9.,\s]/g," ").replace(/\s+/g," ").trim()}
function lev(a,b){var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++){d[i]=[i]}for(j=1;j<=n;j++)d[0][j]=j;for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1));return d[m][n]}
function tol(w){return w.length<=4?0:(w.length<=7?1:2)}
function near(t,w){return t===w||(w.length>=5&&t.indexOf(w)===0&&t.length-w.length<=4)||(t.length>=4&&lev(t,w)<=tol(w))}
function L(s){return s.split(" ").map(norm)}
function has(T,list,from){for(var i=from||0;i<T.length;i++)for(var k=0;k<list.length;k++)if(near(T[i],list[k]))return i;return -1}
var K={
 help:L("yordam komandalar buyruqlar help помощь"),
 close:L("yop yopish yopilsin orqaga закрой закрыть назад"),
 pul:L("pul pullar pulga pulni pulini деньги"),
 add:L("qosh qoshing qoshib qoshildi plyus plus yana ustiga добавь добавить плюс"),
 take:L("ol olish olinsin olib ayir ayirish chiqar chiqarish забери снять вычти"),
 xar:L("xarajat xarajatlar xarajatni xarajatga расход расходы"),
 qarz:L("qarz qarzga долг"),
 qarzd:L("qarzdor qarzdorlar qarzlar qarzdorlarni qarzlarni qarzdorlarning должники долги"),
 barcha:L("barcha hamma все"),
 mah:L("mahsulot mahsulotlar mahsulotni tovar tovarlar товар"),
 sot:L("sotuv sotuvlar sotuvni продажи продажа"),
 foy:L("foyda foydani прибыль"),
 jami:L("jami umumiy итого"),
 hisob:L("hisob hisobi hisobni"),
 royxat:L("royxat royxatini royhat royxatni список"),
 admin:L("admin panel админ"),
 week:L("haftalik hafta неделя"),
 month:L("oylik oy месяц"),
 year:L("yillik yil год"),
 prev:L("kecha kechagi oldingi вчера"),
 next:L("ertaga keyingi завтра"),
 today:L("bugun bugungi сегодня"),
 theme:L("rejim rang tungi qora tema тема"),
 gal:L("galereya galereyaga saqla saqlash галерея"),
 clr:L("tozala tozalash tozalansin ochir ochirish очисти"),
 place:L("qator sahifa bolim oyna раздел"),
 ord:L("birinchi ikkinchi uchinchi tortinchi beshinchi oltinchi yettinchi"),
 yes:L("ha xa tasdiq tasdiqlayman togri ok okey da aynan"),
 no:L("yoq bekor net нет"),
 uyga:L("uyga ketdi uyda домой"),
 kel:L("kelgan keldi kelish keldim kirim пришло"),
 qol:L("qolgan qoldi qoldiq остаток"),
 open:L("kecha kechagi astatka astatok"),
 sold:L("sotildi sotilgan sotdim sotuv sotilgani продано"),
 narx:L("narx narxi narxini цена"),
 cost:L("tannarx tannarxi foyda"),
 fill:L("kilo kg kilogramm kilogram som sum sumga so mingta ta dona uchun va ga ni ning dan ham")
};
var NUMW={},HUND=L("yuz sto"),MULT={},HALF=L("yarim polovina");
function addN(words,v){L(words).forEach(function(w){NUMW[w]=v})}
addN("nol ноль",0);addN("bir один одна",1);addN("ikki два две",2);addN("uch три",3);addN("tort четыре",4);addN("besh пять",5);addN("olti шесть",6);addN("yetti семь",7);addN("sakkiz восемь",8);addN("toqqiz toqiz девять",9);addN("on десять",10);
addN("одиннадцать",11);addN("двенадцать",12);addN("тринадцать",13);addN("четырнадцать",14);addN("пятнадцать",15);addN("шестнадцать",16);addN("семнадцать",17);addN("восемнадцать",18);addN("девятнадцать",19);
addN("yigirma двадцать",20);addN("ottiz otuz тридцать",30);addN("qirq сорок",40);addN("ellik пятьдесят",50);addN("oltmish шестьдесят",60);addN("yetmish семьдесят",70);addN("sakson восемьдесят",80);addN("toqson девяносто",90);
addN("двести",200);addN("триста",300);addN("четыреста",400);addN("пятьсот",500);addN("шестьсот",600);addN("семьсот",700);addN("восемьсот",800);addN("девятьсот",900);
L("ming тысяча тысячи тысяч").forEach(function(w){MULT[w]=1e3});L("million milyon mln миллион миллиона миллионов").forEach(function(w){MULT[w]=1e6});L("milliard mlrd миллиард").forEach(function(w){MULT[w]=1e9});
function numWord(t){if(NUMW.hasOwnProperty(t))return NUMW[t];if(t.length>=6)for(var w in NUMW)if(w.length>=6&&lev(t,w)<=1)return NUMW[w];return null}
function parseDigits(t){t=t.replace(/[.,]+$/,"");if(/^\d{1,3}([.,]\d{3})+$/.test(t))return parseFloat(t.replace(/[.,]/g,""));var x=parseFloat(t.replace(",","."));return isFinite(x)?x:null}
function merge(T){var o=[];for(var i=0;i<T.length;i++){var t=T[i];if(/^\d{1,3}$/.test(t)){while(i+1<T.length&&/^\d{3}$/.test(T[i+1])){t+=T[i+1];i++}}o.push(t)}return o}
function cls(t){
 if(/^\d[\d.,]*$/.test(t)){var v=parseDigits(t);return v===null?null:{k:"d",v:v}}
 if(MULT.hasOwnProperty(t))return{k:"m",v:MULT[t]};
 for(var i=0;i<HUND.length;i++)if(t===HUND[i])return{k:"h"};
 for(var j=0;j<HALF.length;j++)if(t===HALF[j])return{k:"half"};
 var n=numWord(t);if(n!==null)return{k:"w",v:n};
 return null}
function runs(T){
 var out=[],i=0;
 while(i<T.length){
  var c=cls(T[i]);
  if(!c||c.k==="half"){i++;continue}
  var s=i,total=0,cur=0;
  while(i<T.length){
   c=cls(T[i]);if(!c)break;
   if(c.k==="d")cur+=c.v;
   else if(c.k==="w")cur+=c.v;
   else if(c.k==="h")cur=(cur===0?1:(cur<10?cur:1))*100+(cur>=10?cur:0);
   else if(c.k==="m"){total+=(cur||1)*c.v;cur=0}
   else if(c.k==="half")cur+=0.5;
   i++}
  out.push({s:s,e:i,v:Math.round((total+cur)*100)/100})}
 return out}
var ALIAS={tovuq:L("tovuq tovuk tavuk kuritsa курица"),tandir:L("tandir tandur тандыр"),akarachka:L("akarachka akaracha akarochka akoracha окорочок окорочка"),golen:L("golen golyen golin голень"),file:L("file fayl fale fele fil филе"),qanot:L("qanot kanot qanat крылья крыло"),butaka:L("butaka butka butaga buta бутылка"),jigar:L("jigar jegar jigr печень")};
function findProd(T,prods){
 for(var i=0;i<T.length;i++)for(var p=0;p<prods.length;p++){
  var base=norm(prods[p].name).replace(/\s*\d+$/,"");var list=[base].concat(ALIAS[base]||[]);
  for(var k=0;k<list.length;k++)if(near(T[i],list[k]))return{idx:prods[p].idx,name:prods[p].name,pos:i}}
 return null}
function strip(T,rs,extra){var o=[];for(var i=0;i<T.length;i++){var skip=false;for(var r=0;r<rs.length;r++)if(i>=rs[r].s&&i<rs[r].e)skip=true;if(skip)continue;if(has([T[i]],K.fill)>=0||(extra&&has([T[i]],extra)>=0))continue;o.push(T[i])}return o}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function interpret(raw,prods){
 var S=norm(raw);if(!S)return null;
 var T=merge(S.split(" ")),R=runs(T),amt=R.length>0,H=function(l){return has(T,l)>=0};
 if(H(K.help))return{type:"help"};
 if(H(K.close)&&!amt)return{type:"close"};
 var pr=findProd(T,prods||[]);
 if(!pr&&H(K.pul)){
  if(amt){var ad=H(K.add),tk=H(K.take);
   if(tk&&!ad)return{type:"pul",op:"-",v:R[R.length-1].v};
   if(ad)return{type:"pul",op:"+",v:R[R.length-1].v};
   return{type:"err",msg:"Qo‘shishni yoki olishni ayting: «jami pulga 10 ming qo‘sh»"}}
  return{type:"pulopen"}}
 if(!pr&&H(K.xar)&&amt){var nm=strip(T,R,K.xar.concat(K.add,K.pul)).join(" ");return{type:"exp",name:nm?cap(nm):"Xarajat",v:R[R.length-1].v}}
 if(!pr&&H(K.qarz)&&amt){var qn=strip(T,R,K.qarz.concat(K.add)).join(" ").replace(/\b(berdim|oldim|berdi|oldi)\b/g,"").trim();if(!qn)return{type:"err",msg:"Qarz egasini ayting: «qarz Anvar 500 ming»"};return{type:"debt",name:cap(qn),v:R[R.length-1].v}}
 if(pr){
  var f=null;
  if(H(K.narx)||H(K.cost))f=(H(K.cost)||H(L("foyda")))&&!H(L("sotuv"))?"pf":"sell";
  if(!f&&H(K.open))f="open";
  if(!f&&H(K.uyga))f="home";
  if(!f&&H(K.kel))f="in";
  if(!f&&H(K.qol))f="left";
  if(!f&&H(K.sold))f="msold";
  if(!amt)return{type:"err",msg:pr.name+": qancha? Masalan «"+pr.name.toLowerCase()+" kelgan 200»"};
  if(!f)return{type:"err",msg:pr.name+": qaysi ustun? «kelgan», «uyga ketdi», «qolgan», «sotildi» yoki «narxi» deng"};
  return{type:"field",idx:pr.idx,name:pr.name,field:f,v:R[0].v,add:H(K.add)}}
 if(H(K.admin))return{type:"pg",k:"admin"};
 if(H(K.week))return{type:"pg",k:"week"};
 if(H(K.month))return{type:"pg",k:"month"};
 if(H(K.year))return{type:"pg",k:"year"};
 var tab=0,sheet="";
 if(H(K.place)){var o=has(T,K.ord);if(o>=0)tab=[1,2,3,4,5,6,7][K.ord.indexOf(K.ord.filter(function(w){return near(T[o],w)})[0])];else if(amt&&R[0].v>=1&&R[0].v<=7)tab=R[0].v}
 if(!tab){
  if(H(K.barcha)&&H(K.qarzd))tab=7;
  else if(H(K.qarzd)||H(K.qarz)){tab=4;if(H(K.royxat))sheet="debt"}
  else if(H(K.xar)){tab=3;if(H(K.royxat))sheet="exp"}
  else if(H(K.sot))tab=2;
  else if(H(K.foy))tab=5;
  else if(H(K.mah))tab=1;
  else if(H(K.jami)||H(K.hisob))tab=6}
 if(tab)return{type:"tab",n:tab,sheet:sheet};
 if(H(K.today))return{type:"today"};
 if(H(K.prev))return{type:"nav",n:-1};
 if(H(K.next))return{type:"nav",n:1};
 if(H(K.theme))return{type:"theme"};
 if(H(K.gal))return{type:"gal"};
 if(H(K.clr))return{type:"clr"};
 return null}
function answer(raw){var T=norm(raw).split(" ");if(has(T,K.no)>=0)return"no";if(has(T,K.yes)>=0)return"yes";return null}
return{norm:norm,near:near,lev:lev,interpret:interpret,answer:answer,runs:function(s){var T=merge(norm(s).split(" "));return runs(T)}}
})();

/* ===== Ovozli boshqaruv (mikrofon tugmasi) ===== */
(function(){
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function $(i){return document.getElementById(i)}
function money(n){return String(Math.round(n*100)/100).replace(/\B(?=(\d{3})+(?!\d))/g,".")}
var st=document.createElement("style");
st.textContent="#vcBtn{position:fixed;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 78px);z-index:9998;width:58px;height:58px;border-radius:50%;border:0;background:#10a37f;color:#fff;font-size:26px;box-shadow:0 4px 16px rgba(0,0,0,.4)}"+
"#vcBtn.on{background:#e5484d;animation:vcp 1s ease infinite}@keyframes vcp{0%,100%{box-shadow:0 0 0 0 rgba(229,72,77,.7)}50%{box-shadow:0 0 0 16px rgba(229,72,77,0)}}"+
"#vcPan{position:fixed;left:10px;right:10px;max-width:460px;margin:0 auto;bottom:calc(env(safe-area-inset-bottom,0px) + 146px);z-index:9998;background:#fff;color:#111;border-radius:18px;padding:12px 14px;box-shadow:0 8px 30px rgba(0,0,0,.4);font-family:system-ui,sans-serif;display:none;max-height:55vh;overflow:auto}"+
"#vcPan.on{display:block}#vcPan .vh{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}"+
"#vcPan .vh button{border:0;border-radius:10px;background:#eef2f1;color:#222;padding:6px 10px;font:600 13px system-ui;margin-left:6px}"+
"#vcTx{font-size:15px;color:#445;min-height:20px}#vcRs{margin-top:6px;font-size:15px;font-weight:600;line-height:1.45}#vcRs.ok{color:#0a8f6a}#vcRs.bad{color:#d33a3f}"+
"#vcRs .hl{font-weight:400;font-size:13px;color:#333}#vcRs .hl b{display:block;margin-top:6px;color:#0a8f6a}"+
"#vcCf{display:flex;gap:8px;margin-top:8px}#vcCf button{flex:1;border:0;border-radius:12px;padding:12px;font:700 16px system-ui;color:#fff}";
document.head.appendChild(st);
var btn=document.createElement("button");btn.id="vcBtn";btn.type="button";btn.setAttribute("aria-label","Ovozli boshqaruv");btn.textContent="🎤";
var pan=document.createElement("div");pan.id="vcPan";
pan.innerHTML='<div class="vh"><b>🎤 Ovozli boshqaruv</b><span><button type="button" id="vcLang"></button><button type="button" id="vcHelp">?</button><button type="button" id="vcClose">×</button></span></div><div id="vcTx"></div><div id="vcRs"></div><div id="vcCf"></div><form id="vcFm" style="display:flex;gap:6px;margin-top:8px"><input id="vcIn" placeholder="Yoki yozib buyruq bering…" autocomplete="off" style="flex:1;min-width:0;border:1px solid #cfd8d5;border-radius:10px;padding:9px;font-size:15px"><button type="submit" style="border:0;border-radius:10px;background:#10a37f;color:#fff;padding:0 14px;font:700 14px system-ui">OK</button></form>';
document.body.appendChild(pan);document.body.appendChild(btn);
var lang="uz-UZ";try{lang=localStorage.getItem("vc_lang")||"uz-UZ"}catch(e){}
function langLabel(){$("vcLang").textContent=lang==="uz-UZ"?"UZ":"RU"}
langLabel();
var rec=null,listening=false,pending=null;
function say(msg,cls){var r=$("vcRs");r.className=cls||"";r.textContent=msg}
function tx(t){$("vcTx").textContent=t||""}
function clearCf(){pending=null;$("vcCf").innerHTML=""}
function click(sel){var e=document.querySelector(sel);if(e){e.click();return true}return false}
function tab(n){return click('#stabs button[data-i="'+n+'"]')}
function prods(){var o=[];document.querySelectorAll("#t2 .tr").forEach(function(r){var nm=r.querySelector(".nm");if(nm)o.push({idx:+r.dataset.p,name:nm.textContent.replace(/^\d+/,"").trim()})});return o}
var LAB={open:"Kecha astatka",in:"Bugun kelgan",home:"Uyga ketdi",left:"Bugun qolgan",msold:"Sotildi (kg)",sell:"Narxi (1 kg)",pf:"Foyda narxi"};
var SEC={open:1,in:1,home:1,left:1,msold:2,sell:2,pf:5};
function runField(a){
  var sec=SEC[a.field],el=document.querySelector("#t"+sec+' .tr[data-p="'+a.idx+'"] input[data-f="'+a.field+'"]');
  if(!el){say(a.name+": bu ustunda yo‘q","bad");return}
  tab(sec);
  var mon=a.field==="sell"||a.field==="pf",old=0;
  if(mon)old=parseInt(el.value.replace(/\D/g,"")||"0",10);
  else old=el.value.split("+").reduce(function(s,p){var x=parseFloat(p.replace(",","."));return s+(isFinite(x)?x:0)},0);
  var nv=a.add?Math.round((old+a.v)*100)/100:a.v;
  el.value=String(nv);el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}));
  say("✓ "+a.name+" · "+LAB[a.field]+" = "+(mon?money(nv):nv)+(a.add?" (qo‘shildi: +"+(mon?money(a.v):a.v)+")":""),"ok");
}
function closeAll(){
  click('[data-act="pgx"]');click('[data-act="close"]');
  var b=$("pulBox"),c=$("pulAct");if(b)b.classList.remove("on");if(c)c.classList.remove("on");
}
function exec(a){
  switch(a.type){
  case "field":runField(a);break;
  case "tab":
    if(!tab(a.n)){say("Sahifa topilmadi","bad");break}
    if(a.sheet==="debt")click('[data-act="listDebt"]');
    if(a.sheet==="exp")click('[data-act="listExp"]');
    say("✓ "+a.n+"-qator ochildi"+(a.sheet?" (ro‘yxat)":""),"ok");break;
  case "pg":click('[data-act="pg"][data-k="'+a.k+'"]');say("✓ "+({admin:"Admin panel",week:"1 haftalik",month:"1 oylik",year:"1 yillik"})[a.k]+" ochildi","ok");break;
  case "nav":click('[data-act="nav"][data-n="'+a.n+'"]');say(a.n<0?"✓ Oldingi kun":"✓ Keyingi kun","ok");break;
  case "today":var d=new Date(),m=d.getMonth()+1,k=d.getDate(),dt=$("dt");dt.value=d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(k<10?"0":"")+k;dt.dispatchEvent(new Event("change",{bubbles:true}));say("✓ Bugungi kun","ok");break;
  case "theme":click('[data-act="themeT"]');say("✓ Rang almashtirildi","ok");break;
  case "gal":click('[data-act="gal"]');say("✓ Galereyaga saqlanmoqda","ok");break;
  case "close":closeAll();say("✓ Yopildi","ok");break;
  case "pulopen":if(window.__pul)window.__pul.open();say("✓ Jami pullar ochildi","ok");break;
  case "help":help();break;
  case "uopen":window.__app.openUq();say("✓ Umumiy qarzlar ochildi","ok");break;
  case "letter":window.__app.openLetter(a.c);say("✓ “"+a.c.toUpperCase()+"” harfi ochildi","ok");break;
  case "yuk":click("#yukBtn");say("✓ Yuklar ochildi","ok");break;
  case "send":if(window.__app.send())say("✓ Yuborish oynasi ochildi","ok");else say("Qarzdor yo‘q","bad");break;
  case "upd":click("#updBtn");say("✓ Yangilanmoqda…","ok");break;
  case "say":say(a.msg,"ok");break;
  case "udel":case "utake":case "ugive":ask(a);break;
  case "err":say(a.msg,"bad");break;
  case "pul":
  case "exp":
  case "debt":
  case "clr":ask(a);break;
  }
}
function ask(a){
  var q;
  if(a.type==="pul")q=(a.op==="+"?"Jami pulga "+money(a.v)+" so‘m QO‘SHILSINMI?":"Jami puldan "+money(a.v)+" so‘m OLINSINMI?");
  else if(a.type==="exp")q="Xarajat: "+a.name+" — "+money(a.v)+" so‘m yozilsinmi?";
  else if(a.type==="debt")q="Qarz: "+a.name+" — "+money(a.v)+" so‘m yozilsinmi?";
  else if(a.type==="udel")q=a.name+"ning BARCHA qarzi O‘CHIRILSINMI? ("+money(window.__app.rem(a.k))+" so‘m)";
  else if(a.type==="utake")q=a.name+"dan "+money(a.v)+" so‘m qarz OLINSINMI?";
  else if(a.type==="ugive")q=a.name+"ga "+money(a.v)+" so‘m qarz BERILSINMI?";
  else q="Shu kundagi hamma ma’lumot TOZALANSINMI?";
  pending=a;say(q,"");
  var cf=$("vcCf");cf.innerHTML='<button type="button" id="vcYes" style="background:#10a37f">Ha</button><button type="button" id="vcNo" style="background:#e5484d">Yo‘q</button>';
  $("vcYes").onclick=function(){doPending()};$("vcNo").onclick=function(){clearCf();say("Bekor qilindi","bad")};
}
function doPending(){
  var a=pending;clearCf();if(!a)return;
  if(a.type==="pul"){
    if(!window.__pul){say("Jami pullar oynasi topilmadi","bad");return}
    if(a.op==="+"){var t=window.__pul.add(a.v);window.__pul.open();say("✓ Qo‘shildi: +"+money(a.v)+" so‘m. Jami: "+money(t)+" so‘m","ok")}
    else{var r=window.__pul.take(a.v);if(r<0){say("Yetarli pul yo‘q. Bor: "+money(window.__pul.bal())+" so‘m","bad")}else{window.__pul.open();say("✓ Olindi: −"+money(a.v)+" so‘m. Qoldi: "+money(r)+" so‘m","ok")}}
  }else if(a.type==="exp"){
    tab(3);$("en").value=a.name;$("ea").value=String(a.v);click('[data-act="addExp"]');say("✓ Xarajat yozildi: "+a.name+" — "+money(a.v)+" so‘m","ok")
  }else if(a.type==="debt"){
    tab(4);$("qn").value=a.name;$("qa").value=String(a.v);click('[data-act="addDebt"]');say("✓ Qarz yozildi: "+a.name+" — "+money(a.v)+" so‘m","ok")
  }else if(a.type==="udel"){window.__app.del(a.k);say("✓ "+a.name+" o‘chirildi","ok")
  }else if(a.type==="utake"){var r=window.__app.take(a.k,a.v);if(r<0)say("Qarzdan ko‘p olib bo‘lmaydi. Qarz: "+money(window.__app.rem(a.k))+" so‘m","bad");else say("✓ "+a.name+"dan "+money(a.v)+" so‘m olindi. Qoldi: "+money(r)+" so‘m","ok")
  }else if(a.type==="ugive"){var g2=window.__app.give(a.k,a.v);if(g2<0)say("Bajarib bo‘lmadi","bad");else say("✓ "+a.name+"ga "+money(a.v)+" so‘m berildi. Jami qarz: "+money(g2)+" so‘m","ok")
  }else if(a.type==="clr"){
    var b=document.querySelector('[data-act="clr"]');if(b){b.click();b.click()}say("✓ Tozalandi","ok")
  }
}
function help(){
  var r=$("vcRs");r.className="";
  r.innerHTML='<div class="hl"><b>Sahifalar</b>«mahsulotlar», «sotuv», «xarajatlar», «qarzdorlar», «foyda hisobi», «jami hisob», «barcha qarzdorlar», «4 qator», «to‘rtinchi qator», «qarzdorlar ro‘yxatini och»'+
  '<b>Kunlar va hisobotlar</b>«kecha», «ertaga», «bugun», «admin panel», «1 haftalik», «1 oylik», «1 yillik», «yop»'+
  '<b>Mahsulot yozish</b>«tovuq kelgan 200», «tovuq kelganiga 300 qo‘sh», «tandir uyga ketdi 12», «file qolgan 5», «golen sotildi 23», «tovuq narxi 35 ming», «jigar kecha qoldiq 5»'+
  '<b>Pul (tasdiqlanadi)</b>«jami pullar», «jami pulga 10 ming qo‘sh», «puldan 5 ming ol»'+
  '<b>Xarajat va qarz (tasdiqlanadi)</b>«xarajat non 50 ming», «qarz Anvar 500 ming»'+
  '<b>Qarzlar (aqlli)</b>«umumiy qarzlarni och», «A harfini och», «umumiy qarz qancha», «nechta qarzdor bor», «Asil qarzi qancha», «Asildan 50 ming qarz olindi», «Asilga 30 ming qarz berdim», «Asilni o‘chir», «qarzdorlarni yubor»'+
  '<b>Boshqa</b>«yuklarni och», «yangila», «qora rejim», «galereyaga saqla», «tozalash», «yordam»<br><i>Mikrofon ruxsatini brauzer o‘zi so‘raydi (xavfsizlik talabi). Ruxsat bermasangiz, pastdagi maydonga yozib ham buyruq berish mumkin.</i></div>'
}
function smart(raw){
  var A=window.__app;if(!A)return null;
  var S=VCP.norm(raw);if(!S)return null;var T=S.split(" ");
  function W(s){return s.split(" ").map(VCP.norm)}
  function H(l){for(var i=0;i<T.length;i++)for(var k=0;k<l.length;k++)if(VCP.near(T[i],l[k]))return true;return false}
  var UM=W("umumiy barcha hamma jami"),QZ=W("qarz qarzdor qarzdorlar qarzlar qarzdorlarni qarzlarni qarzi qarzini"),OCH=W("och ochish ochilsin korsat kursat ochib"),
      QN=W("qancha necha nechta qanchaligini"),DEL=W("ochir uchir ochirib uchirib tashla tashlash ochirish uchirish ochirilsin"),
      TAKE=W("olindi oldim olish ol olib qaytardi toladi tolab tolov qaytarib"),GIVE=W("berdim ber berish qosh qoshish qoshildi yana"),
      HARF=W("harf harfi harfini harfidagi"),YUK=W("yuk yuklar yuklarni"),SND=W("yubor yuborish junat jonat telegram telegramga"),UPD=W("yangila yangilash yangilan yangilab");
  var R=VCP.runs(raw),amt=R.length>0?R[R.length-1].v:0;
  var P=null,L=A.list();
  for(var i=0;i<T.length&&!P;i++){var t=T[i];
    for(var j=0;j<L.length;j++){var n=VCP.norm(L[j].name);if(!n)continue;
      if(t===n||(n.length>=3&&t.indexOf(n)===0&&t.length-n.length<=4)||(n.length>=4&&VCP.lev(t,n)<=1)||(n.length>=5&&VCP.near(t,n))){P=L[j];break}}}
  var fmt=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".")};
  if(H(UPD)&&!P)return{type:"upd"};
  if(H(HARF)){for(var h=0;h<T.length;h++)if(/^[a-z]$/.test(T[h]))return{type:"letter",c:T[h]}}
  if(P&&H(DEL))return{type:"udel",k:P.k,name:P.name};
  if(P&&amt&&H(TAKE)&&!H(GIVE))return{type:"utake",k:P.k,name:P.name,v:amt};
  if(P&&amt&&H(GIVE)&&!H(TAKE))return{type:"ugive",k:P.k,name:P.name,v:amt};
  if(P&&(H(QN)||H(QZ))&&!amt)return{type:"say",msg:P.name+": "+(P.rem>0?"qarzi "+fmt(P.rem)+" so‘m":"qarzi yo‘q")};
  if(H(QN)&&H(QZ)){
    if(H(W("nechta kim kimlar soni")))return{type:"say",msg:A.count()+" ta qarzdor bor"};
    return{type:"say",msg:"Umumiy qarz: "+fmt(A.total())+" so‘m ("+A.count()+" ta qarzdor)"}}
  if(H(UM)&&H(QZ)&&!amt&&!H(W("barcha"))||(H(W("umumiy"))&&H(QZ)&&!amt))return{type:"uopen"};
  if(H(YUK))return{type:"yuk"};
  if(H(SND)&&(H(QZ)||H(UM)))return{type:"send"};
  return null}
function handle(alts){
  if(pending){for(var i=0;i<alts.length;i++){var an=VCP.answer(alts[i]);if(an==="yes"){doPending();return}if(an==="no"){clearCf();say("Bekor qilindi","bad");return}}clearCf()}
  for(var s=0;s<alts.length;s++){var sm=smart(alts[s]);if(sm){exec(sm);return}}
  var best=null,errA=null,P=prods();
  for(var j=0;j<alts.length;j++){var a=VCP.interpret(alts[j],P);if(!a)continue;if(a.type==="err"){if(!errA)errA=a;continue}best=a;break}
  if(best)exec(best);else if(errA)exec(errA);else say("Tushunmadim. «Yordam» deng yoki ? tugmasini bosing.","bad")}
function stop(){try{if(rec)rec.stop()}catch(e){}listening=false;btn.classList.remove("on")}
function start(){
  pan.classList.add("on");
  if(!SR){say("Bu brauzerda ovoz aniqlash yo‘q. Chrome yoki Edge (Windows, Mac, Android) hamda Safari (iPhone, iPad, Mac) da oching. Firefox qo‘llamaydi. Pastdagi maydonga yozib ham buyruq bera olasiz.","bad");return}
  if(listening){stop();return}
  try{rec=new SR()}catch(e){say("Mikrofonni ishga tushirib bo‘lmadi","bad");return}
  rec.lang=lang;rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=3;
  var got=false;
  rec.onstart=function(){listening=true;btn.classList.add("on");tx("");say(pending?"Eshityapman… «ha» yoki «yo‘q» deng":"Eshityapman… gapiring","")};
  rec.onresult=function(e){
    var r=e.results[e.results.length-1];tx("«"+r[0].transcript+"»");
    if(r.isFinal){got=true;var alts=[];for(var k=0;k<r.length;k++)alts.push(r[k].transcript);handle(alts)}
  };
  rec.onerror=function(e){
    var m={"not-allowed":"Mikrofonga ruxsat bering: manzil satridagi qulf belgisi → Mikrofon → Ruxsat berish. Keyin qayta bosing.","service-not-allowed":"Mikrofonga ruxsat bering: brauzer sozlamalari → Mikrofon.","no-speech":"Ovoz eshitilmadi. Qayta urinib ko‘ring.","language-not-supported":"Bu til qo‘llab-quvvatlanmaydi. UZ/RU tugmasini almashtiring.","audio-capture":"Mikrofon topilmadi.","network":"Internet kerak (ovoz aniqlash internet orqali ishlaydi)."};
    got=true;say(m[e.error]||("Xato: "+e.error),"bad")
  };
  rec.onend=function(){listening=false;btn.classList.remove("on");if(!got&&!$("vcRs").textContent.indexOf("Eshityapman"))say("Ovoz eshitilmadi. Qayta bosing.","bad")};
  say("Brauzer mikrofon ruxsatini so‘rasa, «Ruxsat berish» ni bosing (faqat bir marta).","");
  try{rec.start()}catch(e){say("Mikrofonni ishga tushirib bo‘lmadi","bad")}
}
btn.addEventListener("click",start);
$("vcFm").addEventListener("submit",function(e){e.preventDefault();var v=$("vcIn").value.trim();if(!v)return;tx("«"+v+"»");handle([v]);$("vcIn").value=""});
$("vcClose").addEventListener("click",function(){stop();clearCf();pan.classList.remove("on")});
$("vcHelp").addEventListener("click",help);
$("vcLang").addEventListener("click",function(){lang=lang==="uz-UZ"?"ru-RU":"uz-UZ";try{localStorage.setItem("vc_lang",lang)}catch(e){}langLabel();say("Til: "+(lang==="uz-UZ"?"O‘zbekcha":"Ruscha"),"ok")});
})();

/* ===== Yuqori qator: Jami pullar / Kirishlar / Chiqish bitta qatorda, banner ustiga tushmaydi ===== */
(function(){
var app=document.querySelector(".app");if(!app)return;
var dock=document.createElement("div");dock.id="dock";dock.className="dock";
var L=document.createElement("div"),R=document.createElement("div");L.className="dkL";R.className="dkR";
dock.appendChild(L);dock.appendChild(R);app.insertBefore(dock,app.firstChild);
function mv(){
var p=document.getElementById("pulBtn"),h=document.getElementById("histBtn"),o=document.getElementById("logoutBtn");
if(p&&p.parentNode!==L)L.appendChild(p);
if(h&&h.parentNode!==R)R.appendChild(h);
if(o&&o.parentNode!==R)R.appendChild(o);
}
mv();
new MutationObserver(mv).observe(document.body,{childList:true});
})();

/* Qarz summasi: 3 ta raqamdan keyin nuqta (1234000 -> 1.234.000) */
(function(){var q=document.getElementById("qa");if(!q)return;
q.setAttribute("inputmode","numeric");
q.addEventListener("input",function(){
  var v=q.value,pos=q.selectionStart||0,before=v.slice(0,pos).replace(/\D/g,"").length;
  var d=v.replace(/\D/g,"").replace(/^0+(?=\d)/,"");
  var f=d.replace(/\B(?=(\d{3})+(?!\d))/g,".");
  q.value=f;
  var p=0,c=0;while(p<f.length&&c<before){if(/\d/.test(f[p]))c++;p++}
  try{q.setSelectionRange(p,p)}catch(e){}
});})();

/* ===== Yuklar: odamlar, mahsulotlar, kilo va summa ===== */
(function(){
var YPDEF=["Tovuq","Son","Golen","File","Qanot","Qanot o‘rta qismi","Qanot ragatka","Butaka","Jigar","Urdak","Urdak tire"],YPK="gusht_yuk_prod";
function getPR(){try{var z=JSON.parse(localStorage.getItem(YPK));if(Array.isArray(z))return z.filter(function(s){return typeof s==="string"&&s})}catch(e){}return YPDEF.slice()}
var KEY="gusht_yuk",PR=YPDEF,Y={people:[]},op=-1,cf="";
try{var s0=localStorage.getItem(KEY);if(s0)Y=JSON.parse(s0)}catch(e){}
if(!Y||!Y.people)Y={people:[]};if(!Y.adj)Y.adj=0;if(!Y.log)Y.log=[];
if(Y.adj&&Y.people.length){var p0=Y.people[0];p0.adj=(p0.adj||0)+Y.adj;p0.log=(p0.log||[]).concat(Y.log);Y.adj=0;Y.log=[];try{localStorage.setItem(KEY,JSON.stringify(Y))}catch(e){}}
var lt={i:-1,t:0},isl={i:-1,s:{}};var dl=null,bl=null;
function sv(){try{localStorage.setItem(KEY,JSON.stringify(Y))}catch(e){}}
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function f(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".")}
function kg(n){var s=String(+Number(n).toFixed(3)).split(".");return s[0].replace(/\B(?=(\d{3})+(?!\d))/g,".")+(s[1]?","+s[1]:"")}
function grand(){return Y.people.reduce(function(a,p){return a+tot(p)},0)}
function pk(el){return parseFloat(el.value.replace(/\./g,"").replace(",","."))}
function tot(p){return p.items.reduce(function(a,x){return a+x.s},0)+(p.adj||0)}
function $(i){return document.getElementById(i)}
function pOk(v){return String(v||"").replace(/\D/g,"").length>=9}
function pn(v){var d=String(v||"").replace(/\D/g,"");if(d.length===9)d="998"+d;return d}
var ttm=null;function toast(m){var b=$("yTs");if(!b){b=document.createElement("div");b.id="yTs";document.body.appendChild(b)}b.textContent=m;b.style.display="block";clearTimeout(ttm);ttm=setTimeout(function(){b.style.display="none"},3200)}
function build(p){return f(tot(p))}
function buildSel(p,sel){
  var ix=sel.slice().sort(function(u,v){return u-v}).filter(function(z){return p.items[z]}),sum=0;
  var L=ix.map(function(z){var x=p.items[z];sum+=x.s;return(x.s<0?"Ayirildi: ":"")+x.p+": "+kg(x.k)+" kg"+(x.n?" x "+f(x.n):"")+" = "+f(x.s)});
  if(L.length>1)L.push("Jami: "+f(sum)+" so'm");
  return L.join("\n")}
function send(i,kind,sel){
  var p=Y.people[i];if(!p)return;
  if(!pOk(p.phone)){toast("Telefon raqamni yozing");return}
  if(!p.items.length){toast("Avval mahsulot qo‘shing");return}
  var m=(sel&&sel.length)?buildSel(p,sel):build(p),ph=pn(p.phone),url;
  if(kind==="sms")url="sms:+"+ph+"?&body="+encodeURIComponent(m);
  else{try{navigator.clipboard.writeText(m).catch(function(){})}catch(e){}url="tg://resolve?phone="+ph+"&text="+encodeURIComponent(m);toast("Telegram ochilmoqda. Matn nusxalandi")}
  if(window.__sms)window.__sms(url);else location.href=url;
}
var st=document.createElement("style");
st.textContent="#yukBtn{background:linear-gradient(135deg,#f59e0b,#f97316)!important;color:#fff!important;border:1px solid rgba(255,255,255,.3)!important;box-shadow:0 0 18px -3px rgba(249,115,22,.75)!important}"+
"#dock #yukBtn{position:static!important;height:42px;min-width:44px;padding:0 16px!important;border-radius:14px!important;font:700 13px Onest,system-ui,sans-serif!important;cursor:pointer}#dock #yukBtn:active{transform:scale(.95)}"+
"#yOv{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);display:none;align-items:stretch;justify-content:center}#yOv.on{display:flex}"+
"#yOv .ys{background:#fff;color:#111;width:100%;max-width:640px;display:flex;flex-direction:column;margin-top:env(safe-area-inset-top,0px);border-radius:22px 22px 0 0;margin-top:max(env(safe-area-inset-top,0px),18px);animation:yUp .3s ease}@keyframes yUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}"+
"#yOv .yh{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 6px}#yOv h2{margin:0;font-size:22px}#yOv .yx{border:0;background:#eef1f0;border-radius:12px;width:40px;height:40px;font-size:20px;color:#333}"+
"#yOv .yt{display:flex;gap:10px;padding:8px 16px 12px;flex-wrap:wrap}#yOv .ya{flex:1 1 220px;display:flex;gap:8px}#yOv input{box-sizing:border-box;border:1px solid #cfd8d5;border-radius:12px;padding:12px;font-size:17px;background:#fff;color:#111;min-width:0;width:100%}"+
"#yOv .yb{flex:none;border:0;border-radius:12px;padding:0 16px;background:#f97316;color:#fff;font:700 15px system-ui}#yOv .yq{flex:1 1 150px;border-radius:14px;background:linear-gradient(135deg,#ef4444,#f97316);color:#fff;padding:8px 14px;text-align:center}#yOv .yq small{display:block;opacity:.9;font-size:12px}#yOv .yq b{font-size:20px}"+
"#yOv .yl{flex:1;overflow:auto;padding:0 16px calc(env(safe-area-inset-bottom,0px) + 20px)}#yOv .yp{border:1px solid #e3e9e7;border-radius:14px;margin-bottom:10px;overflow:hidden}"+
"#yOv .yr{display:flex;align-items:center;gap:8px;padding:14px 12px;cursor:pointer;background:#f8faf9}#yOv .yn{font-weight:700;font-size:18px}#yOv .ys2{margin-left:4px;color:#d9480f;font-weight:700;font-size:16px;flex:1}"+
"#yOv .yd{border:0;background:#fde4e2;color:#b3261e;border-radius:10px;padding:8px 10px;font:600 13px system-ui}#yOv .yd.c{background:#e5484d;color:#fff}"+
"#yOv .yg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px}#yOv .yg button{border:0;border-radius:12px;padding:14px 4px;background:#fff1e0;color:#9a3d00;font:700 15px system-ui}#yOv .yg button:active{background:#f97316;color:#fff}"+
"#yOv .yi{display:flex;align-items:center;gap:8px;padding:9px 12px;border-top:1px solid #eef1f0;font-size:15px}#yOv .yi span{flex:1}#yOv .yi b{color:#0a8f6a}#yOv .yi i{color:#778;font-style:normal;font-size:13px}#yOv .em{text-align:center;color:#778;padding:30px 0}"+
"#yDl{position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;padding:16px}#yDl.on{display:flex}#yDl .yc{background:#fff;color:#111;border-radius:20px;padding:18px;width:100%;max-width:380px}#yDl h3{margin:0 0 12px;font-size:19px}#yDl input{box-sizing:border-box;width:100%;border:1px solid #cfd8d5;border-radius:12px;padding:13px;font-size:18px;margin-bottom:10px;background:#fff;color:#111}#yDl .yw{color:#b3261e;font-size:13px;min-height:16px;margin-bottom:6px}#yDl .yf{display:flex;gap:10px}#yDl .yf button{flex:1;border:0;border-radius:12px;padding:14px;font:700 16px system-ui}";
st.textContent+="#yOv .yq{cursor:pointer}#yOv .yq:active{opacity:.85}#yDl .yw.ok{color:#0a8f6a;font-weight:700;font-size:16px}#yDl .yv{font-size:28px;font-weight:800;color:#d9480f;text-align:center;margin:4px 0 14px}#yDl .yl2{margin-top:12px;max-height:150px;overflow:auto;font-size:14px}#yDl .yl2 div{display:flex;justify-content:space-between;padding:5px 2px;border-top:1px solid #eef1f0}#yDl .yl2 .p{color:#0a8f6a}#yDl .yl2 .m{color:#d33a3f}";st.textContent+="#yOv .yph{display:flex;gap:8px;padding:8px 12px;align-items:center;flex-wrap:wrap;border-top:1px solid #eef1f0}#yOv .yphi{flex:1 1 140px;width:auto!important;padding:9px 10px!important;font-size:15px!important}#yOv .yco{display:flex;gap:6px}#yOv .yco button{border:0;border-radius:10px;padding:9px 12px;font:700 13px system-ui;color:#fff}#yOv .yco .s{background:#10a37f}#yOv .yco .t{background:#229ed9}#yDl .yf button{font-size:15px!important;padding:13px 6px!important}#yTs{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:100005;background:#1f2937;color:#fff;padding:11px 16px;border-radius:14px;font:600 14px system-ui;max-width:86%;text-align:center;display:none}";st.textContent+="#yDl .ych{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}#yDl .ych button{border:2px solid #cfd8d5;background:#fff;border-radius:999px;padding:7px 12px;font:700 14px system-ui;color:#333}#yDl .ych button.on{background:#f97316;border-color:#f97316;color:#fff}";st.textContent+='@keyframes yGl{0%,100%{box-shadow:0 0 12px rgba(25,230,176,.25)}50%{box-shadow:0 0 24px rgba(25,230,176,.6)}}@keyframes yGo{0%,100%{box-shadow:0 0 14px rgba(255,140,40,.35)}50%{box-shadow:0 0 28px rgba(255,140,40,.75)}}#yOv,#yLs{background:rgba(2,6,16,.82);backdrop-filter:blur(6px)}#yOv .ys,#yLs .ys{background:linear-gradient(180deg,#0c1530 0%,#08171c 65%,#06101a 100%);color:#eaf6ff;border-top:2px solid #19e6b0;box-shadow:0 -8px 44px rgba(25,230,176,.3)}#yOv h2,#yLs h2{color:#fff;text-shadow:0 0 16px rgba(25,230,176,.85);letter-spacing:.3px}#yOv .yhr,#yLs .yhr{display:flex;gap:8px;align-items:center}#yOv .yx,#yLs .yx{background:#13243d;color:#8ff5d6;border:1px solid #1f7f6d}#yOv .yls{border:0;border-radius:12px;height:40px;padding:0 14px;font:700 14px system-ui;color:#04221b;background:linear-gradient(135deg,#19e6b0,#0fb88a);animation:yGl 2.4s ease-in-out infinite}#yOv input,#yDl input{background:#0d1a30!important;color:#fff!important;border:1px solid #20806f!important}#yOv input::placeholder,#yDl input::placeholder{color:#6f93a0}#yOv input:focus,#yDl input:focus{outline:none;border-color:#19e6b0!important;box-shadow:0 0 0 3px rgba(25,230,176,.35)}#yOv .yb{background:linear-gradient(135deg,#ffa63d,#ff6a1a);color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.3);animation:yGo 2.4s ease-in-out infinite}#yOv .yq{background:linear-gradient(135deg,#ff4d5e,#ff8a1f);animation:yGo 2.6s ease-in-out infinite}#yOv .yq b{text-shadow:0 0 14px rgba(255,255,255,.7)}#yOv .yp{background:rgba(255,255,255,.045);border:1px solid rgba(25,230,176,.4);box-shadow:0 0 16px rgba(25,230,176,.14)}#yOv .yr{background:linear-gradient(90deg,rgba(25,230,176,.12),transparent)}#yOv .yn{color:#fff}#yOv .ys2{color:#ffc266;text-shadow:0 0 12px rgba(255,170,60,.7)}#yOv .yd{background:#3a1520;color:#ff8b95;border:1px solid #7a2a38}#yOv .yd.c{background:#e5484d;color:#fff}#yOv .yph{border-top:1px solid rgba(255,255,255,.08)}#yOv .yg button{background:#0f2b2b;color:#7ff5d2;border:1px solid #1f8f78;box-shadow:0 0 10px rgba(25,230,176,.18)}#yOv .yg button:active{background:#19e6b0;color:#04221b}#yOv .yi{border-top:1px solid rgba(255,255,255,.08);color:#eaf6ff}#yOv .yi i{color:#8ea6b4}#yOv .yi b{color:#5ef0c0;text-shadow:0 0 10px rgba(94,240,192,.45)}#yOv .em,#yLs .em{color:#8ea6b4}#yDl .yc{background:linear-gradient(180deg,#0d1832,#08171c);color:#eaf6ff;border:1px solid #19e6b0;box-shadow:0 0 36px rgba(25,230,176,.35)}#yDl .yv{color:#ffc266;text-shadow:0 0 14px rgba(255,170,60,.6)}#yDl .yl2 div{border-top:1px solid rgba(255,255,255,.1)}#yDl .yl2 .p{color:#5ef0c0}#yDl .yl2 .m{color:#ff6b6b}#yDl .ych button{background:#0f2b2b;border-color:#1f8f78;color:#7ff5d2}#yDl .ych button.on{background:#ff8a1f;border-color:#ff8a1f;color:#fff}#yDl .yw.ok{color:#5ef0c0}#yukBtn{animation:yGo 2.4s ease-in-out infinite}#yLs{position:fixed;inset:0;z-index:100003;display:none;align-items:stretch;justify-content:center}#yLs.on{display:flex}#yLs .ys{width:100%;max-width:640px;display:flex;flex-direction:column;border-radius:22px 22px 0 0;margin-top:max(env(safe-area-inset-top,0px),18px);animation:yUp .3s ease}#yLs .yh{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 6px}#yLs h2{margin:0;font-size:22px}#yLs .yx{border-radius:12px;width:40px;height:40px;font-size:20px}#yLs .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px 16px}#yLs .st div{border-radius:14px;padding:9px 6px;text-align:center;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)}#yLs .st small{display:block;font-size:11px;opacity:.8}#yLs .st b{font-size:14px}#yLs .st .a b{color:#ffc266;text-shadow:0 0 10px rgba(255,170,60,.6)}#yLs .st .o b{color:#5ef0c0;text-shadow:0 0 10px rgba(94,240,192,.5)}#yLs .st .q b{color:#fff;text-shadow:0 0 12px rgba(255,255,255,.6)}#yLs .fc{display:flex;gap:6px;overflow-x:auto;padding:4px 16px 10px}#yLs .fc button{flex:none;border:1px solid #1f8f78;background:#0f2b2b;color:#7ff5d2;border-radius:999px;padding:8px 14px;font:700 14px system-ui}#yLs .fc button.on{background:#19e6b0;color:#04221b;box-shadow:0 0 14px rgba(25,230,176,.6)}#yLs .ll{flex:1;overflow:auto;padding:0 16px calc(env(safe-area-inset-bottom,0px) + 20px)}#yLs .dh{position:sticky;top:0;z-index:1;margin:10px 0 6px;padding:6px 10px;border-radius:10px;font:700 13px system-ui;color:#19e6b0;background:#0a1a24;border:1px solid rgba(25,230,176,.35);letter-spacing:.3px}#yLs .li{display:flex;align-items:center;gap:10px;padding:11px 12px;margin-bottom:6px;border-radius:14px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.1)}#yLs .li .w{flex:1;min-width:0}#yLs .li .w b{display:block;font-size:16px;color:#fff}#yLs .li .w small{display:block;color:#8ea6b4;font-size:12.5px;margin-top:2px}#yLs .li .am{font:800 16px system-ui;white-space:nowrap}#yLs .li.g .am{color:#ffc266;text-shadow:0 0 10px rgba(255,170,60,.55)}#yLs .li.r .am{color:#5ef0c0;text-shadow:0 0 10px rgba(94,240,192,.5)}';st.textContent+="#yOv .yi{cursor:pointer}#yOv .yi.sel{background:rgba(25,230,176,.13);box-shadow:inset 0 0 0 1px #19e6b0}#yOv .yis{display:flex;align-items:center;gap:8px;padding:8px 12px 12px;background:rgba(25,230,176,.08)}#yOv .yis span{flex:1;font-size:13px;color:#8ff5d6;font-weight:700}#yOv .yis button{border:0;border-radius:10px;padding:9px 12px;font:700 13px system-ui;color:#fff}#yOv .yis .s{background:#10a37f}#yOv .yis .t{background:#229ed9}";st.textContent+="#yOv .yht{display:flex;align-items:center;gap:8px;padding:8px 12px;color:#8ea6b4;font-size:12.5px}#yOv .yht span{flex:1}#yOv .yht button,#yOv .yis .x{border:1px solid #1f8f78;background:#0f2b2b;color:#7ff5d2;border-radius:10px;padding:7px 10px;font:700 12px system-ui}";st.textContent+="#yOv .ver{text-align:center;color:#5d7a86;font-size:11px;padding:10px 0 4px}";document.head.appendChild(st);
var btn=document.createElement("button");btn.id="yukBtn";btn.type="button";btn.textContent="Yuklar";
var L=document.querySelector("#dock .dkL");if(L)L.appendChild(btn);else{btn.style.cssText="position:fixed;top:8px;left:110px;z-index:9999;border:0;border-radius:20px;padding:7px 14px;font:600 13px system-ui";document.body.appendChild(btn)}
var ov=document.createElement("div");ov.id="yOv";
ov.innerHTML='<div class="ys"><div class="yh"><h2>Yuklar</h2><span class="yhr"><button class="yls" data-y="ls">📋 Ro‘yxat</button><button class="yx" data-y="close" aria-label="Yopish">✕</button></span></div><div class="yt"><div class="ya"><input id="yName" placeholder="Odam ismi" autocomplete="off"><button class="yb" data-y="addp">Qo‘shish</button></div><div class="yq" data-y="bal"><small>Jami qarzdorlik ▾</small><b id="yTot">0 so‘m</b></div></div><div class="yl" id="yList"></div></div>';
document.body.appendChild(ov);
var dg=document.createElement("div");dg.id="yDl";document.body.appendChild(dg);
function render(){
  $("yTot").textContent=f(grand())+" so‘m";
  var h="";
  if(!Y.people.length)h='<div class="em">Hali odam yo‘q. Yuqoriga ism yozib “Qo‘shish” ni bosing.</div>';
  Y.people.forEach(function(p,i){
    var o=op===i,k="p"+i;
    h+='<div class="yp"><div class="yr" data-y="tg" data-i="'+i+'"><span class="yn">'+(i+1)+'. '+E(p.name)+'</span><span class="ys2">'+(tot(p)?f(tot(p)):"")+'</span><button class="yd'+(cf===k?" c":"")+'" data-y="delp" data-i="'+i+'">'+(cf===k?"Ha, o‘chir":"🗑")+'</button></div>';
    h+='<div class="yph"><input class="yphi" data-i="'+i+'" type="tel" inputmode="tel" placeholder="Telefon raqam" value="'+E(p.phone||"")+'" autocomplete="off"><span class="yco" data-i="'+i+'"'+(pOk(p.phone)?"":' style="display:none"')+'><button class="s" data-y="sms" data-i="'+i+'">💬 SMS</button><button class="t" data-y="tgm" data-i="'+i+'">✈️ Telegram</button></span></div>';
    if(o){
      h+='<div class="yg">'+getPR().map(function(n){return'<button data-y="pr" data-i="'+i+'" data-p="'+n+'">'+n+'</button>'}).join("")+'</div>';
      p.items.forEach(function(x,j){var k2="i"+i+"_"+j,ng=x.s<0;h+='<div class="yi'+(isl.i===i&&isl.s[j]?' sel':'')+'" data-y="isel" data-i="'+i+'" data-j="'+j+'"><span>'+(ng?'− ':'')+E(x.p)+'<i style="display:block">'+kg(x.k)+' kg'+(x.n?' × '+f(x.n):'')+'</i></span><b'+(ng?' style="color:#ff6b6b"':'')+'>'+(x.n?'= ':'')+f(x.s)+'</b><button class="yd'+(cf===k2?" c":"")+'" data-y="deli" data-i="'+i+'" data-j="'+j+'">'+(cf===k2?"Ha":"×")+'</button></div>'});
      var sk=(isl.i===i)?Object.keys(isl.s).filter(function(z){return isl.s[z]&&p.items[+z]}):[];
      if(sk.length){var ss=sk.reduce(function(u,z){return u+p.items[+z].s},0);h+='<div class="yis"><span>Tanlangan: '+sk.length+' ta · '+f(ss)+'</span><button class="s" data-y="isms" data-i="'+i+'">💬 SMS</button><button class="t" data-y="itg" data-i="'+i+'">✈️ Telegram</button><button class="x" data-y="iclr">✕</button></div>'}
      else if(p.items.length)h+='<div class="yht"><span>Mahsulotni bosib tanlang. Tanlanganlarning umumiy narxi yuboriladi</span><button data-y="iall" data-i="'+i+'">Hammasi</button></div>';
      (p.log||[]).map(function(x,j){return{x:x,j:j}}).reverse().forEach(function(r){var x=r.x,j=r.j,kl="l"+i+"_"+j;h+='<div class="yi" style="cursor:default"><span>'+(x.a>0?'Pul qo‘shildi':'Pul olindi')+'<i style="display:block">'+ds(x.t)+' · '+tms(x.t)+'</i></span><b style="color:'+(x.a>0?'#ffb454':'#5ef0c0')+'">'+(x.a>0?'+':'−')+f(Math.abs(x.a))+'</b><button class="yd" style="background:#13243d;color:#8ff5d6;border:1px solid #1f7f6d" data-y="pe" data-i="'+i+'" data-j="'+j+'">✎</button><button class="yd'+(cf===kl?' c':'')+'" data-y="pd" data-i="'+i+'" data-j="'+j+'">'+(cf===kl?'Ha':'×')+'</button></div>'});
    }
    h+='</div>';
  });
  h+='<div class="ver">Versiya 12 · tafsilotli SMS</div>';
  $("yList").innerHTML=h;
}
function fmtIn(el){var v=el.value,pos=el.selectionStart||0,b=v.slice(0,pos).replace(/\D/g,"").length,d=v.replace(/\D/g,"").replace(/^0+(?=\d)/,""),g=d.replace(/\B(?=(\d{3})+(?!\d))/g,".");el.value=g;var p=0,c=0;while(p<g.length&&c<b){if(/\d/.test(g[p]))c++;p++}try{el.setSelectionRange(p,p)}catch(e){}}
function fmtKg(el){var v=el.value.replace(/[^\d,]/g,""),pos=el.selectionStart||0,b=el.value.slice(0,pos).replace(/[^\d,]/g,"").length,ix=v.indexOf(",");if(ix>-1)v=v.slice(0,ix+1)+v.slice(ix+1).replace(/,/g,"");var pr=v.split(","),ip=pr[0].replace(/^0+(?=\d)/,"").replace(/\B(?=(\d{3})+(?!\d))/g,"."),g=pr.length>1?ip+","+pr[1]:ip;el.value=g;var p=0,c=0;while(p<g.length&&c<b){if(/[\d,]/.test(g[p]))c++;p++}try{el.setSelectionRange(p,p)}catch(e){}}
function pv(){var k=pk($("yKg")),n=parseInt($("ySm").value.replace(/\D/g,""),10),w=$("yW");w.className="yw ok";w.textContent=(k>0&&n>0)?kg(k)+" × "+f(n)+" = "+f(Math.round(k*n))+" so‘m":""}
function ds(t){var d=new Date(t);return("0"+d.getDate()).slice(-2)+"."+("0"+(d.getMonth()+1)).slice(-2)}
function bal(pi){
  if(typeof pi!=="number"||isNaN(pi))pi=-1;
  if(pi<0&&Y.people.length===1)pi=0;
  bl={op:"",pi:pi,pi0:pi};dl=null;
  var P=pi>=0?Y.people[pi]:null,E2=[];
  (P?[P]:Y.people).forEach(function(q){(q.log||[]).forEach(function(x){E2.push({a:x.a,t:x.t,n:P?"":q.name})})});
  E2.sort(function(u,v){return v.t-u.t});
  var lg=E2.slice(0,5).map(function(x){return'<div><span>'+ds(x.t)+(x.n?" · "+E(x.n):"")+'</span><b class="'+(x.a>0?"p":"m")+'">'+(x.a>0?"+":"−")+f(Math.abs(x.a))+'</b></div>'}).join("");
  dg.innerHTML='<div class="yc"><h3>'+(P?E(P.name):"Jami qarzdorlik")+'</h3><div class="yv">'+f(P?tot(P):grand())+' so‘m</div><div class="yf"><button style="background:#10a37f;color:#fff" data-y="bop" data-op="+" data-pi="'+pi+'">Pul qo‘shish</button><button style="background:#e5484d;color:#fff" data-y="bop" data-op="-" data-pi="'+pi+'">Pul olish</button></div>'+(lg?'<div class="yl2">'+lg+'</div>':'')+'<div class="yf" style="margin-top:12px"><button style="background:#eef1f0;color:#333" data-y="no">Yopish</button></div></div>';
  dg.classList.add("on");
}
function bop(op,pi,pi0,keep){
  if(typeof pi!=="number"||isNaN(pi))pi=-1;
  if(typeof pi0!=="number"||isNaN(pi0))pi0=pi;
  if(pi<0&&Y.people.length===1)pi=0;
  bl={op:op,pi:pi,pi0:pi0};
  var P=pi>=0?Y.people[pi]:null,ch="";
  if(pi0<0&&Y.people.length>1)ch='<div class="ych">'+Y.people.map(function(q,k){return'<button data-y="bpk" data-i="'+k+'" data-op="'+op+'"'+(k===pi?' class="on"':'')+'>'+E(q.name)+'</button>'}).join("")+'</div>';
  dg.innerHTML='<div class="yc"><h3>'+(op==="+"?"Pul qo‘shish":"Pul olish")+(P?" — "+E(P.name):"")+'</h3>'+ch+'<div class="yv" style="font-size:18px;margin-bottom:10px">Hozir: '+f(P?tot(P):grand())+' so‘m</div><input id="yBa" inputmode="numeric" placeholder="Necha pul" autocomplete="off"><div class="yw ok" id="yW"></div><div class="yf"><button style="background:#eef1f0;color:#333" data-y="bal" data-pi="'+pi0+'">Orqaga</button><button style="background:'+(op==="+"?"#10a37f":"#e5484d")+';color:#fff" data-y="ok">'+(op==="+"?"Qo‘shish":"Olish")+'</button></div></div>';
  var inp=$("yBa");
  function pvw(){var v=parseInt(inp.value.replace(/\D/g,""),10)||0,w=$("yW");w.className="yw ok";
    if(!bl.pi||bl.pi<0){if(bl.pi<0){w.textContent=ch?"Avval odamni tanlang":"";return}}
    var q=Y.people[bl.pi];w.textContent=v?"Yangi jami ("+q.name+"): "+f(tot(q)+(op==="+"?v:-v))+" so‘m":""}
  inp.addEventListener("input",function(){fmtIn(this);pvw()});
  if(keep){inp.value=keep;pvw()}
  setTimeout(function(){inp.focus()},50);
}
function pedit(i,j){
  var P=Y.people[i],x=P&&P.log&&P.log[j];if(!x)return;
  bl={ed:{i:i,j:j},op:"",pi:i,pi0:i};dl=null;
  dg.innerHTML='<div class="yc"><h3>'+(x.a>0?"Pul qo‘shildi":"Pul olindi")+' — '+E(P.name)+'</h3><div class="yv" style="font-size:18px;margin-bottom:10px">Hozir: '+f(tot(P))+' so‘m</div><input id="yBa" inputmode="numeric" placeholder="Necha pul" autocomplete="off"><div class="yw ok" id="yW"></div><div class="yf"><button style="background:#eef1f0;color:#333" data-y="no">Bekor</button><button style="background:#ff8a1f;color:#fff" data-y="ok">Saqlash</button></div></div>';
  var inp=$("yBa");inp.value=f(Math.abs(x.a));
  function pw(){var v=parseInt(inp.value.replace(/\D/g,""),10)||0,w=$("yW");w.className="yw ok";w.textContent=v?"Yangi jami: "+f(tot(P)-x.a+(x.a>0?v:-v))+" so‘m":""}
  inp.addEventListener("input",function(){fmtIn(this);pw()});pw();dg.classList.add("on");
  setTimeout(function(){inp.focus();try{inp.select()}catch(e){}},60)}
function esave(){
  var e=bl.ed,P=Y.people[e.i],x=P&&P.log&&P.log[e.j],w=$("yW");w.className="yw";if(!x)return;
  var v=parseInt($("yBa").value.replace(/\D/g,""),10);
  if(!(v>0)){w.textContent="Summani yozing";return}
  var na=(x.a>0?1:-1)*v;
  if(tot(P)-x.a+na<0){w.textContent="Jami manfiy bo‘lib qoladi";return}
  P.adj=(P.adj||0)-x.a+na;x.a=na;sv();dg.classList.remove("on");bl=null;render()}
function bsave(){
  if(bl&&bl.ed){esave();return}
  var v=parseInt($("yBa").value.replace(/\D/g,""),10),w=$("yW");w.className="yw";
  var P=bl.pi>=0?Y.people[bl.pi]:null;
  if(!P){w.textContent="Avval odamni tanlang";return}
  if(!(v>0)){w.textContent="Summani yozing";return}
  if(bl.op==="-"&&v>tot(P)){w.textContent="Qarzdan ko‘p olib bo‘lmaydi";return}
  var a=bl.op==="+"?v:-v;P.adj=(P.adj||0)+a;P.log=P.log||[];P.log.push({a:a,t:Date.now()});if(P.log.length>200)P.log.shift();
  var back=bl.pi0;sv();render();bal(back);
}
function dialog(i,pn){bl=null;
  dl={i:i,p:pn};
  dg.innerHTML='<div class="yc"><h3>'+E(Y.people[i].name)+' — '+E(pn)+'</h3><input id="yKg" inputmode="decimal" placeholder="Necha kilo (1.200)" autocomplete="off"><input id="ySm" inputmode="numeric" placeholder="Kilosi necha pul (22.500)" autocomplete="off"><div class="yw" id="yW"></div><div class="yf"><button style="background:#eef1f0;color:#333" data-y="no">Bekor</button><button style="background:#e5484d;color:#fff" data-y="sub">− Ayirish</button><button style="background:#10a37f;color:#fff" data-y="ok">+ Qo‘shish</button></div></div>';
  dg.classList.add("on");
  $("yKg").addEventListener("input",function(){fmtKg(this);pv()});$("ySm").addEventListener("input",function(){fmtIn(this);pv()});
  setTimeout(function(){$("yKg").focus()},50);
}
function addP(){var n=$("yName"),v=n.value.trim();if(!v){n.focus();return}v=v.charAt(0).toUpperCase()+v.slice(1);Y.people.push({name:v,items:[]});op=Y.people.length-1;cf="";n.value="";sv();render()}
function save(sg){
  if(bl){bsave();return}
  sg=sg||1;
  var k=pk($("yKg")),n=parseInt($("ySm").value.replace(/\D/g,""),10),w=$("yW");w.className="yw";
  if(!(k>0)){w.textContent="Kilo yozing";return}
  if(!(n>0)){w.textContent="Kilosi necha pulligini yozing";return}
  var sv2=Math.round(k*n);
  if(sg<0&&sv2>tot(Y.people[dl.i])){w.textContent="Ayirish summasi jamidan ko‘p";return}
  Y.people[dl.i].items.push({p:dl.p,k:k,n:n,s:sg*sv2,t:Date.now()});sv();dg.classList.remove("on");dl=null;render();
}

var MN=["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],lf=-1;
var ls=document.createElement("div");ls.id="yLs";document.body.appendChild(ls);
function dts(t){if(!t)return"Sana noma‘lum";var d=new Date(t);return d.getDate()+" "+MN[d.getMonth()]+" "+d.getFullYear()}
function tms(t){if(!t)return"";var d=new Date(t);return("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}
function lsRender(){
  var L=[];
  Y.people.forEach(function(p,i){
    if(lf>=0&&lf!==i)return;
    p.items.forEach(function(x){L.push({n:p.name,t:x.t||0,a:x.s,w:(x.s<0?"Ayirildi: ":"")+x.p+" "+kg(x.k)+" kg"+(x.n?" × "+f(x.n):"")})});
    (p.log||[]).forEach(function(x){L.push({n:p.name,t:x.t||0,a:x.a,w:x.a>0?"Pul qo‘shildi":"Pul olindi"})});
  });
  L.sort(function(u,v){return v.t-u.t});
  var g=0,o=0,q=0;L.forEach(function(x){if(x.a>0)g+=x.a;else o+=-x.a;q+=x.a});
  var h='<div class="ys"><div class="yh"><h2>Ro‘yxat</h2><button class="yx" data-y="lsx" aria-label="Yopish">✕</button></div>'+
    '<div class="st"><div class="a"><small>Berilgan</small><b>'+f(g)+'</b></div><div class="o"><small>Olingan</small><b>'+f(o)+'</b></div><div class="q"><small>Qoldi</small><b>'+f(q)+'</b></div></div>'+
    '<div class="fc"><button data-y="lf" data-i="-1"'+(lf<0?' class="on"':'')+'>Hammasi</button>'+Y.people.map(function(p,i){return'<button data-y="lf" data-i="'+i+'"'+(lf===i?' class="on"':'')+'>'+E(p.name)+'</button>'}).join("")+'</div><div class="ll">';
  if(!L.length)h+='<div class="em" style="text-align:center;padding:30px 0">Hali yozuv yo‘q</div>';
  var last="";
  L.forEach(function(x){var d=dts(x.t);if(d!==last){h+='<div class="dh">'+d+'</div>';last=d}
    h+='<div class="li '+(x.a>0?'g':'r')+'"><div class="w"><b>'+E(x.n)+'</b><small>'+E(x.w)+(x.t?' · '+tms(x.t):'')+'</small></div><div class="am">'+(x.a>0?'+':'−')+f(Math.abs(x.a))+'</div></div>'});
  h+='</div></div>';
  ls.innerHTML=h;
}
btn.addEventListener("click",function(){ov.classList.add("on");render()});
$("yName").addEventListener("keydown",function(e){if(e.key==="Enter")addP()});
dg.addEventListener("keydown",function(e){if(e.key==="Enter")save()});
function onClick(e){
  var t=e.target.closest?e.target.closest("[data-y]"):null;if(!t)return;
  var a=t.dataset.y,i=+t.dataset.i,j=+t.dataset.j;
  if(!/^(isel|isms|itg|iall|iclr)$/.test(a))isl={i:-1,s:{}};
  if(a==="close"){ov.classList.remove("on");cf=""}
  else if(a==="ls"){lf=-1;lsRender();ls.classList.add("on")}
  else if(a==="lsx"){ls.classList.remove("on")}
  else if(a==="lf"){lf=i;lsRender()}
  else if(a==="addp")addP();
  else if(a==="tg"){var nw=Date.now();op=op===i?-1:i;cf="";render();if(lt.i===i&&nw-lt.t<450){lt={i:-1,t:0};op=op===i?-1:i;render();bal(i)}else lt={i:i,t:nw}}
  else if(a==="pe"){cf="";pedit(i,j)}
  else if(a==="pd"){var kq="l"+i+"_"+j,P2=Y.people[i],x2=P2&&P2.log&&P2.log[j];
    if(!x2){cf="";render();return}
    if(cf!==kq){cf=kq;render();return}
    if(tot(P2)-x2.a<0){cf="";render();toast("Bu yozuvni o‘chirib bo‘lmaydi: jami manfiy bo‘lib qoladi");return}
    P2.adj=(P2.adj||0)-x2.a;P2.log.splice(j,1);cf="";sv();render()}
  else if(a==="delp"){e.stopPropagation();if(cf==="p"+i){Y.people.splice(i,1);if(op===i)op=-1;else if(op>i)op--;cf="";sv()}else cf="p"+i;render()}
  else if(a==="deli"){var k="i"+i+"_"+j;if(cf===k){Y.people[i].items.splice(j,1);cf="";sv()}else cf=k;render()}
  else if(a==="pr"){cf="";dialog(i,t.dataset.p)}
  else if(a==="no"){dg.classList.remove("on");dl=null;bl=null}
  else if(a==="bal")bal(t.dataset.pi!==undefined?+t.dataset.pi:-1);
  else if(a==="bpk"){var kp=($("yBa")||{}).value||"";bop(t.dataset.op,i,-1,kp)}
  else if(a==="bop"){var pp=t.dataset.pi!==undefined?+t.dataset.pi:-1;bop(t.dataset.op,pp,pp)}
  else if(a==="ok")save(1);
  else if(a==="sub")save(-1);
  else if(a==="sms"||a==="tgm")send(i,a==="sms"?"sms":"tg");
  else if(a==="isel"){if(isl.i!==i)isl={i:i,s:{}};isl.s[j]=!isl.s[j];render()}
  else if(a==="iall"){isl={i:i,s:{}};Y.people[i].items.forEach(function(x,z){isl.s[z]=true});render()}
  else if(a==="iclr"){isl={i:-1,s:{}};render()}
  else if(a==="isms"||a==="itg"){var sl=[];if(isl.i===i)Object.keys(isl.s).forEach(function(z){if(isl.s[z])sl.push(+z)});send(i,a==="isms"?"sms":"tg",sl)}
}
ov.addEventListener("input",function(e){var t=e.target;if(t.classList&&t.classList.contains("yphi")){var i=+t.dataset.i;if(!Y.people[i])return;Y.people[i].phone=t.value;sv();var c=ov.querySelector('.yco[data-i="'+i+'"]');if(c)c.style.display=pOk(t.value)?"flex":"none"}});
ov.addEventListener("click",onClick);ls.addEventListener("click",onClick);dg.addEventListener("click",onClick);
})();


/* ===== Yangilash tugmasi: bir bosishda eng yangi versiyani yuklaydi ===== */
(function(){
var b=document.createElement("button");b.id="updBtn";b.type="button";b.setAttribute("aria-label","Ilovani yangilash");
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>';
var cl=document.querySelector(".bar .clr");if(cl&&cl.parentNode)cl.parentNode.insertBefore(b,cl.nextSibling);else{b.style.cssText="position:fixed;top:8px;right:8px;z-index:9998";document.body.appendChild(b)}
var busy=0;
b.addEventListener("click",function(){
  if(busy)return;busy=1;b.classList.add("sp");
  var t=document.createElement("div");t.style.cssText="position:fixed;left:50%;bottom:140px;transform:translateX(-50%);z-index:100003;background:#1f2937;color:#fff;padding:10px 16px;border-radius:14px;font:600 14px system-ui";t.textContent="Yangilanmoqda...";document.body.appendChild(t);
  var jobs=[];
  try{if("serviceWorker" in navigator)jobs.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.unregister()}))}))}catch(e){}
  try{if(window.caches)jobs.push(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}))}catch(e){}
  Promise.all(jobs.map(function(p){return p.catch(function(){})})).then(function(){
    var fs=["./","index.html","app.js","style.css","auth-sync.js","sw.js","manifest.webmanifest"];
    return Promise.all(fs.map(function(u){return fetch(u,{cache:"reload"}).catch(function(){})}))
  }).then(function(){try{localStorage.removeItem("__sync_sig")}catch(e){}setTimeout(function(){location.reload()},300)},function(){location.reload()});
});
})();


/* ===== Avtomatik yangilanish: GitHub'dagi yangi kod bosh ekrandagi ilovaga o‘zi keladi ===== */
(function(){
if(!/^https?:/.test(location.protocol))return;
var FS=["index.html","app.js","style.css","auth-sync.js"],KEY="__sync_sig",busy=0,last=0;
function hs(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h)+":"+s.length}
function full(){return Promise.all(FS.map(function(u){return fetch(u,{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.text()})})).then(function(t){return hs(t.join("\u0000"))})}
function sig(){return Promise.all(FS.map(function(u){return fetch(u,{method:"HEAD",cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return(r.headers.get("etag")||"")+"|"+(r.headers.get("last-modified")||"")+"|"+(r.headers.get("content-length")||"")})})).then(function(t){var s=t.join("#");if(s.replace(/[|#]/g,"")==="")return full();return"h"+hs(s)}).catch(function(){return full()})}
function clearAll(){var j=[];
  try{if("serviceWorker" in navigator)j.push(navigator.serviceWorker.getRegistrations().then(function(rs){return Promise.all(rs.map(function(r){return r.unregister()}))}))}catch(e){}
  try{if(window.caches)j.push(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))}))}catch(e){}
  return Promise.all(j.map(function(p){return p.catch(function(){})}))}
function check(){
  if(busy||Date.now()-last<20000)return;last=Date.now();busy=1;
  sig().then(function(n){
    var o=null;try{o=localStorage.getItem(KEY)}catch(e){}
    if(o===null){try{localStorage.setItem(KEY,n)}catch(e){}busy=0;return}
    if(o===n){busy=0;return}
    if(o.charAt(0)!=="h"&&n.charAt(0)==="h"){try{localStorage.setItem(KEY,n)}catch(e){}busy=0;return}
    var ar=0;try{ar=+localStorage.getItem("__sync_ar")||0}catch(e){}
    if(Date.now()-ar<600000){busy=0;return}
    try{localStorage.setItem("__sync_ar",String(Date.now()))}catch(e){}
    try{localStorage.setItem(KEY,n)}catch(e){}
    clearAll().then(function(){return Promise.all(FS.map(function(u){return fetch(u,{cache:"reload"}).catch(function(){})}))}).then(function(){location.reload()});
  }).catch(function(){busy=0});
}
setTimeout(check,8000);
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")check()});
window.addEventListener("focus",check);
window.addEventListener("online",check);
})();


/* ===== Sotildi (kg): avtomatik hisoblangan son bosilganda ustiga qo‘shish / ayirish mumkin ===== */
document.addEventListener("focusin",function(e){var el=e.target;
  if(el&&el.dataset&&el.dataset.f==="msold"&&el.value===""&&el.dataset.auto){el.value=el.dataset.auto;el.dataset.pre=el.dataset.auto;try{el.setSelectionRange(el.value.length,el.value.length)}catch(x){}}});
document.addEventListener("focusout",function(e){var el=e.target;
  if(el&&el.dataset&&el.dataset.f==="msold"){if(el.dataset.pre&&el.value===el.dataset.pre)el.value="";delete el.dataset.pre}});


/* ===== Mikrofon tugmasi: tepadagi qatorda, yangilash tugmasi yonida ===== */
(function(){
  var m=document.getElementById("vcBtn"),u=document.getElementById("updBtn");
  if(m&&u&&u.parentNode)u.parentNode.insertBefore(m,u.nextSibling);
  var s=document.createElement("style");
  s.textContent="#vcBtn{position:static!important;flex:none;width:44px!important;height:44px!important;margin-left:8px;font-size:20px!important;align-self:center;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 6px 16px -4px rgba(16,163,127,.7)!important}#vcPan{bottom:calc(env(safe-area-inset-bottom,0px) + 90px)!important}";
  document.head.appendChild(s);
})();


/* ===== Sozlamalar: Yengil rejim va Zaxira nusxa ===== */
(function(){
  var KEEP=function(k){return k.indexOf("__sync")===0||k.indexOf("firebase")===0||k.indexOf("__stub")===0};
  function $(i){return document.getElementById(i)}
  function lite(){try{var v=localStorage.getItem("__sync_lite");return v===null?document.documentElement.classList.contains("lite"):v==="1"}catch(e){return false}}
  function setLite(on){try{localStorage.setItem("__sync_lite",on?"1":"0")}catch(e){}document.documentElement.classList.toggle("lite",on)}
  function p2(n){return(n<10?"0":"")+n}
  function fdate(t){var d=new Date(t);return p2(d.getDate())+"."+p2(d.getMonth()+1)+"."+d.getFullYear()+" "+p2(d.getHours())+":"+p2(d.getMinutes())}
  function snapData(){var o={};Object.keys(localStorage).forEach(function(k){if(!KEEP(k))o[k]=localStorage.getItem(k)});return o}
  var st=document.createElement("style");
  st.textContent="#stgBtn{flex:none;width:44px;height:44px;margin-left:8px;border:0;border-radius:50%;font-size:20px;align-self:center;display:flex;align-items:center;justify-content:center;padding:0;background:linear-gradient(145deg,#64748b,#1e293b);color:#fff;box-shadow:0 6px 16px -4px rgba(100,116,139,.7)}"+
  "#stg{position:fixed;inset:0;z-index:100040;display:none;align-items:stretch;justify-content:center;background:rgba(2,6,16,.84);backdrop-filter:blur(6px)}#stg.on{display:flex}"+
  "#stg .w{width:100%;max-width:560px;display:flex;flex-direction:column;margin-top:max(env(safe-area-inset-top,0px),18px);border-radius:24px 24px 0 0;background:linear-gradient(180deg,#0c1530,#08171c 65%,#06101a);color:#eaf6ff;border-top:2px solid #19e6b0;overflow:auto}"+
  "#stg .h{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 8px}#stg h2{margin:0;font-size:22px;color:#fff}"+
  "#stg .x{border:1px solid #1f7f6d;background:#13243d;color:#8ff5d6;border-radius:12px;width:40px;height:40px;font-size:20px}"+
  "#stg .c{margin:10px 16px;padding:16px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(25,230,176,.35)}"+
  "#stg .r{display:flex;align-items:center;gap:12px}#stg .r div{flex:1}#stg .r b{display:block;font-size:17px}#stg .r span{display:block;color:#8ea6b4;font-size:13px;margin-top:3px;line-height:1.35}"+
  "#stg .sw{flex:none;width:54px;height:32px;border-radius:999px;border:0;background:#33425a;position:relative;padding:0}#stg .sw::after{content:'';position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:left .15s}#stg .sw.on{background:#19b98a}#stg .sw.on::after{left:25px}"+
  "#stg .bt{display:flex;gap:8px;margin-top:12px}#stg .bt button{flex:1;border:0;border-radius:12px;padding:13px 6px;font:700 15px system-ui;color:#fff}"+
  "#stg .b1{background:linear-gradient(135deg,#19b98a,#0b8a6a)}#stg .b2{background:linear-gradient(135deg,#ffa63d,#ff6a1a)}#stg .b2.c{background:#e5484d}"+
  "#stg .ms{margin:6px 16px 20px;min-height:20px;font-weight:700;font-size:14px;color:#5ef0c0}#stg .ms.e{color:#ff6b6b}";
  document.head.appendChild(st);
  var btn=document.createElement("button");btn.id="stgBtn";btn.type="button";btn.setAttribute("aria-label","Sozlamalar");btn.textContent="⚙️";
  var m=$("vcBtn")||$("updBtn");
  if(m&&m.parentNode)m.parentNode.insertBefore(btn,m.nextSibling);else{btn.style.cssText="position:fixed;top:8px;right:8px;z-index:9998";document.body.appendChild(btn)}
  var ov=document.createElement("div");ov.id="stg";document.body.appendChild(ov);
  var pend=null,msg="",err=false;
  function render(){
    var lb="";try{lb=localStorage.getItem("__sync_lastbackup")||""}catch(e){}
    ov.innerHTML='<div class="w"><div class="h"><h2>Sozlamalar</h2><button class="x" data-g="close" aria-label="Yopish">✕</button></div>'+
    '<div class="c"><div class="r"><div><b>⚡ Yengil rejim</b><span>Bezak animatsiyalarini o‘chiradi. Ilova tezroq ishlaydi, telefon kam qiziydi. Ma’lumotlarga ta’sir qilmaydi.</span></div><button class="sw'+(lite()?' on':'')+'" data-g="lite" aria-label="Yengil rejim"></button></div></div>'+
    '<div class="c"><div class="r"><div><b>💾 Zaxira nusxa</b><span>Hamma ma’lumotni faylga saqlaydi. Telefon almashsa yoki ma’lumot o‘chib ketsa, shu fayldan tiklaysiz.'+(lb?'<br>Oxirgi nusxa: '+lb:'<br>Hali nusxa olinmagan.')+'</span></div></div>'+
    '<div class="bt"><button class="b1" data-g="save">⬇️ Nusxa olish</button><button class="b2'+(pend?' c':'')+'" data-g="restore">'+(pend?'Ha, tiklash':'♻️ Tiklash')+'</button></div>'+
    '<input id="stgf" type="file" accept=".json,application/json" style="display:none"></div>'+
    '<div class="ms'+(err?' e':'')+'" id="stgm">'+msg+'</div></div>';
  }
  function say(t,e){msg=t;err=!!e;var el=$("stgm");if(el){el.textContent=t;el.className="ms"+(e?" e":"")}}
  async function saveFile(name,text){
    var blob=new Blob([text],{type:"application/json"});
    try{if(window.claude&&window.claude.use){var dl=await window.claude.use("downloads");if(dl){await dl.save({filename:name,data:blob});return true}}}catch(e){if(e&&e.code==="declined")return false}
    try{var f=new File([blob],name,{type:"application/json"});
      if(("ontouchstart" in window)&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return true}}catch(e){if(e&&e.name==="AbortError")return false}
    var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){try{URL.revokeObjectURL(a.href)}catch(e){}a.remove()},4000);return true}
  async function doSave(){
    var d=snapData(),n=Object.keys(d).length,now=new Date();
    var txt=JSON.stringify({app:"gusht-hisobi",v:1,t:now.toISOString(),data:d});
    var name="gusht-hisobi-"+now.getFullYear()+"-"+p2(now.getMonth()+1)+"-"+p2(now.getDate())+".json";
    var ok=await saveFile(name,txt);
    if(ok){try{localStorage.setItem("__sync_lastbackup",fdate(now))}catch(e){}render();say("✓ Nusxa tayyor ("+n+" ta bo‘lim, "+Math.max(1,Math.round(txt.length/1024))+" KB). Faylni xavfsiz joyda saqlang.")}
    else say("Nusxa olish bekor qilindi",true)}
  function doRestore(file){
    var fr=new FileReader();
    fr.onload=function(){var j=null;try{j=JSON.parse(fr.result)}catch(e){}
      if(!j||j.app!=="gusht-hisobi"||!j.data||typeof j.data!=="object"){pend=null;render();say("Bu fayl Go‘sht hisobi nusxasi emas",true);return}
      pend={data:j.data,t:j.t};render();say("Nusxa sanasi: "+(j.t?fdate(j.t):"noma’lum")+" · "+Object.keys(j.data).length+" ta bo‘lim. Hozirgi ma’lumot almashadi. Tasdiqlash uchun «Ha, tiklash» ni bosing.")};
    fr.onerror=function(){say("Faylni o‘qib bo‘lmadi",true)};fr.readAsText(file)}
  function applyRestore(){
    var d=pend.data;pend=null;
    Object.keys(localStorage).filter(function(k){return!KEEP(k)}).forEach(function(k){localStorage.removeItem(k)});
    Object.keys(d).forEach(function(k){if(!KEEP(k)&&typeof d[k]==="string")localStorage.setItem(k,d[k])});
    try{sessionStorage.__sync_pinskip="1"}catch(e){}
    say("✓ Tiklandi. Ilova qayta ochilmoqda…");setTimeout(function(){location.reload()},700)}
  btn.addEventListener("click",function(){pend=null;msg="";err=false;render();ov.classList.add("on")});
  ov.addEventListener("click",function(e){
    var t=e.target.closest?e.target.closest("[data-g]"):null;if(!t){if(e.target===ov)ov.classList.remove("on");return}
    var a=t.dataset.g;
    if(a==="close")ov.classList.remove("on");
    else if(a==="lite"){setLite(!lite());render();say(lite()?"Yengil rejim yoqildi":"Yengil rejim o‘chirildi")}
    else if(a==="save")doSave();
    else if(a==="restore"){if(pend)applyRestore();else{var f=$("stgf");f.value="";f.onchange=function(){if(f.files&&f.files[0])doRestore(f.files[0])};f.click()}}});
})();
