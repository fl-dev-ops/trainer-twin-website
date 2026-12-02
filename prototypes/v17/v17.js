/* v17 page script. Coaches, team and quotes are real; product screens and conversations are written examples. */
(()=>{
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const RMO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* run fn while el is on screen; fn gets an "alive" check */
const whileVisible=(el,fn,th=.3)=>{let vis=false,run=false;new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!run){run=true;fn(()=>vis).finally(()=>run=false)}},{threshold:th}).observe(el)};

/* top bar: a hairline once you scroll, nothing else changes */
{const t=Q("#top-bar"),f=()=>t.classList.toggle("scrolled",scrollY>8);addEventListener("scroll",f,{passive:true});f()}

/* role-play bars */
QA(".bars").forEach(b=>{for(let i=0;i<26;i++){const x=E("i");x.style.animationDelay=(-Math.random()).toFixed(2)+"s";x.style.animationDuration=(.6+Math.random()*.6).toFixed(2)+"s";b.append(x)}});

/* ---------- hero: the client asks, the coach's desk updates ---------- */
{const feed=Q("#heroFeed"),kQ=Q("#kQ"),most=QA("#most li"),just=Q("#just");
 const S=[
  {q:"They went quiet after the viewing. What should I send?",shot:1,a:"Don’t ask if they’ve decided. Ask what changed on their side since the viewing, then give them an easy way to say no.",topic:1,note:"Asked about following up after silence"},
  {q:"The buyer wants 10% off. Do I give it?",a:"Not yet. Ask what they’re comparing you with first. Don’t move the number before you know.",topic:0,note:"Asked about holding the price"},
  {q:"How do I open a cold call without sounding scripted?",a:"Say why you picked them, in one sentence. Then ask a question only they can answer.",topic:2,note:"Asked about opening a cold call"}];
 let q=126;const counts=[18,14,9];
 const bubble=(cls,html)=>{const d=E("div","msg "+cls+" in");d.innerHTML=html;feed.append(d);while(feed.children.length>5)feed.firstChild.remove();return d};
 const setMost=hit=>{most.forEach((li,i)=>{li.classList.toggle("hit",i===hit);li.querySelector("em").textContent=counts[i]})};
 if(RMO){const s=S[0];bubble("me",s.q);bubble("tw",s.a);just.classList.add("on");just.lastElementChild.textContent=s.note}
 else whileVisible(Q(".sides"),async alive=>{let n=0;while(alive()){const s=S[n++%S.length];
  if(s.shot){bubble("shot","<span></span>");await wait(500)}
  bubble("me",s.q);await wait(700);const t=bubble("tw typing","<i></i><i></i><i></i>");await wait(1400);t.remove();bubble("tw",s.a);
  await wait(500);q++;kQ.textContent=q;kQ.classList.remove("bump");void kQ.offsetWidth;kQ.classList.add("bump");counts[s.topic]++;setMost(s.topic);just.classList.add("on");just.lastElementChild.textContent=s.note;
  await wait(3800);setMost(-1);just.classList.remove("on")}},.25)}

/* ---------- the loop: steps light up in turn ---------- */
{const li=QA("#steps li");
 if(RMO)li.forEach(l=>l.classList.add("done"));
 else whileVisible(Q("#steps"),async alive=>{let i=0;while(alive()){li.forEach((l,j)=>{l.classList.toggle("on",j===i);l.classList.toggle("done",j<i)});await wait(4100);i=(i+1)%li.length;if(!i){li.forEach(l=>l.classList.remove("on","done"));await wait(60)}}},.4)}

/* ---------- 7 days: bars grow in, then "today" walks across the week ---------- */
{const plan=Q(".plan"),today=Q("#today");
 new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();plan.classList.add("seen");if(RMO)return;
  const lanes=plan.querySelector(".days");setTimeout(()=>{const r=plan.getBoundingClientRect(),d=lanes.getBoundingClientRect();today.style.left=(d.right-r.left-8)+"px"},700)},{threshold:.4}).observe(plan)}

/* ---------- coaches: the wall (faces only here) ---------- */
const CO=[["Vasanth Bhat","Tech career coach, India","vasanth-bhat"],["Olga Sinenko","Real-estate sales coach, UAE","olga-sinenko"],["Aishwarya Naresh Reganti","Founder, LevelUp Labs, US","aishwarya-reganti"],["Prathosh A P","ML professor, IISc, India","prathosh-a-p"],["Jameel","Demand planning interview coach, Canada","jameel"],["Antoni Lacinai","Communication coach, Sweden","antoni-lacinai"],["Daniele Ponzo","English coach for IT professionals, Italy","daniele-ponzo"],["Darren Mitchell","Sales leadership coach, Australia","darren-mitchell"],["Tony Latimer","Leadership coach, Singapore","tony-latimer"],["Marcus Cauchi","Sales prospecting coach, UK","marcus-cauchi"],["Bevan Broadbent","Founder coach, UK","bevan-broadbent"],["Flo Akinbiyi","Communication coach, UAE","flo-akinbiyi"],["Gopal RajGuru","Sales and negotiation coach, Switzerland","gopal-rajguru"],["Seán Weafer","Sales and leadership mentor, Ireland","sean-weafer"],["Clive Miller","Complex B2B sales coach, UK","clive-miller"],["Shehzad Mukadam","Sales trainer, UAE","shehzad-mukadam"],["Natalie Serebrennik","Executive presence coach, Canada","natalie-serebrennik"]];
{const w=Q("#wall");CO.forEach(([n,r,p])=>{const f=E("div","face"),i=new Image();i.src=`img/${p}.jpg`;i.alt="";i.loading="lazy";const t=E("div");t.append(E("b","",n),E("small","",r));f.append(i,t);w.append(f)});
 const y=E("a","face you");y.href="#book";y.innerHTML=`<span class="plus" aria-hidden="true">+</span><div><b>Your twin could be next</b><small>Ready in 7 days, from one link to your work.</small></div><em>Book a call</em>`;w.append(y)}

/* ---------- uses: the list steps through itself, the phone shows each ---------- */
{const tw=(t,c="")=>`<div class="msg tw ${c}">${t}</div>`,me=t=>`<div class="msg me">${t}</div>`;
 const U=[
  ["Role-plays with a twin debrief","Learners practise the conversation, then the twin debriefs them in the coach’s method.","Olga, Vasanth and 8 more",`<p class="tag">After the role-play</p><div class="ucard"><p class="k">Debrief · The offer call</p><ul><li><span class="r met">Met</span>Stayed calm about salary</li><li><span class="r miss">Missed</span>Said “flexible”, not a number</li></ul></div>${tw("Name a number and stop there.")}`],
  ["Deal support","Learners share a screenshot of a real chat with a buyer and get their next move.","Olga Sinenko",`<div class="msg shot" style="align-self:flex-end"><span></span></div>${me("What do I reply?")}${tw("Check their timeline, not the decision.")}`],
  ["Course Q&A","Students ask about the course and get answers in the professor’s words, any time.","Prathosh, Aishwarya",`${me("Why do we add noise here?")}${tw("Imagine studying only last year’s paper. What happens when the question changes?")}<div class="cite"><i></i>From Lecture 7 · 14:05</div>`],
  ["Questions between sessions","Clients ask what they’d otherwise save for the next call, and get the coach’s answer now.","Tony, Marcus, Clive, Gopal",`<p class="tag">11:42 pm</p>${me("How do I say no to my boss?")}${tw("Say what you’d need in order to say yes.")}`],
  ["Executive speaking practice","Leaders rehearse a talk out loud and get notes before the real room.","Flo Akinbiyi",`<p class="tag">Rehearsal · 12 min talk</p>${me("I have twelve minutes and forty slides.")}${tw("Which one sentence should they remember?")}`],
  ["A new income stream","Put your twin on your own website. Learners top up minutes, and payments come straight to you.","Open to every coach",`<p class="tag">yourwebsite.com/practice</p><div class="ucard"><p class="k">Practise with my twin</p><div class="pay"><b>30 minutes</b><span>Top up</span></div></div><div class="ucard"><p class="k">This month</p><p class="big">212 min</p></div>`]];
 const L=Q("#ulist"),show=Q("#ushow");
 U.forEach(([h,p,who],i)=>{const li=E("li");li.innerHTML=`<span class="i">0${i+1}</span><b>${h}</b><span class="who">${who}</span><p>${p}</p>`;L.append(li)});
 const items=[...L.children],go=i=>{items.forEach((l,j)=>l.classList.toggle("on",j===i));show.innerHTML=`<div class="ph-top"><span class="av o">Y</span><div><b>Your twin</b><small>${U[i][0]}</small></div></div><div class="ubody">${U[i][3]}</div>`};
 go(0);if(!RMO)whileVisible(Q(".uses-in"),async alive=>{let i=0;while(alive()){await wait(5000);if(!alive())break;i=(i+1)%U.length;go(i)}},.35)}

/* ---------- FAQ, all open ---------- */
{const qs=Q("#qs");[["Is it really ready in 7 days?","Yes, for your first version. We build it from work you’ve already made public, and you check it before anyone else sees it."],...FAQ].forEach(([q,a])=>{const d=E("div");d.append(E("b","",q),E("p","",a));qs.append(d)})}

/* ---------- booking (prototype: nothing is sent) ---------- */
{const box=Q("#pick"),now=new Date(),M=["January","February","March","April","May","June","July","August","September","October","November","December"];
 const day0=new Date(now.getFullYear(),now.getMonth(),now.getDate());let view=new Date(now.getFullYear(),now.getMonth(),1),sel=null,slot=null;
 const ok=d=>d>day0&&d.getDay()%6!==0;for(let i=1;i<20&&!sel;i++){const d=new Date(day0);d.setDate(d.getDate()+i);if(ok(d))sel=d}
 let tz="your";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop().replace(/_/g," ")}catch(e){}
 const render=()=>{box.innerHTML="";const L=E("div");L.append(E("h3","","Select a date and time"));
  const h=E("div","cal-h"),nv=E("div"),pv=E("button","","‹"),nx=E("button","","›");pv.type=nx.type="button";pv.setAttribute("aria-label","Previous month");nx.setAttribute("aria-label","Next month");pv.disabled=view<=new Date(now.getFullYear(),now.getMonth(),1);pv.onclick=()=>{view=new Date(view.getFullYear(),view.getMonth()-1,1);render()};nx.onclick=()=>{view=new Date(view.getFullYear(),view.getMonth()+1,1);render()};nv.append(pv,nx);h.append(E("b","",M[view.getMonth()]+" "+view.getFullYear()),nv);
  const g=E("div","grid");["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].forEach(d=>g.append(E("span","dn",d)));for(let i=0;i<(view.getDay()+6)%7;i++)g.append(E("span"));
  const n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();for(let i=1;i<=n;i++){const d=new Date(view.getFullYear(),view.getMonth(),i),b=E("button","",i);b.type="button";b.disabled=!ok(d);if(sel&&+d===+sel)b.classList.add("sel");b.onclick=()=>{sel=d;slot=null;render()};g.append(b)}
  L.append(h,g);const T=E("div","times");T.append(E("p","",sel.toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"})));["10:00","11:00","12:00","14:00","15:00","16:00"].forEach(t=>{const b=E("button","",t);b.type="button";if(t===slot)b.classList.add("sel");b.onclick=()=>{slot=t;render()};T.append(b)});
  const F=E("div","tz"),c=E("button","b",slot?"Confirm "+slot:"Pick a time");c.type="button";c.disabled=!slot;c.onclick=()=>{F.firstChild.textContent="Prototype: nothing was sent. On the live site this books your call."};F.append(E("span","","Times shown in "+tz+" time"),c);
  box.append(L,T,F)};render()}

/* ---------- team: a plain list ---------- */
{const LI=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4 0 4.77 2.64 4.77 6.08v5.38h-4v-4.77c0-1.14-.02-2.6-1.58-2.6-1.6 0-1.84 1.24-1.84 2.52v4.85h-4z"/></svg>`;
 const c=Q("#crew");TEAM.forEach(([n,r,was,,li])=>{const l=E("li");l.append(E("b","",n),E("span","",r),E("span","",was));if(li){const a=E("a");a.href=`https://www.linkedin.com/in/${li}/`;a.target="_blank";a.rel="noopener";a.setAttribute("aria-label",n+" on LinkedIn");a.innerHTML=LI;l.append(a)}else l.append(E("span"));c.append(l)})}

/* ---------- reveal ---------- */
if(!RMO){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("seen");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
 QA(".intro,.half,.steps,.nums,.face,.tl li,.others,.qs,.sched,.crew,.vows").forEach(el=>{el.classList.add("rv");if(el.matches(".face"))el.style.transitionDelay=([...el.parentNode.children].indexOf(el)%6)*50+"ms";io.observe(el)})}
})();
