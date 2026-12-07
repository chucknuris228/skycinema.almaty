var WA="77477938738",S=SND,rot=0,vel=.08,drag=false,lx=0,windN=null,rainN=null;
window.ambient=function(A,out){[130.8,164.8,196,246.9].forEach(function(f,i){var o=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type="sine";o.frequency.value=f;g.gain.value=.012;l.frequency.value=.06+i*.03;lg.gain.value=.011;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(out);o.start();l.start()})};
/* 360 cylinder of panels */
var imgs=["list","screen","kids","promo","online","lobby","tree","host","boss","cotton","staff","host2"],cyl=$("#cyl"),N=imgs.length,R=Math.max(520,innerWidth*.45);
if(innerWidth<760)R=380;
imgs.forEach(function(s,i){var d=document.createElement("div");d.className="pn";d.style.transform="rotateY("+(i*360/N)+"deg) translateZ("+(-R)+"px)";d.innerHTML='<img src="img/'+s+'.webp" alt="">';cyl.appendChild(d)});
(function sp(){if(!drag)rot+=vel;cyl.style.transform="rotateX(6deg) rotateY("+rot+"deg)";requestAnimationFrame(sp)})();
var dm=$(".dome");dm.addEventListener("pointerdown",function(e){if(e.target.closest("button"))return;drag=true;lx=e.clientX});addEventListener("pointerup",function(){drag=false});
dm.addEventListener("pointermove",function(e){if(!drag)return;var dx=e.clientX-lx;lx=e.clientX;rot+=dx*.2;vel=Math.max(-.6,Math.min(.6,dx*.02))||.08});
/* effects */
var fx=$("#fx");
function wind(){for(var i=0;i<26;i++)(function(i){setTimeout(function(){var b=document.createElement("b");b.style.top=Math.random()*100+"%";b.style.animationDuration=(.5+Math.random()*.6)+"s";fx.appendChild(b);setTimeout(function(){b.remove()},1200)},i*60)})(i);
 if(S.on){var A=S.ctx,s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=S.noiseBuf(3);f.type="bandpass";f.frequency.setValueAtTime(300,A.currentTime);f.frequency.linearRampToValueAtTime(1200,A.currentTime+1.2);f.frequency.linearRampToValueAtTime(400,A.currentTime+2.6);g.gain.setValueAtTime(0,A.currentTime);g.gain.linearRampToValueAtTime(.35,A.currentTime+.6);g.gain.linearRampToValueAtTime(0,A.currentTime+2.8);s.connect(f);f.connect(g);g.connect(S.out);s.start()}vel=.6;setTimeout(function(){vel=.08},2500)}
function rain(){for(var i=0;i<140;i++)(function(i){setTimeout(function(){var d=document.createElement("i");d.style.left=Math.random()*100+"%";d.style.animationDuration=(.4+Math.random()*.4)+"s";fx.appendChild(d);setTimeout(function(){d.remove()},900)},i*18)})(i);
 if(S.on){for(var k=0;k<40;k++)S.noise(.04,"highpass",4000+Math.random()*3000,.05,1,k*.065);S.noise(2.6,"lowpass",900,.12)}}
function move(){dm.classList.remove("move");void dm.offsetWidth;dm.classList.add("move");if(S.on){S.tone(45,2.2,"sine",.3);S.noise(2,"lowpass",120,.2)}if(navigator.vibrate)navigator.vibrate([60,40,60,40,60])}
$$(".eff button").forEach(function(b){b.onclick=function(){({wind:wind,rain:rain,move:move})[b.dataset.e]()}});
/* live promo badges */
function badges(){var d=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Almaty"})),m=d.getMonth(),dd=d.getDate(),wd=d.getDay(),h=d.getHours();
 var on21=m==11&&(dd==8||dd==9),past=m==11&&dd>9;$("#b21").textContent=on21?T("● СЕГОДНЯ ДЕЙСТВУЕТ","● БҮГІН ЖҮРІП ТҰР"):past?T("Акция завершена","Акция аяқталды"):T("8–9 декабря","8–9 желтоқсан");$("#b21").classList.toggle("on",on21);
 var mb=wd>=1&&wd<=5&&h>=10&&h<13;$("#bmb").textContent=mb?T("● СЕЙЧАС ДЕЙСТВУЕТ","● ҚАЗІР ЖҮРІП ТҰР"):T("Пн–Пт 10:00–13:00","Дс–Жм 10:00–13:00");$("#bmb").classList.toggle("on",mb);window._on21=on21}
badges();setInterval(badges,60000);
/* ticket */
var n=2;function upd(){$("#n").textContent=n;$("#adm").textContent=n;var free=window._on21?Math.floor(n/3):0;$("#calc").textContent=free?T("🎁 По акции 2+1: "+free+" бесплатн. билет(а)","🎁 2+1 акциясы: "+free+" тегін билет"):""}
$("#up").onclick=function(){n=Math.min(30,n+1);upd();S.tone(880,.05,"sine",.05)};$("#dn").onclick=function(){n=Math.max(1,n-1);upd()};$("#d").valueAsDate=new Date();upd();window.onLang=function(){badges();upd()};
$("#go").onclick=function(){book(WA,["Здравствуйте! Хочу забронировать SKY CINEMA 360° ⭐","Билетов: "+n,"Дата: "+($("#d").value||"—")+", "+$("#t").value,window._on21?"По акции 2+1":""]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
