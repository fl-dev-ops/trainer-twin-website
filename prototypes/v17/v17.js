/* v16 page: hero field, side index, coaches, uses, FAQ, small visuals. Map, calendar and team come from parts.js. */
(()=>{
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
/* real coaches, from the live site (components/home-nov/coaches.ts) */
const CO=[["Vasanth Bhat","Staff engineer and tech career coach, India","vasanth-bhat",1],["Olga Sinenko","Real-estate sales coach, UAE","olga-sinenko",1],["Aishwarya Naresh Reganti","Founder and CEO, LevelUp Labs, US","aishwarya-reganti"],["Prathosh A P","ML professor, IISc, India","prathosh-a-p"],["Jameel","Demand planning interview coach, Canada","jameel"],["Antoni Lacinai","Keynote speaker and communication coach, Sweden","antoni-lacinai"],["Daniele Ponzo","English coach for IT professionals, Italy","daniele-ponzo"],["Darren Mitchell","Sales leadership coach, Australia","darren-mitchell"],["Tony Latimer","CEO and leadership coach, Singapore","tony-latimer"],["Marcus Cauchi","Sales prospecting coach, UK","marcus-cauchi"],["Bevan Broadbent","Founder coach, UK","bevan-broadbent"],["Flo Akinbiyi","Communication coach and TEDx speaker, UAE","flo-akinbiyi"],["Gopal RajGuru","Sales and negotiation coach, Switzerland","gopal-rajguru"],["Seán Weafer","Sales and leadership mentor, Ireland","sean-weafer"],["Clive Miller","Complex B2B sales coach, UK","clive-miller"],["Shehzad Mukadam","Sales trainer, UAE","shehzad-mukadam"],["Natalie Serebrennik","Career and executive presence coach, Canada","natalie-serebrennik"]];
const img=(p,alt="")=>{const i=new Image();i.src="img/"+p+".jpg";i.alt=alt;i.loading="lazy";i.decoding="async";return i};
const faces=(el,ids)=>ids.forEach(id=>el.append(img(id)));
const F=Q("#faces"),T=F.querySelector(".mqt"),card=c=>{const d=E("div","fcd"),t=E("div");t.append(E("b","",c[0]),E("small","",c[1]));d.append(img(c[2]),t);return d};
/* two copies so the row loops seamlessly; the second is hidden from screen readers */
[0,1].forEach(k=>{const g=E("div","mqg");if(k)g.setAttribute("aria-hidden","true");CO.forEach(c=>g.append(card(c)));T.append(g)});
{const y=E("a","fcd you");y.href="#book";y.innerHTML='<div><b>Your twin could be next</b><small>Ready in 7 days, from one link to your work.</small></div><span class="ycta">Book a call →</span>';F.append(y)}

/* how coaches use it: Shapes-style cards on a slow moving row. Each from a real coach on the live site; no faces here. */
const U=[
["Role-plays with a twin debrief","Learners practise the conversation, then the twin debriefs them in the coach’s method.","Role-play","rp","Olga, Vasanth and 8 more","g1",`<p class="k">Debrief · The offer call</p><b class="big">2 of 3</b><small>moves from the coach’s method</small>`],
["Deal support","Learners share a screenshot of a real chat with a buyer and get their next move.","AI twin","tw","Olga Sinenko","g2",`<p class="k">Screenshots sent</p><b class="big">30+</b><small>in the first 48 hours</small>`],
["Course Q&A","Students ask about the course and get answers in the professor’s words, any time.","AI twin","tw","Prathosh, Aishwarya","g3",`<p class="k">Answered from</p><span class="row2"><i class="pl"></i>Lecture 7 · 14:05</span><span class="row2"><i class="pl"></i>Lecture 3 · 31:20</span>`],
["Questions between sessions","Clients ask what they’d otherwise save for the next call, and get the coach’s answer now.","AI twin","tw","Tony, Marcus, Clive, Gopal","g4",`<p class="k">Asked at</p><b class="big">11:42 pm</b><small>answered in the coach’s words</small>`],
["Executive speaking practice","Leaders rehearse a talk out loud and get notes before the real room.","Role-play","rp","Flo Akinbiyi","g5",`<p class="k">Rehearsal · 12 min talk</p><span class="wave">${"<i></i>".repeat(22)}</span>`],
["A new income stream","Put your twin on your own website. Learners top up minutes, and payments come straight to you.","Income","in","Open to every coach","g6",`<p class="k">yourwebsite.com/practice</p><span class="pay2">Top up 30 min</span>`]];
{const T2=Q("#ugt"),mk=u=>{const c=E("article","uc2"),v=E("div","uv2 "+u[5]),ch=E("div","chip");ch.innerHTML=u[6];v.append(ch);const t=E("div","ut2");t.append(E("h3","",u[0]),E("span","tag2 "+u[3],u[2]),E("p","",u[1]),E("p","by2",u[4]));c.append(v,t);return c};
[0,1].forEach(k=>{const g=E("div","ugg");if(k)g.setAttribute("aria-hidden","true");U.forEach(u=>g.append(mk(u)));T2.append(g)})}

/* borderless demos: a question types itself, the twin thinks, the answer builds, then it clears and loops */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ICO=`<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><svg viewBox="0 0 24 24"><path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h6a2 2 0 0 1 2 2l-2 7a2 2 0 0 1-2 1H7"/></svg><svg viewBox="0 0 24 24" style="transform:scaleY(-1)"><path d="M7 11v9H4v-9zM7 11l4-7a2 2 0 0 1 3 2l-1 4h6a2 2 0 0 1 2 2l-2 7a2 2 0 0 1-2 1H7"/></svg></span>`;
const DEMO=(el,kind,scripts)=>{if(!el)return;
el.innerHTML=`<div class="dq"><span class="att" hidden></span><span class="qt"></span><i class="car"></i><b class="send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></b></div><div class="da"></div>`;
const qt=el.querySelector(".qt"),att=el.querySelector(".att"),da=el.querySelector(".da"),send=el.querySelector(".send");
const add=(cls,html)=>{const d=E("div","dl "+cls);d.innerHTML=html;da.append(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add("on")));return d};
const render=sc=>{/* final state, for reduced motion */att.hidden=!sc.att;att.textContent=sc.att||"";qt.textContent=sc.q;da.innerHTML="";sc.out.forEach(o=>add(o[0],o[1]).classList.add("on"));add("icons",ICO).classList.add("on")};
if(RMO){render(scripts[0]);return}
let vis=false,run=false;
const play=async()=>{run=true;let n=0;while(vis){const sc=scripts[n++%scripts.length];
 da.classList.remove("out");da.innerHTML="";qt.textContent="";att.hidden=true;el.classList.add("typing");
 await wait(500);if(sc.att){att.textContent=sc.att;att.hidden=false;await wait(400)}
 for(const ch of sc.q){qt.textContent+=ch;await wait(26+Math.random()*30)}
 el.classList.remove("typing");send.classList.add("hit");await wait(260);send.classList.remove("hit");
 const th=add("think",`<i class="spin"></i><span>${sc.think[0]}</span>`);
 for(const t of sc.think.slice(1)){await wait(850);th.querySelector("span").textContent=t}
 await wait(900);th.remove();
 for(const o of sc.out){if(o[0]==="txt"){const d=add("txt","");const w=o[1].split(" ");for(const x of w){d.innerHTML+=(d.innerHTML?" ":"")+x;await wait(38)}}else{add(o[0],o[1]);await wait(o[2]||380)}}
 await wait(300);add("icons",ICO);await wait(4200);
 da.classList.add("out");await wait(450)}
 run=false};
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!run)play()},{threshold:.35}).observe(el)};

DEMO(Q("#dTw"),"tw",[
{q:"My system design round is tomorrow and I’m blanking.",think:["Thinking…","Checking your sessions…"],out:[["txt","Don’t learn anything new tonight. Pick one system you’ve built and name its first bottleneck. That’s your opening tomorrow. Say it out loud twice, then sleep."],["src",`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>From your session “System design, the first 5 minutes” · 12:40`]]},
{att:"chat-with-buyer.png",q:"They went quiet after the viewing. What should I send?",think:["Thinking…","Reading the screenshot…"],out:[["txt","Don’t ask if they’ve decided. Ask what changed on their side since the viewing, then give them an easy way to say no."],["draft",`<p class="k">Draft message</p>“Hi Priya, has anything changed on your side since Saturday? If it’s not the right fit, that’s completely fine to say.”`]]},
{q:"Why do we add noise here?",think:["Thinking…","Checking your lectures…"],out:[["txt","Imagine studying only last year’s paper. What happens when the question changes? Noise stops the model memorising one answer, so it learns the idea behind it."],["src",`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>From Lecture 7 · 14:05`]]}]);

const DB=(rows,line)=>`<table class="dbt"><thead><tr><th>Move from your method</th><th>Result</th></tr></thead><tbody>${rows.map(([t,k,l])=>`<tr><td>${t}</td><td><span class="${k}">${l}</span></td></tr>`).join("")}</tbody></table>`;
DEMO(Q("#dRp"),"rp",[
{q:"Start role-play: Objections after the presentation",think:["Starting the role-play…","Daniel, a buyer, is on the line"],out:[["call",`<span class="pa a1">D</span><div><b>Daniel, a buyer</b><small>He liked it. He also has a cheaper quote.</small></div><span class="wv">${"<i></i>".repeat(14)}</span>`,1500],["say",`<b>Daniel</b>Honestly, the other quote is cheaper.`,1300],["say me",`<b>You</b>I can do ten percent off.`,1300],["k",`Debrief · in your coach’s method`,300],["tbl",DB([["Stayed calm when the price came up","met","Met"],["Asked about the other quote","pt","Partly"],["Asked one question before discounting","ms","Missed"]]),700],["txt","You gave the discount before asking one question. Next time, find out what he’s comparing first."]]},
{q:"Start role-play: “Tell me about a failure”",think:["Starting the role-play…","Meera, a hiring manager, is on the line"],out:[["call",`<span class="pa a2">M</span><div><b>Meera, a hiring manager</b><small>She’s listening for what you changed after.</small></div><span class="wv">${"<i></i>".repeat(14)}</span>`,1500],["say",`<b>Meera</b>Tell me about a time something you owned failed.`,1300],["say me",`<b>You</b>We missed a launch date because the API wasn’t ready…`,1300],["k",`Debrief · in your coach’s method`,300],["tbl",DB([["Picked a real, specific failure","met","Met"],["Owned your part without blaming","met","Met"],["Said what you changed after","ms","Missed"]]),700],["txt","Good story, but you stopped at what went wrong. End with the one thing you do differently now."]]}]);

/* FAQ */
const QL=Q("#ql");[["Is it really ready in 7 days?","Yes, for your first version. We build it from work you’ve already made public, and you check it before anyone else sees it."],...FAQ].forEach(([q,a],i)=>{const d=E("details"),s=E("summary","",q);d.append(s,E("p","",a));QL.append(d)});

/* pyramid: beliefs at the top, moves at the bottom */
{const s=Q("#pyr"),ns="http://www.w3.org/2000/svg",L=[["Beliefs",3,22],["Topics",6,58],["Situations",10,94],["Moves",15,130]];let h="";const pts=[];L.forEach(([n,k,y],li)=>{const w=20+li*38,row=[];for(let i=0;i<k;i++){const x=208-w+(k>1?i*(2*w)/(k-1):w);row.push([x,y]);}pts.push(row);h+=`<text x="4" y="${y+4}" font-size="9" fill="#9a988f" font-family="ui-monospace,Menlo,monospace">${n.toUpperCase()}</text>`});
pts.forEach((r,i)=>{if(!i)return;r.forEach((p,j)=>{const q=pts[i-1][Math.round(j*(pts[i-1].length-1)/Math.max(1,r.length-1))];h+=`<line x1="${q[0]}" y1="${q[1]}" x2="${p[0]}" y2="${p[1]}" stroke="#e0b79c" stroke-width=".8"/>`})});
pts.forEach((r,i)=>r.forEach(p=>{h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${5-i*.7}" fill="${i?"#fff":"#c2501a"}" stroke="#c2501a" stroke-width="1.4"/>`}));s.innerHTML=h}

/* team without photos: faces stay in the coaches section only */
{const tg=Q(".tg");tg.replaceChildren();TEAM.forEach(t=>{const a=E(t[4]?"a":"div","tmc");if(t[4]){a.href="https://www.linkedin.com/in/"+t[4]+"/";a.target="_blank";a.rel="noopener"}const ini=t[0].split(" ").map(w=>w[0]).slice(0,2).join("");a.append(E("span","av gr",ini),E("b","",t[0]),E("span","r",t[1]),E("span","c",t[2]));tg.append(a)})}
/* nav background, side index, reveal */
const nav=Q("#nav"),secs=QA("[data-ix]"),idx=Q("#idx");secs.forEach(()=>idx.append(E("li")));const dots=[...idx.children];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("seen");io.unobserve(e.target)}}),{rootMargin:"0px 0px -10% 0px"});
QA(".row,.st,.trust li,.feat,.nt,.tg>*,.hd,.mq").forEach((el,i)=>{el.classList.add("rv");el.style.transitionDelay=(el.matches(".fcd,.nt,.st,.trust li")?(([...el.parentNode.children].indexOf(el)%6)*50):0)+"ms";io.observe(el)});
QA(".uc").forEach(el=>io.observe(el));
const tick=()=>{nav.classList.toggle("sc",scrollY>20);const mid=innerHeight*.45;let a=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<mid)a=i});dots.forEach((d,i)=>d.classList.toggle("on",i===a))};addEventListener("scroll",tick,{passive:true});tick();

/* dot fields behind the hero and the closing line: warm orange (left) to blue (right), clear behind the words */
const FIELD=(c,cy0,fall)=>{if(!c)return;const CH="·:·+··";let t=0,raf=0,vis=true,last=0;
const draw=()=>{const k=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(!w)return;if(c.width!==(w*k|0)||c.height!==(h*k|0)){c.width=w*k|0;c.height=h*k|0}const x=c.getContext("2d");x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);x.font="10px ui-monospace,Menlo,monospace";x.textAlign="center";const S=13;
for(let gy=0;gy<h;gy+=S)for(let gx=0;gx<w;gx+=S){const u=gx/w,v=gy/h,n=Math.sin(u*7+t*.25)*Math.cos(v*6-t*.2)+Math.sin((u+v)*11+t*.15)*.6,cx=(u-.5)/.36,cy=(v-cy0)/.28,hole=Math.max(0,1-Math.exp(-(cx*cx+cy*cy)*.9)),fade=fall?Math.max(0,1-v*1.25):1,a=Math.max(0,n*.5+.2)*hole*fade*.42;if(a<.03)continue;const r=Math.round(194+(47-194)*u),g=80+Math.round(5*u),b=Math.round(26+(200-26)*u);x.fillStyle=`rgba(${r},${g},${b},${a.toFixed(3)})`;x.fillText(CH[(gx/S+gy/S*3+((t*.6)|0))%CH.length|0],gx+6,gy+10)}};
const slow=m=>{if(m-last>66){last=m;t+=.05;draw()}raf=vis&&!document.hidden&&!RMO?requestAnimationFrame(slow):0};
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!raf){if(RMO)draw();else raf=requestAnimationFrame(slow)}}).observe(c);addEventListener("resize",draw);draw()};
FIELD(Q("#field"),.3,1);FIELD(Q("#field2"),.5,0);
})();
