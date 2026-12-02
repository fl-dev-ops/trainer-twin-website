/* v18 page script. Real coaches, team and quotes; conversations are written examples. */
(()=>{
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const RMO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- coaches: moving row (faces live only here) ---------- */
const CO=[["Vasanth Bhat","Staff engineer and tech career coach, India","vasanth-bhat"],["Olga Sinenko","Real-estate sales coach, UAE","olga-sinenko"],["Aishwarya Naresh Reganti","Founder and CEO, LevelUp Labs, US","aishwarya-reganti"],["Prathosh A P","ML professor, IISc, India","prathosh-a-p"],["Jameel","Demand planning interview coach, Canada","jameel"],["Antoni Lacinai","Keynote speaker and communication coach, Sweden","antoni-lacinai"],["Daniele Ponzo","English coach for IT professionals, Italy","daniele-ponzo"],["Darren Mitchell","Sales leadership coach, Australia","darren-mitchell"],["Tony Latimer","CEO and leadership coach, Singapore","tony-latimer"],["Marcus Cauchi","Sales prospecting coach, UK","marcus-cauchi"],["Bevan Broadbent","Founder coach, UK","bevan-broadbent"],["Flo Akinbiyi","Communication coach and TEDx speaker, UAE","flo-akinbiyi"],["Gopal RajGuru","Sales and negotiation coach, Switzerland","gopal-rajguru"],["Seán Weafer","Sales and leadership mentor, Ireland","sean-weafer"],["Clive Miller","Complex B2B sales coach, UK","clive-miller"],["Shehzad Mukadam","Sales trainer, UAE","shehzad-mukadam"],["Natalie Serebrennik","Career and executive presence coach, Canada","natalie-serebrennik"]];
{const T=Q("#strip");[0,1].forEach(k=>{const g=E("div","grp");if(k)g.setAttribute("aria-hidden","true");CO.forEach(([n,r,p])=>{const c=E("div","coach"),i=new Image();i.src=`img/${p}.jpg`;i.alt="";i.loading="lazy";i.width=56;i.height=56;c.append(i,E("b","",n),E("small","",r));g.append(c)});T.append(g)})}

/* ---------- world map: land spreads out from India, then pins pop in ---------- */
{const box=Q("#map"),cv=box.querySelector("canvas"),PLACES=[["Australia",145,-37.8],["Canada",-79.4,43.7],["India",77.6,13],["Ireland",-6.3,53.3],["Italy",12.5,41.9],["Singapore",103.8,1.3],["Sweden",18,59.3],["Switzerland",8.5,47.3],["UAE",55.3,25.2],["UK",-.1,51.5],["US",-98,38]];
 const pins=PLACES.map(([n,lo,la])=>{const s=E("span","pin");s.title=n;s.style.left=((lo+128)/2.2+.5)/131*100+"%";s.style.top=((72-la)/2.2+.5)/55*100+"%";box.append(s);return s});
 const O=[(77.6+128)/2.2,(72-13)/2.2];let T=RMO?99:0;
 const draw=()=>{const k=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==(w*k|0)){cv.width=w*k|0;cv.height=h*k|0}const x=cv.getContext("2d");x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);const u=w/131,fr=T*62;x.fillStyle="#d3cdc2";
  for(let i=0;i<LAND.length;i+=2){const d=Math.hypot(LAND[i]-O[0],LAND[i+1]-O[1]),g=Math.max(0,Math.min(1,(fr-d)/9));if(!g)continue;x.globalAlpha=g;x.beginPath();x.arc((LAND[i]+.5)*u,(LAND[i+1]+.5)*u,u*(.3+.2*Math.sin(Math.PI*g)),0,7);x.fill()}x.globalAlpha=1;
  pins.forEach((p,i)=>p.classList.toggle("on",T>1.9+i*.13))};
 if(RMO){box.classList.add("still");draw()}else{let last=0;const step=m=>{T+=Math.min(.05,(m-last)/1000);last=m;draw();if(T<6.2)requestAnimationFrame(step)};new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();last=performance.now();requestAnimationFrame(step)}},{threshold:.3}).observe(box)}
 addEventListener("resize",draw);draw()}

/* ---------- what they say: tabs ---------- */
{const QS=[
 {tab:"Olga Sinenko",html:`<blockquote>“I finished 2 sessions. Feels good enough to be honest.”</blockquote><div class="who"><span class="ini">OS</span><div><b>Olga Sinenko</b><small>Real-estate sales coach, Dubai · on calibrating her twin</small></div></div><div class="stats"><div><b>30+</b><span>screenshots her learners sent the twin in under 48 hours</span></div><div><b>+60 min</b><span>one learner used up her minutes and asked for more</span></div><div><b>1 hour</b><span>of checking her twin before she said “good enough”</span></div></div>`},
 {tab:"A learner",html:`<blockquote>“So I usually work with a twin… just send a screenshot of the chat with the buyer, and then the twin is replying what should be next.”</blockquote><div class="who"><span class="ini">E</span><div><b>E.</b><small>Learner using Olga’s twin</small></div></div>`},
 {tab:"Prathosh A P",html:`<blockquote>“The analysis is very good.”</blockquote><div class="who"><span class="ini">PA</span><div><b>Prathosh A P</b><small>Assoc. Prof., IISc · on our coaching method, on WhatsApp</small></div></div>`},
 {tab:"Gopal RajGuru",html:`<blockquote>“You have created an interesting product…”</blockquote><div class="who"><span class="ini">GR</span><div><b>Gopal RajGuru</b><small>Sales, leadership and negotiation coach · on WhatsApp</small></div></div>`},
 {tab:"Olga, on WhatsApp",html:`<div class="chat"><div class="bub me">A learner has used all her minutes but is still using the twin. Add more?</div><div class="bub">Let’s give her more</div><div class="bub me">Added 60 more mins ✅</div><div class="bub">I’ll even ask her to record a voice note</div></div><div class="who"><span class="ini">OS</span><div><b>Olga Sinenko and our team</b><small>On WhatsApp</small></div></div>`}];
 const tabs=Q(".qtabs"),body=Q(".qbody");let cur=-1;
 const show=i=>{if(i===cur)return;cur=i;[...tabs.children].forEach((b,j)=>{b.setAttribute("aria-selected",j===i);b.tabIndex=j===i?0:-1});body.innerHTML=QS[i].html};
 QS.forEach((q,i)=>{const b=E("button","",q.tab);b.type="button";b.setAttribute("role","tab");b.addEventListener("click",()=>show(i));b.addEventListener("keydown",e=>{const d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d){const n=(cur+d+QS.length)%QS.length;show(n);tabs.children[n].focus()}});tabs.append(b)});
 body.setAttribute("role","tabpanel");show(0)}

/* ---------- how coaches use it: cards on a slow row ---------- */
{const U=[
 ["Role-plays with a twin debrief","Learners practise the conversation, then the twin debriefs them in the coach’s method.","Role-play","rp","Olga, Vasanth and 8 more","g1",`<span class="k">The offer call</span><b class="big">2 of 3</b><small>moves from the coach’s method</small>`],
 ["Deal support","Learners share a screenshot of a real chat with a buyer and get their next move.","AI twin","tw","Olga Sinenko","g2",`<span class="k">Screenshots sent</span><b class="big">30+</b><small>in the first 48 hours</small>`],
 ["Course Q&A","Students ask about the course and get answers in the professor’s words, any time.","AI twin","tw","Prathosh, Aishwarya","g3",`<span class="k">Answered from</span><span class="row"><i class="play"></i>Lecture 7 · 14:05</span><span class="row"><i class="play"></i>Lecture 3 · 31:20</span>`],
 ["Questions between sessions","Clients ask what they’d otherwise save for the next call, and get the coach’s answer now.","AI twin","tw","Tony, Marcus, Clive, Gopal","g4",`<span class="k">Asked at</span><b class="big">11:42 pm</b><small>answered in the coach’s words</small>`],
 ["Executive speaking practice","Leaders rehearse a talk out loud and get notes before the real room.","Role-play","rp","Flo Akinbiyi","g5",`<span class="k">Rehearsal · 12 min talk</span><span class="bars">${"<i></i>".repeat(24)}</span>`],
 ["A new income stream","Put your twin on your own website. Learners top up minutes, and payments come straight to you.","Income","inc","Open to every coach","g6",`<span class="k">Your website</span><span class="paybtn">Top up 30 min</span>`]];
 const T=Q("#uses-track");[0,1].forEach(k=>{const g=E("div","grp");if(k)g.setAttribute("aria-hidden","true");U.forEach(([h,p,tg,tc,by,gr,chip])=>{const c=E("article","use"),top=E("div","top "+gr),ch=E("div","chip"),b=E("div","body");ch.innerHTML=chip;top.append(ch);b.append(E("h3","",h),E("span","tag "+tc,tg),E("p","",p),E("span","by",by));c.append(top,b);g.append(c)});T.append(g)})}

/* ---------- borderless demos ---------- */
const ICONS=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h6a2 2 0 0 1 2 2l-2 7a2 2 0 0 1-2 1H7"/></svg><svg viewBox="0 0 24 24" aria-hidden="true" style="transform:scaleY(-1)"><path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h6a2 2 0 0 1 2 2l-2 7a2 2 0 0 1-2 1H7"/></svg>`;
const DEMO=(el,scripts)=>{
 el.innerHTML=`<div class="dq"><span class="att" hidden></span><span class="qt"></span><i class="car"></i><b class="send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></b></div><div class="da"></div>`;
 const qt=el.querySelector(".qt"),att=el.querySelector(".att"),da=el.querySelector(".da"),send=el.querySelector(".send");
 const add=(cls,html,now)=>{const d=E("div","dl "+cls);d.innerHTML=html;da.append(d);if(now)d.classList.add("on");else requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add("on")));return d};
 if(RMO){const s=scripts[0];if(s.att){att.textContent=s.att;att.hidden=false}qt.textContent=s.q;s.out.forEach(o=>add(o[0],o[1],1));add("icons",ICONS,1);return}
 let vis=false,running=false;
 const play=async()=>{running=true;let n=0;while(vis){const s=scripts[n++%scripts.length];
  da.classList.remove("out");da.innerHTML="";qt.textContent="";att.hidden=true;el.classList.add("typing");await wait(500);
  if(s.att){att.textContent=s.att;att.hidden=false;await wait(400)}
  for(const ch of s.q){qt.textContent+=ch;await wait(24+Math.random()*30)}
  el.classList.remove("typing");send.classList.add("hit");await wait(220);send.classList.remove("hit");
  const th=add("think",`<i class="spin"></i><span>${s.think[0]}</span>`);
  for(const t of s.think.slice(1)){await wait(850);th.querySelector("span").textContent=t}
  await wait(900);th.remove();
  for(const o of s.out){if(o[0]==="txt"){const d=add("txt","");for(const w of o[1].split(" ")){d.textContent+=(d.textContent?" ":"")+w;await wait(36)}}else{add(o[0],o[1]);await wait(o[2]||380)}}
  await wait(300);add("icons",ICONS);await wait(4200);da.classList.add("out");await wait(450)}
  running=false};
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!running)play()},{threshold:.3}).observe(el)};
DEMO(Q("#dTw"),[
 {q:"My system design round is tomorrow and I’m blanking.",think:["Thinking…","Checking your sessions…"],out:[["txt","Don’t learn anything new tonight. Pick one system you’ve built and name its first bottleneck. That’s your opening tomorrow. Say it out loud twice, then sleep."],["src",`<i class="play"></i>From your session “System design, the first 5 minutes” · 12:40`]]},
 {att:"chat-with-buyer.png",q:"They went quiet after the viewing. What should I send?",think:["Thinking…","Reading the screenshot…"],out:[["txt","Don’t ask if they’ve decided. Ask what changed on their side since the viewing, then give them an easy way to say no."],["draft",`<span class="k">Draft message</span>“Hi Priya, has anything changed on your side since Saturday? If it’s not the right fit, that’s completely fine to say.”`]]},
 {q:"Why do we add noise here?",think:["Thinking…","Checking your lectures…"],out:[["txt","Imagine studying only last year’s paper. What happens when the question changes? Noise stops the model memorising one answer, so it learns the idea behind it."],["src",`<i class="play"></i>From Lecture 7 · 14:05`]]}]);
const DB=rows=>`<table class="dbt"><thead><tr><th>Move from your coach’s method</th><th>Result</th></tr></thead><tbody>${rows.map(([t,k,l])=>`<tr><td>${t}</td><td><span class="tag ${k}">${l}</span></td></tr>`).join("")}</tbody></table>`;
const BARS=`<span class="wv">${"<i></i>".repeat(14)}</span>`;
DEMO(Q("#dRp"),[
 {q:"Start role-play: Objections after the presentation",think:["Starting the role-play…","Daniel, a buyer, is joining"],out:[["call",`<span class="pa">D</span><div><b>Daniel, a buyer</b><small>He liked it. He also has a cheaper quote.</small></div>${BARS}`,1400],["say",`<b>Daniel</b>Honestly, the other quote is cheaper.`,1200],["say me",`<b>You</b>I can do ten percent off.`,1200],["tbl",DB([["Stayed calm when the price came up","met","Met"],["Asked about the other quote","part","Partly"],["Asked one question before discounting","miss","Missed"]]),700],["txt","You gave the discount before asking one question. Next time, find out what he’s comparing first."]]},
 {q:"Start role-play: “Tell me about a failure”",think:["Starting the role-play…","Meera, a hiring manager, is joining"],out:[["call",`<span class="pa m">M</span><div><b>Meera, a hiring manager</b><small>She’s listening for what you changed after.</small></div>${BARS}`,1400],["say",`<b>Meera</b>Tell me about a time something you owned failed.`,1200],["say me",`<b>You</b>We missed a launch because the API wasn’t ready.`,1200],["tbl",DB([["Picked a real, specific failure","met","Met"],["Owned your part without blaming","met","Met"],["Said what you changed after","miss","Missed"]]),700],["txt","Good story, but you stopped at what went wrong. End with the one thing you do differently now."]]}]);

/* ---------- 7 days: the pyramid of how a coach thinks ---------- */
{const L=[["Beliefs",3,20],["Topics",6,52],["Situations",10,84],["Moves",15,116]];let h="";const pts=[];
 L.forEach(([n,k,y],li)=>{const w=18+li*36,row=[];for(let i=0;i<k;i++)row.push([186-w+(k>1?i*(2*w)/(k-1):w),y]);pts.push(row);h+=`<text x="2" y="${y+3}" font-size="8.5" fill="#9b988f" font-family="ui-monospace,Menlo,monospace">${n.toUpperCase()}</text>`});
 pts.forEach((r,i)=>{if(i)r.forEach((p,j)=>{const q=pts[i-1][Math.round(j*(pts[i-1].length-1)/Math.max(1,r.length-1))];h+=`<line x1="${q[0]}" y1="${q[1]}" x2="${p[0]}" y2="${p[1]}" stroke="#e8bfa4" stroke-width=".8"/>`})});
 pts.forEach((r,i)=>r.forEach(p=>{h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${4.6-i*.6}" fill="${i?"#fff":"#c2501a"}" stroke="#c2501a" stroke-width="1.3"/>`}));Q("#pyr").innerHTML=h}

/* ---------- FAQ ---------- */
{const qa=Q("#qa");[["Is it really ready in 7 days?","Yes, for your first version. We build it from work you’ve already made public, and you check it before anyone else sees it."],...FAQ].forEach(([q,a],i)=>{const d=E("details");if(!i)d.open=true;d.append(E("summary","",q),E("p","",a));qa.append(d)})}

/* ---------- booking calendar (prototype: nothing is sent) ---------- */
{const box=Q("#cal"),now=new Date(),M=["January","February","March","April","May","June","July","August","September","October","November","December"];let view=new Date(now.getFullYear(),now.getMonth(),1),sel=null,slot=null;
 const tz=Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop().replace(/_/g," ");
 const ok=d=>{const t=new Date(now.getFullYear(),now.getMonth(),now.getDate());return d>t&&d.getDay()%6!==0};
 const first=()=>{for(let i=1;i<20;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);if(ok(d))return d}};sel=first();
 const render=()=>{box.innerHTML="";const L=E("div"),h=E("div","cal-h"),nav=E("div","cal-nav"),pv=E("button","","‹"),nx=E("button","","›");pv.type=nx.type="button";pv.setAttribute("aria-label","Previous month");nx.setAttribute("aria-label","Next month");pv.disabled=view<=new Date(now.getFullYear(),now.getMonth(),1);pv.onclick=()=>{view=new Date(view.getFullYear(),view.getMonth()-1,1);render()};nx.onclick=()=>{view=new Date(view.getFullYear(),view.getMonth()+1,1);render()};nav.append(pv,nx);h.append(E("b","",M[view.getMonth()]+" "+view.getFullYear()),nav);
  const g=E("div","cal-g");["Mo","Tu","We","Th","Fr","Sa","Su"].forEach(d=>g.append(E("span","dn",d)));const off=(view.getDay()+6)%7;for(let i=0;i<off;i++)g.append(E("span"));
  const days=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();for(let i=1;i<=days;i++){const d=new Date(view.getFullYear(),view.getMonth(),i),b=E("button","",i);b.type="button";b.disabled=!ok(d);if(sel&&+d===+sel)b.classList.add("sel");b.onclick=()=>{sel=d;slot=null;render()};g.append(b)}
  L.append(h,g);const S=E("div","slots");S.append(E("p","",sel?sel.toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"}):"Pick a day"));["10:00","11:00","12:00","14:00","15:00","16:00"].forEach(t=>{const b=E("button","",t);b.type="button";if(t===slot)b.classList.add("sel");b.onclick=()=>{slot=t;render()};S.append(b)});
  const F=E("div","cal-f"),go=E("button","btn sm",slot?"Book "+slot:"Choose a time");go.type="button";go.disabled=!slot;go.onclick=()=>{F.firstChild.textContent="Prototype: nothing was sent. On the live site this books your call."};F.append(E("span","","Times shown in "+tz+" time"),go);box.append(L,S,F)};
 render()}

/* ---------- team, without photos ---------- */
{const g=Q("#teamg");TEAM.forEach(([n,r,c,,li])=>{const a=E(li?"a":"div","mate");if(li){a.href=`https://www.linkedin.com/in/${li}/`;a.target="_blank";a.rel="noopener"}a.append(E("span","ini",n.split(" ").map(w=>w[0]).slice(0,2).join("")),E("b","",n),E("span","r",r),E("span","",c));g.append(a)})}

/* ---------- reveal on scroll ---------- */
if(!RMO){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("seen");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
 QA(".head,.duo .copy,.step,.promises,.map,.quotes,.faq-in,.book-in,.mate,.close-in").forEach(el=>{el.classList.add("rv");io.observe(el)});
 QA(".step,.mate").forEach(el=>{el.style.transitionDelay=([...el.parentNode.children].indexOf(el)%4)*60+"ms"})}
})();
