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

/* how coaches use it: each from a real coach on the live site */
const MM=(a)=>a.map(([k,t])=>`<div class="m ${k}">${k==="tw"?"<b>Your twin</b>":""}${t}</div>`).join("");
const U=[
["Role-plays with a twin debrief","Learners practise the conversation, then the twin debriefs them in the coach’s method.",["olga-sinenko","vasanth-bhat","jameel","natalie-serebrennik"],"Olga, Vasanth and 8 more","#c9d6fb",`<div class="mini2"><p class="lbl rp">Debrief · The offer call</p><div><span class="met">Met</span> Stayed calm when asked about salary</div><div><span class="ms">Missed</span> Said “flexible” instead of a number</div>${MM([["tw","Name a number and stop there."]])}</div>`],
["Deal support","Learners share a screenshot of a real chat with a buyer and get their next move.",["olga-sinenko"],"Olga Sinenko · live","#f9cfb3",`<div class="mini2"><div class="m me"><span class="shot"><i></i><i></i><i></i></span><small>chat-with-buyer.png</small></div>${MM([["tw","Check their timeline, not the decision."]])}</div>`],
["Course Q&A","Students ask about the course and get answers in the professor’s words, any time.",["prathosh-a-p","aishwarya-reganti"],"Prathosh, Aishwarya","#f9cfb3",`<div class="mini2">${MM([["me","Why do we add noise here?"],["tw","Imagine studying only last year’s paper. What happens when the question changes?"]])}</div>`],
["Questions between sessions","Clients ask what they’d otherwise save for the next call, and get the coach’s answer now.",["tony-latimer","marcus-cauchi","clive-miller","gopal-rajguru"],"Tony, Marcus, Clive, Gopal","#f9e1c8",`<div class="mini2">${MM([["me","How do I say no to my boss?"],["tw","Say what you’d need in order to say yes."]])}</div>`],
["Executive speaking practice","Leaders rehearse a talk out loud and get notes before the real room.",["flo-akinbiyi"],"Flo Akinbiyi","#c9d6fb",`<div class="mini2">${MM([["me","I have twelve minutes and forty slides."],["tw","Which one sentence should they remember?"]])}</div>`],
["A new income stream","Put your twin on your own website. Learners top up minutes, and payments come straight to you.",[],"Open to every coach","#f9e1a8",`<div class="mini2"><div class="pay"><b>Practise with my twin</b><span>Top up 30 min</span></div><small style="color:var(--soft)">yourwebsite.com/practice</small></div>`]];
const G=Q("#ug");U.forEach(x=>{const u=[0,...x];const c=E("article","uc rv"),v=E("div","uv"),t=E("div","ut"),by=E("div","by"),fc=E("span","fc"),w=E("span");v.style.setProperty("--gl",u[5]);v.innerHTML=u[6];faces(fc,u[3]);w.innerHTML="<b>"+u[4]+"</b>";by.append(w);t.append(E("h3","",u[1]),E("p","",u[2]),by);c.append(v,t);G.append(c)});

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
