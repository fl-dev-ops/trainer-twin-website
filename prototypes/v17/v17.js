/* TrainerTwin v17. Conversations in cards are written examples; coaches, quotes and numbers are real. */
const RMO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const Q=(s,r=document)=>r.querySelector(s),QA=(s,r=document)=>[...r.querySelectorAll(s)];
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const cl=x=>Math.max(0,Math.min(1,x)),wait=ms=>new Promise(r=>setTimeout(r,ms));
const CORAL=[.93,.45,.27],BLUE=[.24,.38,.88];

/* visibility flags, so nothing animates off screen */
const seen=new WeakMap();
const watch=(el,m="0px")=>{seen.set(el,false);new IntersectionObserver(([e])=>seen.set(el,e.isIntersecting),{rootMargin:m}).observe(el)};
const until=el=>new Promise(r=>{const t=()=>seen.get(el)&&!document.hidden?r():setTimeout(t,200);t()});

/* canvas helpers */
const fit=c=>{const k=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==(w*k|0)||c.height!==(h*k|0)){c.width=w*k|0;c.height=h*k|0}const x=c.getContext("2d");x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);return[x,w,h]};
const wave=(c,t,a,col)=>{const[x,w,h]=fit(c);if(!w)return;c._a=(c._a??.15)+(a-(c._a??.15))*(RMO?1:.1);x.fillStyle=col;const N=Math.max(2,Math.floor(w/9));for(let i=0;i<N;i++){const d=Math.pow(1-Math.abs(i/(N-1)-.5)*2,.7),v=Math.abs(Math.sin(t*5.1+i*.8)*Math.sin(t*2.7+i*.31)),H=3+v*d*c._a*(h-6);x.globalAlpha=.3+.7*d;x.beginPath();x.roundRect(i*9+2,h/2-H/2,4,H,2);x.fill()}x.globalAlpha=1};

/* light behind ribbed glass: the texture every version has kept */
const glass=(cv,o)=>{const gl=cv.getContext("webgl2",{antialias:false,alpha:false});if(!gl){cv.parentElement.style.background="linear-gradient(90deg,#f7d6c3,#f2b496,#f7d6c3)";return}const sh=(t,c)=>{const s=gl.createShader(t);gl.shaderSource(s,c);gl.compileShader(s);return s},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,"#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}"));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform vec2 R;uniform float T,N,A,B,Z;uniform vec3 C;out vec4 O;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float field(vec2 p,float a){vec2 q=vec2(p.x*a,p.y)*Z;float f=n(q*1.15+vec2(T*.05,-T*.03)),g=n(q*1.7+f*1.6+vec2(-T*.04,T*.02));return smoothstep(.22,.86,g+.34*(1.-p.y)+A*.08*sin(p.x*7.-T*1.6));}
vec3 paint(float l){vec3 c=mix(vec3(.972,.968,.958),mix(C,vec3(1),.80),smoothstep(.12,.62,l));c=mix(c,C*1.04,smoothstep(.46,.92,l)*.58);return mix(c,mix(C,vec3(1.,.95,.88),.62),smoothstep(.78,1.,l)*.7);}
void main(){vec2 u=gl_FragCoord.xy/R;float a=R.x/R.y,x=u.x*N,c=fract(x)-.5,k=1.-B;float bx=mix(u.x,(floor(x)+.5+c*-1.9)/N,k*k);vec3 col=vec3(0);float w=0.,lm=0.;
float r=B*.25;for(int i=0;i<36;i++){float t=(float(i)+.5)/36.,an=float(i)*2.39996,q=exp(-t*1.9);vec2 o=vec2(cos(an)/max(a,.6),sin(an))*sqrt(t)*r;float l=field(vec2(bx,u.y)+o,a);col+=paint(l)*q;lm+=l*q;w+=q;if(r<.0005)break;}col/=w;lm/=w;
col+=k*((c*c*-.16+.018)*(.4+lm)+smoothstep(.43,.5,abs(c))*.045*(c>0.?1.:-1.));col+=(h(gl_FragCoord.xy)-.5)*.022;O=vec4(col,1);}`));gl.linkProgram(p);gl.useProgram(p);gl.bindVertexArray(gl.createVertexArray());
const U=["R","T","N","A","C","B","Z"].map(k=>gl.getUniformLocation(p,k));let c=[...o.hue()],am=0,vis=false,raf=0;const sd=o.seed||0;
const d=ms=>{raf=0;const k=Math.min(1.3,devicePixelRatio||1),w=cv.clientWidth*k|0,H=cv.clientHeight*k|0;if(!w||!H)return;if(cv.width!==w||cv.height!==H){cv.width=w;cv.height=H}gl.viewport(0,0,w,H);const t=o.hue();c=c.map((v,i)=>v+(t[i]-v)*(RMO?1:.06));am+=((o.amp?o.amp():0)-am)*.06;gl.uniform2f(U[0],w,H);gl.uniform1f(U[1],RMO?9+sd:ms/1000*(o.speed||1)+9+sd);gl.uniform1f(U[2],Math.max(8,Math.round(cv.clientWidth/(o.rib||46))));gl.uniform1f(U[3],am);gl.uniform3f(U[4],...c);gl.uniform1f(U[5],o.blur||0);gl.uniform1f(U[6],o.zoom||1);gl.drawArrays(gl.TRIANGLES,0,3);if(vis&&!document.hidden&&!RMO)raf=requestAnimationFrame(d)},go=()=>{if((vis||RMO)&&!raf)raf=requestAnimationFrame(d)};
new IntersectionObserver(([e])=>{vis=e.isIntersecting;go()},{rootMargin:"100px"}).observe(cv);document.addEventListener("visibilitychange",go);addEventListener("resize",go);cv._draw=go};

/* ---------- header: one pill, a marker that follows the section ---------- */
{const links=QA(".nl a"),ul=Q(".nl .ul"),ids=links.map(a=>a.dataset.s);let cur="";
const set=id=>{if(id===cur)return;cur=id;links.forEach(a=>a.classList.toggle("on",a.dataset.s===id));const a=links.find(a=>a.dataset.s===id);if(!a){ul.style.opacity=0;return}ul.style.opacity=1;ul.style.width=a.offsetWidth+"px";ul.style.transform=`translateX(${a.offsetLeft}px)`};
const chk=()=>{const y=innerHeight*.45;let on="";ids.forEach(id=>{const r=document.getElementById(id).getBoundingClientRect();if(r.top<y&&r.bottom>y)on=id});set(on)};
addEventListener("scroll",chk,{passive:true});addEventListener("resize",()=>{cur="";chk()});chk()}

/* ---------- 1. hero: one call at a time, the glass listens ---------- */
const hero={k:"tw",amp:0};
{const box=Q("#heroCall"),cv=Q("#gHero"),ic=Q("#hcIc"),ti=Q("#hcTitle"),sub=Q("#hcSub"),tm=Q("#hcTime"),wv=Q("#hcWave"),A=Q("#hcA"),B=Q("#hcB");
watch(box);glass(cv,{hue:()=>hero.k==="rp"?BLUE:CORAL,amp:()=>hero.amp,rib:52});
const S=[
 {k:"tw",t:"Calling your twin",s:"Sales coaching",a:["A salesperson","They loved the proposal, then nothing for nine days."],b:["Your twin","Don’t ask if they’ve decided. Ask what changed on their side since you spoke."]},
 {k:"rp",t:"Role-play · Daniel, a buyer",s:"The discount request",a:["Daniel","We like it. But the other agency came in fifteen percent lower."],b:["A salesperson","Before we talk numbers, what are you comparing us on?"]},
 {k:"tw",t:"Calling your twin",s:"Interview coaching",a:["A candidate","My system design round is tomorrow and I’m blanking."],b:["Your twin","Don’t learn anything new tonight. Pick one system you’ve built and name its first bottleneck."]},
 {k:"rp",t:"Role-play · Meera, a hiring manager",s:"“Tell me about a failure”",a:["Meera","Tell me about a time something you owned failed."],b:["A candidate","Our launch slipped two weeks. Here’s what I changed in how I plan."]}];
let sec=0,speak=0,t0=performance.now();
const say=async(el,[w,x])=>{el.querySelector("small").textContent=w;const sp=el.querySelector("span"),ws=x.split(" ");el.classList.remove("off");if(RMO){sp.textContent=x;return}speak=1;for(let i=1;i<=ws.length;i++){sp.textContent=ws.slice(0,i).join(" ");await wait(150)}speak=0};
const draw=m=>{if(seen.get(box)){wave(wv,m/1000,speak?1:.12,getComputedStyle(box).getPropertyValue("--k").trim()||"#c2461a");hero.amp=speak;const s=Math.floor((m-t0)/1000);tm.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}requestAnimationFrame(draw)};
if(RMO){const s=S[0];ic.className="ic big tw";ti.textContent=s.t;sub.textContent=s.s;A.querySelector("small").textContent=s.a[0];A.querySelector("span").textContent=s.a[1];B.querySelector("small").textContent=s.b[0];B.querySelector("span").textContent=s.b[1];wave(wv,1,.4,"#c2461a")}
else{requestAnimationFrame(draw);(async()=>{let i=0;for(;;){const s=S[i++%S.length];await until(box);A.classList.add("off");B.classList.add("off");await wait(380);hero.k=s.k;box.classList.toggle("rp",s.k==="rp");ic.className="ic big "+s.k;ti.textContent=s.t;sub.textContent=s.s;A.querySelector("span").textContent="";B.querySelector("span").textContent="";t0=performance.now();await wait(500);await say(A,s.a);await wait(700);await say(B,s.b);await wait(3200)}})()}}

/* ---------- 3–4. the two stories: four moments each, pinned while you scroll ---------- */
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
  `${TOP("rp","Choose a role-play","From your playbook")}<div class="pick"><div class="on"><span class="av">D</span><b>Daniel, a buyer</b><small>Objections after the presentation</small></div><div><span class="av">M</span><b>Meera, a hiring manager</b><small>“Tell me about a failure”</small></div></div><p class="hid"><b>Only Daniel knows</b>He already has approval for your price. He wants to see if you’ll fold.</p>`],
 ["They say it out loud.","To someone who pushes back. Getting it wrong here costs nothing.",
  `${TOP("rp","Daniel, a buyer","The discount request","1:42")}<canvas class="w"></canvas><div class="say k"><small>Daniel</small><p>We like it. But the other agency came in fifteen percent lower.</p></div><div class="say"><small>Your learner</small><p>I could probably take ten percent off.</p></div>`],
 ["Then a debrief, in your method.","Not a generic score. What they did, what they missed, and the one thing to try next time.",
  `${TOP("rp","Debrief","The discount request")}<div class="score"><em>2 of 3</em><span>moves from your method</span></div><div class="rows"><div><span class="tag m">Met</span><span>Stayed calm when the price was questioned</span></div><div><span class="tag pt">Partly</span><span>Asked about the other quote, but late</span></div><div><span class="tag x">Missed</span><span>Offered ten percent before asking one question</span></div></div><p class="note"><small>Your twin</small>Next time, find out what he’s comparing first.</p>`],
 ["You see where they’re stuck.","What they practised and what they ask most, so your next session starts where they are.",
  `${TOP("rp","Your learners","This week")}<div class="bars"><div style="--w:92%">Holding the price<span>18</span></div><div style="--w:70%">Following up after silence<span>14</span></div><div style="--w:46%">Opening a cold call<span>9</span></div><div style="--w:18%">Asked for you<span>3</span></div></div><p class="ex">Example. You see every conversation, too.</p>`]]};
const stories=QA(".story").map(sec=>{const k=sec.dataset.k,steps=STORY[k],hs=Q(".st-hs",sec),dots=Q(".st-dots",sec),card=Q(".st-card",sec),cv=Q(".st-gl>canvas",sec),col=k==="tw"?"#c2461a":"#2a4ab8";
 const H=steps.map(([h,p],i)=>{const d=E("div","st-h");d.append(E("h2","",h),E("p","",p));hs.append(d);return d});
 const D=steps.map(()=>{const l=E("li"),i=E("i");l.append(i);dots.append(l);return i});
 const L=steps.map(s=>{const d=E("div","lay");d.innerHTML=s[2];card.append(d);return d});
 card.setAttribute("role","img");card.setAttribute("aria-label",steps.map(s=>s[0]).join(" "));
 const st={sec,k,H,D,L,at:-1,amp:0};watch(sec,"100px");glass(cv,{hue:()=>k==="rp"?BLUE:CORAL,amp:()=>st.amp,rib:46,seed:k==="rp"?3:7});return st});
const upStories=()=>{stories.forEach(st=>{const r=st.sec.getBoundingClientRect(),p=cl(-r.top/Math.max(1,r.height-innerHeight)),n=st.L.length,at=Math.min(n-1,Math.floor(p*n*.9999));st.D.forEach((d,i)=>d.style.transform=`scaleX(${cl(p*n-i)})`);if(at!==st.at){st.at=at;st.H.forEach((h,i)=>h.classList.toggle("on",i===at));st.L.forEach((l,i)=>l.classList.toggle("on",i===at))}})};
addEventListener("scroll",upStories,{passive:true});addEventListener("resize",upStories);upStories();
{const tick=m=>{stories.forEach(st=>{if(!seen.get(st.sec))return;const w=st.L[st.at]?.querySelector("canvas.w");const col=st.k==="tw"?"#c2461a":"#2a4ab8";if(w){wave(w,m/1000,RMO?.5:.95,col);st.amp=1}else st.amp=0});if(!RMO)requestAnimationFrame(tick)};requestAnimationFrame(tick)}

/* ---------- 5. seven days ---------- */
{const d=Q("#days");new IntersectionObserver(([e],o)=>{if(e.isIntersecting){d.classList.add("seen");o.disconnect()}},{threshold:.35}).observe(d)}

/* ---------- 7. six ways, sliding across the glass ---------- */
const M=(k,t,s)=>`<div class="m ${k}">${s?`<small>${s}</small>`:""}${t}</div>`;
const USES=[
 ["rp","Role-plays with a twin debrief","Learners practise the conversation, then the twin debriefs them in the coach’s method.","Olga, Vasanth and 8 more",`<div class="rows" style="margin:0"><div><span class="tag m">Met</span><span>Stayed calm about salary</span></div><div><span class="tag x">Missed</span><span>Said “flexible”, not a number</span></div></div>${M("tw","Name a number and stop there.","Your twin")}`],
 ["tw","Deal support","Learners share a screenshot of a real chat with a buyer and get their next move.","Olga Sinenko · live",`<div class="shot"><i></i><i></i><i></i><small>chat-with-buyer.png</small></div>${M("tw","Check their timeline, not the decision.","Your twin")}`],
 ["tw","Course Q&A","Students ask about the course and get answers in the professor’s words, any time.","Prathosh, Aishwarya",`${M("me","Why do we add noise here?")}${M("tw","Imagine studying only last year’s paper. What happens when the question changes?","Your twin")}`],
 ["tw","Questions between sessions","Clients ask what they’d otherwise save for the next call, and get the coach’s answer now.","Tony, Marcus, Clive, Gopal",`${M("me","How do I say no to my boss?")}${M("tw","Say what you’d need in order to say yes.","Your twin")}`],
 ["rp","Executive speaking practice","Leaders rehearse a talk out loud and get notes before the real room.","Flo Akinbiyi",`${M("me","I have twelve minutes and forty slides.")}${M("tw","Which one sentence should they remember?","Your twin")}`],
 ["tw","A new income stream","Put your twin on your own website. Learners top up minutes, and payments come straight to you.","Open to every coach",`<div class="pay"><b>Practise with my twin</b><span>Top up 30 min</span></div><small style="color:var(--soft);font-size:.85rem">yourwebsite.com/practice</small>`]];
{const sec=Q("#uses"),tr=Q("#uTrack"),cv=Q(".u-gl canvas");USES.forEach(([k,h,p,w,demo],i)=>{const c=E("article","uc");c.innerHTML=`<span class="n">0${i+1}</span><h3>${h}</h3><p>${p}</p><div class="demo">${demo}</div><span class="who2"><i class="ic ${k}"></i>${w}</span>`;tr.append(c)});
 glass(cv,{hue:()=>CORAL,rib:40,seed:13,speed:.7});
 const up=()=>{const r=sec.getBoundingClientRect(),p=cl(-r.top/Math.max(1,r.height-innerHeight)),max=Math.max(0,tr.scrollWidth-innerWidth);tr.style.transform=`translate3d(${-max*p}px,0,0)`};
 addEventListener("scroll",up,{passive:true});addEventListener("resize",up);up()}

/* ---------- 8. coaches on the map ---------- */
const PEOPLE={};(window.FIELDS||[]).forEach(f=>f.coaches.forEach(c=>PEOPLE[c.n]=c));
const IMG={"Olga Sinenko":"olga-sinenko","Flo Akinbiyi":"flo-akinbiyi","Shehzad Mukadam":"shehzad-mukadam","Marcus Cauchi":"marcus-cauchi","Bevan Broadbent":"bevan-broadbent","Clive Miller":"clive-miller","Vasanth Bhat":"vasanth-bhat","Prathosh A P":"prathosh-a-p","Jameel":"jameel","Natalie Serebrennik":"natalie-serebrennik","Gopal RajGuru":"gopal-rajguru","Antoni Lacinai":"antoni-lacinai","Seán Weafer":"sean-weafer","Daniele Ponzo":"daniele-ponzo","Tony Latimer":"tony-latimer","Darren Mitchell":"darren-mitchell","Aishwarya Naresh Reganti":"aishwarya-reganti"};
const ROLE={"Aishwarya Naresh Reganti":"Founder and CEO, LevelUp Labs","Prathosh A P":"ML professor, IISc","Flo Akinbiyi":"Communication coach","Shehzad Mukadam":"Sales trainer","Bevan Broadbent":"Founder coach","Clive Miller":"Complex B2B sales coach","Antoni Lacinai":"Communication coach","Daniele Ponzo":"English coach for IT professionals","Darren Mitchell":"Sales leadership coach","Tony Latimer":"Leadership coach","Seán Weafer":"Sales and leadership mentor"};
const LIVE=new Set(["Olga Sinenko","Vasanth Bhat"]);
{const map=Q("#map"),mc=Q("canvas",map),ctry=Q("#ctry"),C=[["UAE",55.3,25.2,["Olga Sinenko","Flo Akinbiyi","Shehzad Mukadam"]],["UK",-.1,51.5,["Marcus Cauchi","Bevan Broadbent","Clive Miller"]],["India",77.6,13,["Vasanth Bhat","Prathosh A P"]],["Canada",-79.4,43.7,["Jameel","Natalie Serebrennik"]],["Switzerland",8.5,47.3,["Gopal RajGuru"]],["Sweden",18,59.3,["Antoni Lacinai"]],["Ireland",-6.3,53.3,["Seán Weafer"]],["Italy",12.5,41.9,["Daniele Ponzo"]],["Singapore",103.8,1.3,["Tony Latimer"]],["Australia",145,-37.8,["Darren Mitchell"]],["US",-98,38,["Aishwarya Naresh Reganti"]]];
 const pins=C.map(([n,lo,la],i)=>{const s=E("span");s.style.cssText=`left:${((lo+128)/2.2+.5)/131*100}%;top:${((72-la)/2.2+.5)/55*100}%;--d:${i*.27}s`;s.title=n;map.append(s);return s});
 const cells=C.map(([n,,,ps])=>{const d=E("div"),u=E("ul");d.append(E("h3","",n),u);ps.forEach(p=>{const li=E("li",LIVE.has(p)?"live":""),im=E("img");im.src="img/"+IMG[p]+".jpg";im.alt="";im.width=40;im.height=40;im.loading="lazy";const r=(PEOPLE[p]&&PEOPLE[p].r||ROLE[p]||"").replace(/, [A-Z][\w ]+$/,"");li.append(im,E("b","",p),E("small","",r));u.append(li)});ctry.append(d);return d});
 const P0=[(77.6+128)/2.2,(72-13)/2.2];let T=RMO?99:0,last=0;
 const dr=()=>{const[x,w]=fit(mc),u=w/131,fr=T*62;x.fillStyle="#d5d2cb";for(let i=0;i<LAND.length;i+=2){const dd=Math.hypot(LAND[i]-P0[0],LAND[i+1]-P0[1]),g=cl((fr-dd)/9);if(!g)continue;x.globalAlpha=g;x.beginPath();x.arc((LAND[i]+.5)*u,(LAND[i+1]+.5)*u,u*(.3+.2*Math.sin(Math.PI*g)),0,7);x.fill()}x.globalAlpha=1;pins.forEach((e,i)=>e.classList.toggle("on",T>1.6+i*.12));cells.forEach((e,i)=>e.classList.toggle("on",T>1.6+i*.12))};
 const step=m=>{T+=Math.max(0,Math.min(.05,(m-last)/1000));last=m;dr();if(T<4.5)requestAnimationFrame(step)};
 dr();addEventListener("resize",dr);if(!RMO)new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();last=performance.now();requestAnimationFrame(step)}},{threshold:.2}).observe(map)}

/* ---------- 9. questions ---------- */
{const qa=Q("#qa");const F=[["Is it really ready in 7 days?","Yes, for your first version. We build it from work you’ve already made public, and you check it before anyone else sees it."],...(window.FAQ||[])];F.forEach(([q,a])=>{const d=E("div");d.append(E("dt","",q),E("dd","",a));qa.append(d)})}

/* ---------- 10. booking: pick a day, pick a time ---------- */
glass(Q(".bk-gl canvas"),{hue:()=>CORAL,rib:58,blur:.35,seed:21,speed:.6});
{const cal=Q("#cal"),t0=new Date();t0.setHours(0,0,0,0);let mon=new Date(t0.getFullYear(),t0.getMonth(),1),day=null,slot=null;
 const free=d=>d>t0&&d.getDay()%6&&(d-t0)/864e5<45,D=d=>d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),T=d=>d.toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"});
 const slots=d=>[10,11,12,14,15,16,17].map(h=>{const s=new Date(d);s.setHours(h,0,0,0);return s});
 const zone=(Intl.DateTimeFormat().resolvedOptions().timeZone||"Asia/Kolkata").split("/").pop().replace(/_/g," ").replace("Calcutta","Kolkata");
 while(![...Array(31)].some((_,i)=>{const d=new Date(mon.getFullYear(),mon.getMonth(),i+1);return d.getMonth()===mon.getMonth()&&free(d)}))mon=new Date(mon.getFullYear(),mon.getMonth()+1,1);
 const ar=(x,l,f,dis)=>{const b=E("button","ar",x);b.type="button";b.setAttribute("aria-label",l);b.disabled=dis;b.onclick=f;return b};
 const draw=()=>{cal.replaceChildren();const h=E("header"),nv=E("div"),g=E("div","gr"),sl=E("div","sl"),z=E("div","z");
  const mv=k=>()=>{mon=new Date(mon.getFullYear(),mon.getMonth()+k,1);day=null;slot=null;draw()};
  nv.append(ar("‹","Previous month",mv(-1),mon<=new Date(t0.getFullYear(),t0.getMonth(),1)),ar("›","Next month",mv(1),mon>=new Date(t0.getFullYear(),t0.getMonth()+1,1)));
  h.append(E("b","",mon.toLocaleDateString("en-GB",{month:"long",year:"numeric"})),nv);
  "Mo Tu We Th Fr Sa Su".split(" ").forEach(x=>g.append(E("small","",x)));for(let i=(mon.getDay()+6)%7;i--;)g.append(E("span"));
  const n=new Date(mon.getFullYear(),mon.getMonth()+1,0).getDate(),all=[...Array(n)].map((_,i)=>new Date(mon.getFullYear(),mon.getMonth(),i+1));if(!day)day=all.find(free);
  all.forEach(d=>{const b=E("button","",d.getDate());b.type="button";b.disabled=!free(d);b.setAttribute("aria-label",D(d));b.setAttribute("aria-pressed",!!day&&+d===+day);b.onclick=()=>{day=d;slot=null;draw();Q(".gr [aria-pressed=true]",cal).focus({preventScroll:true})};g.append(b)});
  sl.append(E("b","",day.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})));slots(day).forEach(s=>{const b=E("button","",T(s));b.type="button";b.setAttribute("aria-pressed",!!slot&&+s===+slot);b.setAttribute("aria-label",D(s)+", "+T(s));b.onclick=()=>{slot=s;draw();Q(".sl [aria-pressed=true]",cal).focus({preventScroll:true})};sl.append(b)});
  const ok=E("button","b",slot?"Confirm "+T(slot):"Pick a time");ok.type="button";ok.disabled=!slot;ok.onclick=()=>{cal.replaceChildren();const d=E("div","done"),bk=E("button","","Pick another time");bk.type="button";bk.onclick=()=>{slot=null;draw()};d.append(E("h3","","See you then."),E("p","",D(slot)+", "+T(slot)+". 30 minutes, video call."),E("p","","This is a prototype, so nothing was sent."),bk);cal.append(d)};
  z.append(E("span","","Times shown in "+zone),ok);cal.append(h,g,sl,z)};
 draw()}

/* ---------- 11. team ---------- */
{const cr=Q("#crew"),LI='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2zM8 19H5V9.5h3zM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5zM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.8 13 12.8 14.3V19h-3V9.5h2.9v1.3a3.1 3.1 0 0 1 2.8-1.5c3 0 3.5 2 3.5 4.5z"/></svg>';
 (window.TEAM||[]).forEach(t=>{const li=E("li"),a=E(t[4]?"a":"div");if(t[4]){a.href="https://www.linkedin.com/in/"+t[4]+"/";a.target="_blank";a.rel="noopener";a.setAttribute("aria-label",t[0]+" on LinkedIn")}a.append(E("b","",t[0]),E("span","",t[1]),E("span","",t[2]));if(t[4])a.insertAdjacentHTML("beforeend",LI);li.append(a);cr.append(li)})}

/* ---------- 12. footer glass ---------- */
glass(Q(".end-gl canvas"),{hue:()=>CORAL,rib:50,seed:31});
