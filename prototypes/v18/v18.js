/* TrainerTwin v18. Conversations in cards are written examples; coaches, quotes and numbers are real. */
const RMO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const Q=(s,r=document)=>r.querySelector(s),QA=(s,r=document)=>[...r.querySelectorAll(s)];
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const cl=x=>Math.max(0,Math.min(1,x)),wait=ms=>new Promise(r=>setTimeout(r,ms));
const seen=new WeakMap();
const watch=(el,m="0px")=>{seen.set(el,false);new IntersectionObserver(([e])=>seen.set(el,e.isIntersecting),{rootMargin:m}).observe(el)};
const until=el=>new Promise(r=>{const t=()=>seen.get(el)&&!document.hidden?r():setTimeout(t,200);t()});
const fit=c=>{const k=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==(w*k|0)||c.height!==(h*k|0)){c.width=w*k|0;c.height=h*k|0}const x=c.getContext("2d");x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);return[x,w,h]};
const wave=(c,t,a,col)=>{const[x,w,h]=fit(c);if(!w)return;c._a=(c._a??.15)+(a-(c._a??.15))*(RMO?1:.1);x.fillStyle=col;const N=Math.max(2,Math.floor(w/9));for(let i=0;i<N;i++){const d=Math.pow(1-Math.abs(i/(N-1)-.5)*2,.7),v=Math.abs(Math.sin(t*5.1+i*.8)*Math.sin(t*2.7+i*.31)),H=3+v*d*c._a*(h-6);x.globalAlpha=.3+.7*d;x.beginPath();x.roundRect(i*9+2,h/2-H/2,4,H,2);x.fill()}x.globalAlpha=1};

/* ---------- the dot field: the twin's two rings and the role-play's two halves, drawn in dots ---------- */
const TWC=[212,80,30],RPC=[44,79,208];
const shapeTw=(x,y)=>{const a=Math.hypot(x+.57,y),b=Math.hypot(x-.57,y);return Math.max(Math.exp(-(((a-1)/.11)**2)),Math.exp(-(((b-1)/.11)**2)),b<1?.3:0)};
const shapeRp=(x,y)=>{const a=Math.hypot(x+.29,y),b=Math.hypot(x-.29,y);return Math.max(x<-.29&&a<1?.95:0,x>.29?Math.exp(-(((b-1)/.11)**2)):0,Math.abs(x-.29)<.06&&Math.abs(y)<1?.9:0,Math.abs(x+.29)<.05&&Math.abs(y)<1?.95:0)};
const dotField=(cv,o)=>{let m=o.m?o.m():0,am=0,vis=false,raf=0;const G=o.gap||11;
 const d=ms=>{raf=0;const[x,w,h]=fit(cv);if(!w)return;const t=RMO?2:ms/1000;m+=((o.m?o.m():0)-m)*(RMO?1:.05);am+=((o.amp?o.amp():0)-am)*.08;
  const R=o.R(w,h),[cx,cy]=o.c(w,h),col=TWC.map((v,i)=>Math.round(v+(RPC[i]-v)*m)),cols=Math.ceil(w/G)+1,rows=Math.ceil(h/G)+1,ox=(w-(cols-1)*G)/2,oy=(h-(rows-1)*G)/2,base=o.base||"#d9d7d1";
  x.fillStyle=base;x.beginPath();const hot=[];
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const px=ox+i*G,py=oy+j*G,ux=(px-cx)/R,uy=(py-cy)/R,dd=Math.hypot(ux,uy);let v=0;if(dd<2.4){v=(m<.999?shapeTw(ux,uy)*(1-m):0)+(m>.001?shapeRp(ux,uy)*m:0);v*=.86+.14*Math.sin(t*1.4+ux*2.2+uy*1.7)}
   if(am>.01&&dd<2.3){const rp=Math.max(0,Math.sin(dd*5-t*6))*Math.exp(-dd*.55)*am*.5;v=Math.max(v,rp)}
   if(v>.06)hot.push(px,py,v);else{x.moveTo(px+1,py);x.arc(px,py,1,0,7)}}
  x.fill();x.fillStyle=`rgb(${col})`;for(let k=0;k<hot.length;k+=3){const v=Math.min(1,hot[k+2]);x.globalAlpha=.25+.75*v;x.beginPath();x.arc(hot[k],hot[k+1],1+v*(G*.36),0,7);x.fill()}x.globalAlpha=1;
  if(vis&&!document.hidden&&!RMO)raf=requestAnimationFrame(d)},go=()=>{if((vis||RMO)&&!raf)raf=requestAnimationFrame(d)};
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;go()},{rootMargin:"60px"}).observe(cv);document.addEventListener("visibilitychange",go);addEventListener("resize",go)};

/* ---------- header: a dot under the section you're in ---------- */
{const links=QA(".nl a");const chk=()=>{const y=innerHeight*.45;let on="";links.forEach(a=>{const r=document.getElementById(a.dataset.s).getBoundingClientRect();if(r.top<y&&r.bottom>y)on=a.dataset.s});links.forEach(a=>a.classList.toggle("on",a.dataset.s===on))};addEventListener("scroll",chk,{passive:true});chk()}

/* ---------- 1. hero: one call at a time; the dots listen ---------- */
const hero={k:"tw",amp:0};
{const box=Q("#call"),cv=Q("#dHero"),ic=Q("#cIc"),ti=Q("#cTitle"),sub=Q("#cSub"),tm=Q("#cTime"),A=Q("#cA"),B=Q("#cB");watch(box);
 dotField(cv,{m:()=>hero.k==="rp"?1:0,amp:()=>hero.amp,R:(w,h)=>Math.min(w*.22,h*.24),c:(w,h)=>[w/2,h*.36]});
 const S=[
 {k:"tw",t:"Calling your twin",s:"Sales coaching",a:["A salesperson","They loved the proposal, then nothing for nine days."],b:["Your twin","Don’t ask if they’ve decided. Ask what changed on their side since you spoke."]},
 {k:"rp",t:"Role-play · Daniel, a buyer",s:"The discount request",a:["Daniel","We like it. But the other agency came in fifteen percent lower."],b:["A salesperson","Before we talk numbers, what are you comparing us on?"]},
 {k:"tw",t:"Calling your twin",s:"Interview coaching",a:["A candidate","My system design round is tomorrow and I’m blanking."],b:["Your twin","Don’t learn anything new tonight. Pick one system you’ve built and name its first bottleneck."]},
 {k:"rp",t:"Role-play · Meera, a hiring manager",s:"“Tell me about a failure”",a:["Meera","Tell me about a time something you owned failed."],b:["A candidate","Our launch slipped two weeks. Here’s what I changed in how I plan."]}];
 let t0=performance.now();
 const set=s=>{hero.k=s.k;box.classList.toggle("rp",s.k==="rp");ic.className="ic big "+s.k;ti.textContent=s.t;sub.textContent=s.s};
 const say=async(el,[w,x])=>{el.querySelector("small").textContent=w;const sp=el.querySelector("span"),ws=x.split(" ");el.classList.remove("off");if(RMO){sp.textContent=x;return}hero.amp=1;for(let i=1;i<=ws.length;i++){sp.textContent=ws.slice(0,i).join(" ");await wait(150)}hero.amp=0};
 setInterval(()=>{const s=Math.floor((performance.now()-t0)/1000);tm.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")},500);
 if(RMO){set(S[0]);[A,B].forEach((e,i)=>{const l=i?S[0].b:S[0].a;e.querySelector("small").textContent=l[0];e.querySelector("span").textContent=l[1];e.classList.remove("off")})}
 else(async()=>{let i=0;for(;;){const s=S[i++%S.length];await until(box);A.classList.add("off");B.classList.add("off");await wait(380);set(s);A.querySelector("span").textContent="";B.querySelector("span").textContent="";t0=performance.now();await wait(600);await say(A,s.a);await wait(700);await say(B,s.b);await wait(3200)}})()}

/* ---------- 2. the two things ---------- */
QA(".t2 .dots").forEach(cv=>{const k=cv.dataset.shape;dotField(cv,{m:()=>k==="rp"?1:0,R:(w,h)=>Math.min(w*.15,h*.15),c:(w,h)=>[w/2,h*.23],gap:12})});

/* ---------- 3–4. stories ---------- */
const TOP=(ic,b,s,tm)=>`<div class="top">${ic?`<i class="ic ${ic}"></i>`:""}<b>${b}</b><span>${s||""}</span>${tm?`<span class="tm">${tm}</span>`:""}</div>`;
const STORY={
tw:[
 ["They ask, out loud.","Your clients call your twin when they’re stuck: before a call, after one went wrong, at eleven at night.",
  `${TOP("tw","Calling your twin","Sales coaching","0:14")}<canvas class="w"></canvas><div class="say"><small>A salesperson</small><p>They loved the proposal, then nothing for nine days.</p></div><p class="ex">Example conversation</p>`],
 ["It answers the way you would.","Only from your courses, videos and books. In your words, and in your voice.",
  `${TOP("tw","Calling your twin","Sales coaching","0:31")}<canvas class="w"></canvas><div class="say k"><small>Your twin</small><p>Don’t ask if they’ve decided. Ask what changed on their side since you spoke.</p></div><p class="src"><i></i>From your course · Follow-ups, lesson 4</p>`],
 ["You hear it first.","Before anyone else, you call it and mark each answer. We fix anything that feels off.",
  `${TOP("tw","You, calling your own twin","Only you can hear this")}<div class="say k"><small>Your twin said</small><p>Then give them an easy way to say no. People answer when no is allowed.</p></div><div class="score"><em>89%</em><span>of turns felt like you</span></div><div class="yn"><i class="on">Feels like me</i><i>Feels off</i></div>`],
 ["What it can’t answer comes to you.","It says so, and sends the question to you. It never makes things up.",
  `${TOP("tw","Calling your twin","Sales coaching","1:02")}<div class="say"><small>A salesperson</small><p>Can you check this contract clause for me?</p></div><div class="say k"><small>Your twin</small><p>That’s outside what your coach has taught me, so I’ve sent it to them.</p></div><div class="sent"><b>Sent to you</b><span>1 new question</span></div>`]],
rp:[
 ["You pick who they face.","A buyer, an interviewer, a difficult colleague. Scenarios from your playbook, each with something they won’t say.",
  `${TOP("rp","Choose a role-play","From your playbook")}<div class="pk"><div class="on"><span class="av">D</span><b>Daniel, a buyer</b><small>Objections after the presentation</small></div><div><span class="av">M</span><b>Meera, a hiring manager</b><small>“Tell me about a failure”</small></div></div><p class="hid"><b>Only Daniel knows</b>He already has approval for your price. He wants to see if you’ll fold.</p>`],
 ["They say it out loud.","To someone who pushes back. Getting it wrong here costs nothing.",
  `${TOP("rp","Daniel, a buyer","The discount request","1:42")}<canvas class="w"></canvas><div class="say k"><small>Daniel</small><p>We like it. But the other agency came in fifteen percent lower.</p></div><div class="say"><small>Your learner</small><p>I could probably take ten percent off.</p></div>`],
 ["Then a debrief, in your method.","Not a generic score. What they did, what they missed, and the one thing to try next time.",
  `${TOP("rp","Debrief","The discount request")}<div class="score"><em>2 of 3</em><span>moves from your method</span></div><div class="rows"><div><span class="tag g">Met</span><span>Stayed calm when the price was questioned</span></div><div><span class="tag a">Partly</span><span>Asked about the other quote, but late</span></div><div><span class="tag r">Missed</span><span>Offered ten percent before asking one question</span></div></div><p class="note"><small>Your twin</small>Next time, find out what he’s comparing first.</p>`],
 ["You see where they’re stuck.","What they practised and what they ask most, so your next session starts where they are.",
  `${TOP("rp","Your learners","This week")}<div class="bars"><div style="--w:92%">Holding the price<span>18</span></div><div style="--w:70%">Following up after silence<span>14</span></div><div style="--w:46%">Opening a cold call<span>9</span></div><div style="--w:18%">Asked for you<span>3</span></div></div><p class="ex">Example. You see every conversation, too.</p>`]]};
const stories=QA(".story").map(sec=>{const k=sec.dataset.k,steps=STORY[k],ol=Q(".steps",sec),card=Q(".st-card",sec),cv=Q(".st-stage>.dots",sec);
 const H=steps.map(([h,p],i)=>{const li=E("li"),pp=E("p"),sp=E("span","",p);pp.append(sp);li.append(E("span","n",i+1),E("h3","",h),pp);ol.append(li);return li});
 const L=steps.map(s=>{const d=E("div","lay");d.innerHTML=s[2];card.append(d);return d});
 card.setAttribute("role","img");card.setAttribute("aria-label",steps.map(s=>s[0]).join(" "));
 const st={sec,k,H,L,at:-1,amp:0};watch(sec,"100px");dotField(cv,{m:()=>k==="rp"?1:0,amp:()=>st.amp,R:(w,h)=>Math.min(w*.31,h*.4),c:(w,h)=>[w/2,h/2]});return st});
const upStories=()=>stories.forEach(st=>{const r=st.sec.getBoundingClientRect(),p=cl(-r.top/Math.max(1,r.height-innerHeight)),n=st.L.length,at=Math.min(n-1,Math.floor(p*n*.9999));if(at!==st.at){st.at=at;st.H.forEach((h,i)=>h.classList.toggle("on",i===at));st.L.forEach((l,i)=>l.classList.toggle("on",i===at))}});
addEventListener("scroll",upStories,{passive:true});addEventListener("resize",upStories);upStories();
{const tick=m=>{stories.forEach(st=>{if(!seen.get(st.sec))return;const w=st.L[st.at]?.querySelector("canvas.w");if(w){wave(w,m/1000,RMO?.5:.95,st.k==="tw"?"#d4501e":"#2c4fd0");st.amp=.8}else st.amp=0});if(!RMO)requestAnimationFrame(tick)};requestAnimationFrame(tick)}

/* ---------- 5. seven days ---------- */
{const c=Q("#cal7");new IntersectionObserver(([e],o)=>{if(e.isIntersecting){c.classList.add("seen");o.disconnect()}},{threshold:.4}).observe(c)}

/* ---------- 7. fields ---------- */
{const fg=Q("#fg");(window.FIELDS||[]).forEach((f,i)=>{const r=f.needs.find(n=>n.m==="role"),c=E("article","fc");c.innerHTML=`<span class="fn"><span>0${i+1}</span></span><h3>${f.label}</h3><p>For ${f.who.toLowerCase().replace("l&d","L&D")}, and their ${f.learners}.</p><div class="ask"><p class="q1"><i class="ic tw"></i><span><small>They ask your twin</small>“${f.asks[0]}”</span></p><p class="q1"><i class="ic rp"></i><span><small>They practise with</small>${r.p}: ${r.t.replace(/[“”]/g,"")}</span></p></div>`;fg.append(c)});
 const y=E("article","fc you");y.innerHTML=`<span class="fn"><span>Yours?</span></span><h3>Teach something else?</h3><p>If people practise it by talking, they can practise it with your twin.</p><a class="b inv" href="#book">Book a call</a>`;
 /* six fields fill two rows; the seventh would sit alone, so it replaces nothing and goes below as a line */
 const more=E("p","p");more.style.cssText="margin-top:22px";more.innerHTML='Teach something else? If people practise it by talking, they can practise it with your twin. <a href="#book">Book a call</a>.';fg.after(more)}

/* ---------- 8. coaches ---------- */
const PEOPLE={};(window.FIELDS||[]).forEach(f=>f.coaches.forEach(c=>PEOPLE[c.n]=c));
const IMG={"Olga Sinenko":"olga-sinenko","Flo Akinbiyi":"flo-akinbiyi","Shehzad Mukadam":"shehzad-mukadam","Marcus Cauchi":"marcus-cauchi","Bevan Broadbent":"bevan-broadbent","Clive Miller":"clive-miller","Vasanth Bhat":"vasanth-bhat","Prathosh A P":"prathosh-a-p","Jameel":"jameel","Natalie Serebrennik":"natalie-serebrennik","Gopal RajGuru":"gopal-rajguru","Antoni Lacinai":"antoni-lacinai","Seán Weafer":"sean-weafer","Daniele Ponzo":"daniele-ponzo","Tony Latimer":"tony-latimer","Darren Mitchell":"darren-mitchell","Aishwarya Naresh Reganti":"aishwarya-reganti"};
const ROLE={"Aishwarya Naresh Reganti":"Founder and CEO, LevelUp Labs","Prathosh A P":"ML professor, IISc","Flo Akinbiyi":"Communication coach","Shehzad Mukadam":"Sales trainer","Bevan Broadbent":"Founder coach","Clive Miller":"Complex B2B sales coach","Antoni Lacinai":"Communication coach","Daniele Ponzo":"English coach for IT professionals","Darren Mitchell":"Sales leadership coach","Tony Latimer":"Leadership coach","Seán Weafer":"Sales and leadership mentor"};
const LIVE=new Set(["Olga Sinenko","Vasanth Bhat"]);
{const map=Q("#map"),mc=Q("canvas",map),ctry=Q("#ctry"),C=[["UAE",55.3,25.2,["Olga Sinenko","Flo Akinbiyi","Shehzad Mukadam"]],["UK",-.1,51.5,["Marcus Cauchi","Bevan Broadbent","Clive Miller"]],["India",77.6,13,["Vasanth Bhat","Prathosh A P"]],["Canada",-79.4,43.7,["Jameel","Natalie Serebrennik"]],["Switzerland",8.5,47.3,["Gopal RajGuru"]],["Sweden",18,59.3,["Antoni Lacinai"]],["Ireland",-6.3,53.3,["Seán Weafer"]],["Italy",12.5,41.9,["Daniele Ponzo"]],["Singapore",103.8,1.3,["Tony Latimer"]],["Australia",145,-37.8,["Darren Mitchell"]],["US",-98,38,["Aishwarya Naresh Reganti"]]];
 const pins=C.map(([n,lo,la],i)=>{const s=E("span");s.style.cssText=`left:${((lo+128)/2.2+.5)/131*100}%;top:${((72-la)/2.2+.5)/55*100}%;--d:${i*.27}s`;s.title=n;map.append(s);return s});
 const cells=C.map(([n,,,ps])=>{const d=E("div"),u=E("ul");d.append(E("h3","",n),u);ps.forEach(p=>{const li=E("li"),im=E("img");im.src="img/"+IMG[p]+".jpg";im.alt="";im.width=40;im.height=40;im.loading="lazy";const r=(PEOPLE[p]&&PEOPLE[p].r||ROLE[p]||"").replace(/, [A-Z][\w ]+$/,"");const nb=E("b","",p);if(LIVE.has(p))nb.append(E("span","live-t","Live"));li.append(im,nb,E("small","",r));u.append(li)});ctry.append(d);return d});
 const P0=[(77.6+128)/2.2,(72-13)/2.2];let T=RMO?99:0,last=0;
 const dr=()=>{const[x,w]=fit(mc),u=w/131,fr=T*62;x.fillStyle="#d3d2cd";for(let i=0;i<LAND.length;i+=2){const dd=Math.hypot(LAND[i]-P0[0],LAND[i+1]-P0[1]),g=cl((fr-dd)/9);if(!g)continue;x.globalAlpha=g;x.beginPath();x.arc((LAND[i]+.5)*u,(LAND[i+1]+.5)*u,u*(.3+.2*Math.sin(Math.PI*g)),0,7);x.fill()}x.globalAlpha=1;pins.forEach((e,i)=>e.classList.toggle("on",T>1.6+i*.12));cells.forEach((e,i)=>e.classList.toggle("on",T>1.6+i*.12))};
 const step=m=>{T+=Math.max(0,Math.min(.05,(m-last)/1000));last=m;dr();if(T<4.5)requestAnimationFrame(step)};
 dr();addEventListener("resize",dr);if(!RMO)new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();last=performance.now();requestAnimationFrame(step)}},{threshold:.2}).observe(map)}


/* ---------- 10. booking ---------- */
{const pk=Q("#pick"),t0=new Date();t0.setHours(0,0,0,0);let mon=new Date(t0.getFullYear(),t0.getMonth(),1),day=null,slot=null;
 const free=d=>d>t0&&d.getDay()%6&&(d-t0)/864e5<45,D=d=>d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),T=d=>d.toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"});
 const slots=d=>[10,11,12,14,15,16,17].map(h=>{const s=new Date(d);s.setHours(h,0,0,0);return s});
 const zone=(Intl.DateTimeFormat().resolvedOptions().timeZone||"Asia/Kolkata").split("/").pop().replace(/_/g," ").replace("Calcutta","Kolkata");
 while(![...Array(31)].some((_,i)=>{const d=new Date(mon.getFullYear(),mon.getMonth(),i+1);return d.getMonth()===mon.getMonth()&&free(d)}))mon=new Date(mon.getFullYear(),mon.getMonth()+1,1);
 const ar=(x,l,f,dis)=>{const b=E("button","ar",x);b.type="button";b.setAttribute("aria-label",l);b.disabled=dis;b.onclick=f;return b};
 const draw=()=>{pk.replaceChildren();const h=E("header"),nv=E("div"),g=E("div","gr"),sl=E("div","sl");
  const mv=k=>()=>{mon=new Date(mon.getFullYear(),mon.getMonth()+k,1);day=null;slot=null;draw()};
  nv.append(ar("‹","Previous month",mv(-1),mon<=new Date(t0.getFullYear(),t0.getMonth(),1)),ar("›","Next month",mv(1),mon>=new Date(t0.getFullYear(),t0.getMonth()+1,1)));
  h.append(E("b","","Select a date and time"),nv);
  const mh=E("b","",mon.toLocaleDateString("en-GB",{month:"long",year:"numeric"}));mh.style.cssText="grid-column:1/-1;font-weight:500;padding-bottom:10px";g.append(mh);
  "Mon Tue Wed Thu Fri Sat Sun".split(" ").forEach(x=>g.append(E("small","",x)));for(let i=(mon.getDay()+6)%7;i--;)g.append(E("span"));
  const n=new Date(mon.getFullYear(),mon.getMonth()+1,0).getDate(),all=[...Array(n)].map((_,i)=>new Date(mon.getFullYear(),mon.getMonth(),i+1));if(!day)day=all.find(free);
  all.forEach(d=>{const b=E("button","",d.getDate());b.type="button";b.disabled=!free(d);b.setAttribute("aria-label",D(d));b.setAttribute("aria-pressed",!!day&&+d===+day);b.onclick=()=>{day=d;slot=null;draw();Q(".gr [aria-pressed=true]",pk).focus({preventScroll:true})};g.append(b)});
  sl.append(E("b","",D(day)));slots(day).forEach(s=>{if(slot&&+s===+slot){const row=E("div");row.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:6px";const a=E("button","",T(s));a.type="button";a.setAttribute("aria-pressed","true");a.onclick=()=>{slot=null;draw()};const nx=E("button","go2","Next");nx.type="button";nx.onclick=done;row.append(a,nx);sl.append(row)}else{const b=E("button","",T(s));b.type="button";b.setAttribute("aria-label",D(s)+", "+T(s));b.onclick=()=>{slot=s;draw();Q(".sl .go2",pk).focus({preventScroll:true})};sl.append(b)}});
  pk.append(h,g,sl,E("p","z","Times shown in "+zone))};
 const done=()=>{pk.replaceChildren();const d=E("div","done"),bk=E("button","","Pick another time");bk.type="button";bk.onclick=()=>{slot=null;draw()};d.append(E("h3","","See you then."),E("p","",D(slot)+", "+T(slot)+". 30 minutes, video call."),E("p","","This is a prototype, so nothing was sent."),bk);pk.append(d)};
 draw()}

/* ---------- 9. questions ---------- */
{const qa=Q("#qa");const F=[["Is it really ready in 7 days?","Yes, for your first version. We build it from work you’ve already made public, and you check it before anyone else sees it."],...(window.FAQ||[])];F.forEach(([q,a])=>{const d=E("div");d.append(E("dt","",q),E("dd","",a));qa.append(d)})}

/* ---------- 11. team ---------- */
{const cr=Q("#crew"),LI='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2zM8 19H5V9.5h3zM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5zM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.8 13 12.8 14.3V19h-3V9.5h2.9v1.3a3.1 3.1 0 0 1 2.8-1.5c3 0 3.5 2 3.5 4.5z"/></svg>';
 (window.TEAM||[]).forEach(t=>{const li=E("li"),a=E(t[4]?"a":"div");if(t[4]){a.href="https://www.linkedin.com/in/"+t[4]+"/";a.target="_blank";a.rel="noopener";a.setAttribute("aria-label",t[0]+" on LinkedIn")}a.append(E("b","",t[0]),E("span","",t[1]),E("span","",t[2]));if(t[4])a.insertAdjacentHTML("beforeend",LI);li.append(a);cr.append(li)})}

/* ---------- 12. footer: the rings, large, in the dark ---------- */
dotField(Q("#dEnd"),{m:()=>0,R:(w,h)=>w>900?Math.min(w*.11,h*.27):Math.min(w*.17,70),c:(w,h)=>[w>900?w*.78:w*.5,w>900?h*.42:118],base:"#26282d",gap:13});
