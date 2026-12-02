/* TrainerTwin v18: the page is the product. Example content in the app; coaches, quotes and numbers are real. */
const RMO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const Q=(s,r=document)=>r.querySelector(s),QA=(s,r=document)=>[...r.querySelectorAll(s)];
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rnd=(i,a=1)=>Math.abs(Math.sin(i*12.9898+a*78.233)*43758.5453)%1;
const IC=k=>`<svg class="ico ${k}" aria-hidden="true"><use href="#i-${k}"/></svg>`,OK=`<svg class="okc" aria-hidden="true"><use href="#i-ok"/></svg>`;
const bars=n=>`<div class="wv">${Array.from({length:n},(_,i)=>`<i style="--h:${(.25+.75*Math.abs(Math.sin(i*.7)*Math.sin(i*.23+1))).toFixed(2)};--d:${(rnd(i,3)*.9).toFixed(2)}s"></i>`).join("")}</div>`;
const mmss=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
const G={course:'<svg viewBox="0 0 20 20"><rect x="2" y="2" width="7" height="7" rx="2"/><rect x="11" y="2" width="7" height="7" rx="2"/><rect x="2" y="11" width="7" height="7" rx="2"/><rect x="11" y="11" width="7" height="7" rx="2"/></svg>',
 video:'<svg viewBox="0 0 20 20"><rect x="1.5" y="3.5" width="17" height="13" rx="3.5"/><path d="M8.5 7.3v5.4L13 10z" class="f"/></svg>',
 book:'<svg viewBox="0 0 20 20"><path d="M10 5C8 3.5 5 3.3 2 4v12c3-.7 6-.5 8 1 2-1.5 5-1.7 8-1V4c-3-.7-6-.5-8 1zM10 5v12"/></svg>',
 posts:'<svg viewBox="0 0 20 20"><path d="M3 5h14M3 10h14M3 15h9"/></svg>'};

/* ---------- state ---------- */
const S={m:"tw",i:0,auto:!RMO,tok:0,vis:true};
const D={};const reset=()=>Object.assign(D,{src:[],style:new Set(),voice:false,set:[false,true,false],score:72,felt:0,off:0,live:false,per:-1,len:10,att:false,mail:true,rub:new Set([0,1,2,3]),pub:false,asg:false});reset();
const app=Q("#app"),scr=Q("#screen");
new IntersectionObserver(([e])=>S.vis=e.isIntersecting,{threshold:.25}).observe(app);

/* each step gets a context; anything async stops when the step changes */
const mk=()=>{const t=++S.tok,alive=()=>t===S.tok;
 const wait=ms=>new Promise((res,rej)=>{let left=ms,last=performance.now();const f=()=>{if(!alive()||!S.auto)return rej(0);const n=performance.now();if(S.vis&&!document.hidden)left-=n-last;last=n;left<=0?res():setTimeout(f,60)};setTimeout(f,60)});
 const tap=async el=>{if(!el||!alive())throw 0;el.classList.add("tap");await wait(420);el.classList.remove("tap");el.click()};
 const type=async(el,x,sp=24)=>{for(let i=1;i<=x.length;i++){if(!alive())throw 0;const v=x.slice(0,i);"value"in el?el.value=v:el.textContent=v;await wait(sp)}};
 return{alive,wait,tap,type}};
const foot=(hint,label,id="nx")=>`<div class="sc-f"><span class="hint">${hint}</span><button type="button" class="nx" id="${id}" disabled>${label}</button></div>`;
const next=()=>{const L=FLOW[S.m];if(S.i<L.length-1)go(S.m,S.i+1);else go(S.m==="tw"?"rp":"tw",0,true)};
const enable=(on=true)=>{const b=Q("#nx",scr);if(b){b.disabled=!on;b.onclick=next}};

/* ---------- the AI twin ---------- */
const SRC={video:["Your YouTube channel","86 videos"],course:["Sales Mastery, your course","24 lessons"],book:["Your book","PDF · 212 pages"],posts:["Your LinkedIn posts","140 posts"]},ORDER=["video","course","book","posts"];
const STYLE=["Ask before answering","Diagnose before presenting","Earn the next step","Lower resistance first","Use evidence, not promises","Help clients examine beliefs"];
const TOPIC=["Pricing and discounts","Following up","First calls","Objections","Pricing and discounts","Following up"];
const TW=[
 {t:"Knowledge",h:"Send us your work",p:"One link is enough: a course, a YouTube channel, a book, your posts. We read all of it. Nothing private is needed.",
  r(c){scr.innerHTML=`<div class="sc-h"><h3>Knowledge</h3><p>Connected sources</p></div>
   <div class="add"><input id="lnk" type="text" placeholder="Paste a link to your work" aria-label="Link to your work"><button type="button" class="b2" id="con">Connect</button></div>
   <div class="sug"><span>Or add</span>${ORDER.map(k=>`<button type="button" data-k="${k}">${{video:"A YouTube channel",course:"A course",book:"A book",posts:"Your posts"}[k]}</button>`).join("")}</div>
   <ul class="src" id="src"></ul>${foot("One link is enough. We find the rest.","Next: learn my style →")}`;
   const ul=Q("#src",scr),inp=Q("#lnk",scr);
   const add=k=>{if(!k||D.src.includes(k)&&ul.querySelector(`[data-k=${k}]`))return;if(!D.src.includes(k))D.src.push(k);const li=E("li");li.dataset.k=k;li.innerHTML=`<i class="sq">${G[k]}</i><span><b>${SRC[k][0]}</b><small>${SRC[k][1]}</small></span><em class="stt">Reading…</em>`;ul.append(li);Q(`.sug [data-k=${k}]`,scr).disabled=true;
    setTimeout(()=>{if(!c.alive())return;const s=Q(".stt",li);s.classList.add("done");s.innerHTML=OK+"Added";enable(ul.children.length>0)},RMO?0:1200)};
   D.src.slice().forEach(add);
   Q("#con",scr).onclick=()=>{add(ORDER.find(k=>!D.src.includes(k)));inp.value=""};
   inp.onkeydown=e=>{if(e.key==="Enter")Q("#con",scr).click()};
   QA(".sug button",scr).forEach(b=>b.onclick=()=>add(b.dataset.k));c.act={add}},
  async a(c){await c.wait(700);await c.type(Q("#lnk",scr),"youtube.com/@your-channel",40);await c.tap(Q("#con",scr));for(const k of["course","book","posts"]){if(D.src.includes(k))continue;await c.wait(900);await c.tap(Q(`.sug [data-k=${k}]`,scr))}await c.wait(2000);await c.tap(Q("#nx",scr))}},
 {t:"How you coach",h:"We learn how you coach",p:"Your beliefs, the topics you teach, the situations your clients face, and what you tell them to do. You keep what sounds like you.",
  r(c){scr.innerHTML=`<div class="sc-h"><h3>What we learned</h3><p>From ${Math.max(D.src.length,1)} source${D.src.length===1?"":"s"}</p></div>
   <div class="prog"><span>Reading your material</span><i><b></b></i><em>Done</em></div>
   <div class="lat"><p class="lb">Coaching style · tap what sounds like you</p><div class="chips" id="sty">${STYLE.map((s,i)=>`<button type="button" data-i="${i}" aria-pressed="${D.style.has(i)}">${s}</button>`).join("")}</div>
   <p class="lb">Topics you teach</p><ul class="tpc">${[["Pricing and discounts",.82],["Following up",.64],["First calls",.55],["Objections",.72]].map(([a,v])=>`<li><span>${a}</span><i><b style="--w:${v}"></b></i></li>`).join("")}</ul></div>
   ${foot("Taken from your material, not a template.","Next: your voice →")}`;
   QA("#sty button",scr).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;D.style.has(i)?D.style.delete(i):D.style.add(i);b.setAttribute("aria-pressed",D.style.has(i))});
   setTimeout(()=>{if(c.alive()){scr.classList.add("read");enable()}},RMO?0:1700)},
  async a(c){await c.wait(2400);for(const i of[0,2,4]){if(D.style.has(i))continue;await c.tap(Q(`#sty [data-i="${i}"]`,scr));await c.wait(450)}await c.wait(1100);await c.tap(Q("#nx",scr))}},
 {t:"Voice",h:"Your voice",p:"Read a few lines out loud. 20–30 seconds is enough, and your twin speaks in your voice.",
  r(c){scr.innerHTML=`<div class="sc-h"><h3>Voice</h3><p>Voice and avatar</p></div>
   <p class="lb">Read this out aloud</p><blockquote class="read">“The best follow-up isn’t a reminder. It’s a reason to talk again. Ask what changed on their side, then listen.”</blockquote>
   <div class="rec" id="rec"><button type="button" class="rb" id="rb" aria-label="Start recording"><i></i></button><div><b id="rt">Start recording</b><small id="rs">About 25 seconds</small></div>${bars(40)}</div>
   ${foot("Your voice stays yours.","Next: meet your twin →")}`;
   const rec=Q("#rec",scr),rt=Q("#rt",scr),rs=Q("#rs",scr),rb=Q("#rb",scr);
   const saved=()=>{rec.className="rec saved";rt.textContent="Your voice is saved.";rs.textContent="Your twins speak with it now.";rb.setAttribute("aria-label","Play voice sample");rb.onclick=()=>{rec.classList.add("play");setTimeout(()=>rec.classList.remove("play"),2600)};enable()};
   if(D.voice)return saved();
   rb.onclick=()=>{if(rec.classList.contains("on"))return;rec.className="rec on";rs.textContent="Recording";const t0=performance.now();const f=()=>{if(!c.alive())return;const s=(performance.now()-t0)/1000;if(s<3.6){rt.textContent=mmss(s*7);requestAnimationFrame(f)}else{rec.className="rec busy";rt.innerHTML='<span class="spin"></span>Cloning your voice…';rs.textContent="0:25 recorded";setTimeout(()=>{if(c.alive()){D.voice=true;saved()}},1600)}};RMO?(D.voice=true,saved()):f()}},
  async a(c){await c.wait(900);if(!D.voice){await c.tap(Q("#rb",scr));await c.wait(6000)}await c.tap(Q("#rb",scr));await c.wait(2800);await c.tap(Q("#nx",scr))}},
 {t:"Your twin",h:"Your twin is ready",p:"It answers only from your material, the way you coach. Anything outside it comes back to you, so you see what your people need.",
  r(c){const st=[...D.style].map(i=>STYLE[i]);scr.innerHTML=`<div class="sc-h"><h3>Your twin</h3><span class="pill ok">Ready</span></div>
   <div class="prof"><span class="av">${IC("tw")}</span><div><b>Your twin</b><small>Sales coaching · ${Math.max(D.src.length,1)} sources · your voice</small></div>${bars(18)}</div>
   <dl class="kv"><div><dt>Coaches like you</dt><dd>${(st.length?st:["Ask before answering"]).slice(0,2).join(" · ")}</dd></div><div><dt>Answers from</dt><dd>Only your material</dd></div><div><dt>Outside your material</dt><dd>Sends it back to you</dd></div></dl>
   <p class="lb">Twin settings</p><div class="tgl">${["Screen share before the call","Upload a file before the call","Upload during the call"].map((l,i)=>`<button type="button" data-i="${i}" aria-pressed="${D.set[i]}"><span>${l}</span><i></i></button>`).join("")}</div>
   ${foot("Next, you check it sounds like you.","Calibrate now →")}`;
   QA(".tgl button",scr).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;D.set[i]=!D.set[i];b.setAttribute("aria-pressed",D.set[i])});enable()},
  async a(c){await c.wait(1600);await c.tap(Q('.tgl [data-i="0"]',scr));await c.wait(1500);await c.tap(Q("#nx",scr))}},
 {t:"Calibrate",h:"Calibrate, then go live",p:"You talk to it like a learner and mark each answer. It learns from every mark, and nothing goes live until you approve it.",
  r(c){scr.innerHTML=`<div class="sc-h"><h3>Calibration</h3><p>Answers that felt like you</p></div>
   <div class="cal"><div class="score"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" class="trk"/><circle cx="60" cy="60" r="50" class="arc" pathLength="100" id="arc"/></svg><b id="pct">72%</b><small>felt like you</small></div>
    <div class="qc" id="qc"><div class="qh"><span id="qt"></span><small id="qn"></small></div><p class="qa2">Your twin is answering</p>${bars(30)}
     <div class="mkb"><button type="button" class="m ok" id="felt">${OK}Felt like you</button><button type="button" class="m off" id="off">Feels off</button></div>
     <div class="fx" id="fx"><label for="why">What felt off?</label><div class="fxr"><input id="why" type="text" placeholder="Say it how you’d say it"><button type="button" class="b2" id="send">Send</button></div></div></div></div>
   <div class="apv" id="apv"><span id="apt">Mark a few answers, then approve.</span><button type="button" class="b2 dk" id="appr" disabled>Approve and go live</button></div>
   ${foot("Your score keeps updating with every pack.","Now make a role-play →")}`;
   const q=()=>{const n=D.felt+D.off;Q("#qt",scr).textContent="Pack 1 · "+TOPIC[n%TOPIC.length];Q("#qn",scr).textContent=`Question ${n+1} of 10`;Q("#pct",scr).textContent=D.score+"%";Q("#arc",scr).style.strokeDashoffset=100-D.score;Q("#appr",scr).disabled=D.live||n<3;if(n>=3&&!D.live)Q("#apt",scr).textContent=`${D.felt} felt like you, ${D.off} fixed. Ready when you are.`};
   const live=()=>{const a=Q("#apv",scr);a.classList.add("live");a.innerHTML=`<span>${OK}<b>Your twin is live.</b></span><span class="url">trainertwin.com/t/your-name</span>`;Q("#qc",scr).classList.add("dim");enable()};
   Q("#felt",scr).onclick=()=>{D.felt++;D.score=Math.min(94,D.score+4);q()};
   Q("#off",scr).onclick=()=>{Q("#fx",scr).classList.add("on");Q("#why",scr).focus({preventScroll:true})};
   Q("#send",scr).onclick=()=>{D.off++;D.score=Math.min(94,D.score+2);Q("#fx",scr).classList.remove("on");Q("#why",scr).value="";q()};
   Q("#appr",scr).onclick=()=>{D.live=true;live()};
   q();if(D.live)live()},
  async a(c){await c.wait(1500);if(!D.live){await c.tap(Q("#felt",scr));await c.wait(1300);await c.tap(Q("#off",scr));await c.wait(500);await c.type(Q("#why",scr),"Too soft. Ask what changed on their side first.",28);await c.wait(400);await c.tap(Q("#send",scr));await c.wait(1300);await c.tap(Q("#felt",scr));await c.wait(1300);await c.tap(Q("#appr",scr))}await c.wait(2600);await c.tap(Q("#nx",scr))}}];

/* ---------- the role-play ---------- */
const PER=[["D","Daniel","A buyer · Calm, pushes on price"],["M","Meera","A hiring manager · Direct, probes for depth"],["J","Joel","A team lead · Quiet, holds back"]];
const RUB=["Asks what they compare","Holds the price","Trades, never gives","Agrees a next step","Names the cost of waiting","Summarises before closing"];
const BRIEF="A buyer who loved the demo, then asks for a discount. He already has approval for our price. My salespeople should hold the price and trade, never just give.";
const LRN=[["PS","Priya S.",3,.9],["AM","Arjun M.",2,.6],["LK","Lena K.",4,.8],["OH","Omar H.",1,.35],["ST","Sara T.",2,.5]];
const RP=[
 {t:"Describe it",h:"Describe the role play",p:"Say it in your own words: who they face, and what your people should do. The copilot writes the rest.",
  r(c){scr.innerHTML=`<div class="sc-h"><h3>New role play</h3><p>Copilot</p></div>
   <label class="lb" for="brief">Describe the role play</label><textarea id="brief" rows="4" placeholder="Who do your people face, and what should they do?"></textarea>
   <p class="lb">Choose a persona</p><div class="selbox">Leave it empty and the copilot picks the persona that fits.</div>
   <button type="button" class="b2 k wide" id="write">Write a role play from this, and publish it once I approve.</button>
   ${foot("Plain words are enough.","Next: choose a persona →")}`;
   const ta=Q("#brief",scr),w=Q("#write",scr);
   w.onclick=()=>{if(!ta.value.trim())ta.value=BRIEF;w.disabled=true;w.innerHTML='<span class="spin"></span>Writing the role play…';setTimeout(()=>{if(c.alive()){w.innerHTML=OK+"Role play written";enable()}},RMO?0:1600)}},
  async a(c){await c.wait(700);await c.type(Q("#brief",scr),BRIEF,16);await c.wait(500);await c.tap(Q("#write",scr));await c.wait(2600);await c.tap(Q("#nx",scr))}},
 {t:"Persona",h:"Choose who they’ll face",p:"A persona with a way of talking and a reason to push back. Pick one, or let the copilot choose.",
  r(c){scr.innerHTML=`<div class="sc-h"><h3>Choose a persona</h3><p>3 that fit</p></div>
   <div class="per" role="radiogroup">${PER.map(([i,n,d],k)=>`<button type="button" role="radio" data-k="${k}" aria-checked="${D.per===k}"><i>${i}</i><span><b>${n}</b><small>${d}</small></span><em>${OK}</em></button>`).join("")}</div>
   <p class="wr" id="wr">${OK}Character written</p>${foot("You can change it any time.","Next: set up the call →")}`;
   const pick=k=>{D.per=k;QA(".per button",scr).forEach(b=>b.setAttribute("aria-checked",+b.dataset.k===k));Q("#wr",scr).classList.add("on");enable()};
   QA(".per button",scr).forEach(b=>b.onclick=()=>pick(+b.dataset.k));if(D.per>=0)pick(D.per)},
  async a(c){await c.wait(1200);await c.tap(Q('.per [data-k="0"]',scr));await c.wait(1700);await c.tap(Q("#nx",scr))}},
 {t:"Set up",h:"Set up the call",p:"What they read before, how long it runs, and the rubric it’s scored on: the moves you teach.",
  r(c){scr.innerHTML=`<div class="sc-h"><h3>The discount request</h3><span class="pill" id="pst">${D.pub?"Published":"Draft"}</span></div>
   <div class="cfg"><div class="row"><span>Before the call · Learner brief</span><b>Hold the price</b></div>
   <div class="row"><span>During the call · Call length</span><span class="segm">${[5,10,15].map(n=>`<button type="button" data-n="${n}" aria-pressed="${D.len===n}">${n} min</button>`).join("")}</span></div>
   <div class="row"><span>During the call · Allow file attachments</span><button type="button" class="sw" id="att" aria-pressed="${D.att}" aria-label="Allow file attachments"><i></i></button></div>
   <div class="row"><span>After the call · Email the report to the learner</span><button type="button" class="sw" id="mail" aria-pressed="${D.mail}" aria-label="Email the report"><i></i></button></div></div>
   <p class="lb">Scoring rubric · the moves you teach</p><div class="chips" id="rub">${RUB.map((r,i)=>`<button type="button" data-i="${i}" aria-pressed="${D.rub.has(i)}">${r}</button>`).join("")}</div>
   <button type="button" class="b2 dk" id="pub">${D.pub?OK+"Published":"Publish"}</button>
   ${foot("Nothing goes to learners until you publish.","Next: practise →")}`;
   QA(".segm button",scr).forEach(b=>b.onclick=()=>{D.len=+b.dataset.n;QA(".segm button",scr).forEach(x=>x.setAttribute("aria-pressed",x===b))});
   [["att","att"],["mail","mail"]].forEach(([id,k])=>Q("#"+id,scr).onclick=e=>{D[k]=!D[k];e.currentTarget.setAttribute("aria-pressed",D[k])});
   QA("#rub button",scr).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;D.rub.has(i)?D.rub.delete(i):D.rub.add(i);b.setAttribute("aria-pressed",D.rub.has(i))});
   const p=Q("#pub",scr);p.onclick=()=>{D.pub=true;p.innerHTML=OK+"Published";p.disabled=true;Q("#pst",scr).textContent="Published";enable()};if(D.pub){p.disabled=true;enable()}},
  async a(c){await c.wait(1100);await c.tap(Q('#rub [data-i="4"]',scr));await c.wait(800);await c.tap(Q("#att",scr));await c.wait(900);if(!D.pub)await c.tap(Q("#pub",scr));await c.wait(1300);await c.tap(Q("#nx",scr))}},
 {t:"Practise",h:"They practise out loud",p:"By voice, as many times as they need. The persona reacts to what they say, the way a real buyer would.",
  r(c){const p=PER[Math.max(D.per,0)];scr.innerHTML=`<div class="sc-h"><h3>Practice call</h3><p>The discount request</p></div>
   <div class="call" id="call"><span class="cav">${p[0]}<i></i></span><b>${p[1]}, ${p[2].split(" · ")[0].toLowerCase()}</b><small id="ctm">${D.len} min · by voice</small>
    <div class="lanes"><div class="ln la"><span>Learner</span>${bars(30)}</div><div class="ln lb2"><span>${p[1]}</span>${bars(30)}</div></div>
    <button type="button" class="b2 k big" id="cb">Start practice call</button></div>${foot("No script. They talk, the persona reacts.","See the report →")}`;
   const call=Q("#call",scr),cb=Q("#cb",scr),tm=Q("#ctm",scr);let s=0,iv=0;
   cb.onclick=()=>{if(!call.classList.contains("on")){call.classList.add("on");cb.textContent="End call";cb.classList.replace("k","red");iv=setInterval(()=>{if(!c.alive())return clearInterval(iv);tm.textContent=mmss(++s+92)},1000)}else{clearInterval(iv);call.classList.replace("on","ended");cb.disabled=true;cb.textContent="Call ended";enable()}}},
  async a(c){await c.wait(900);await c.tap(Q("#cb",scr));await c.wait(6500);await c.tap(Q("#cb",scr));await c.wait(900);await c.tap(Q("#nx",scr))}},
 {t:"Report",h:"A report in your method",p:"Scored on your rubric: what went well, what to work on, and the one thing to try next time.",
  r(c){scr.innerHTML=`<div class="sc-h"><h3>Report</h3><p>The discount request</p></div>
   <div class="rep"><div class="rs"><b>3<small> of 4</small></b><span>moves in your method</span></div>
   <ul class="rub">${[["Asks what they compare","Missed","tmiss"],["Holds the price","Partly","tpart"],["Trades, never gives","Met","tmet"],["Agrees a next step","Met","tmet"]].map(([a,b,k],i)=>`<li><span>${a}</span><em class="t ${k}" style="--dl:${.2+i*.2}s">${b}</em></li>`).join("")}</ul></div>
   <div class="rq" style="--dl:1s"><small>What went well</small><p>Stayed calm when the price came up.</p></div>
   <div class="rq hi" style="--dl:1.2s"><small>Biggest opportunity</small><p>Find out what he’s comparing before you talk numbers.</p></div>
   ${foot("Emailed to the learner, and saved for you.","Assign to your team →")}`;enable()},
  async a(c){await c.wait(4200);await c.tap(Q("#nx",scr))}},
 {t:"Assign",h:"Assign it, and see where they’re stuck",p:"Send it to your people. You see who practised, how they did, and the move most of them miss.",
  r(c){scr.innerHTML=`<div class="sc-h"><h3>Assign roleplay</h3><button type="button" class="b2 k" id="asg">Assign</button></div>
   <button type="button" class="all" id="all">Select all</button>
   <ul class="lrn" id="lrn">${LRN.map(([i,n,k,v],x)=>`<li><label><input type="checkbox" data-x="${x}"><i>${i}</i><b>${n}</b></label><span class="ps">Not assigned</span><em><b style="--w:${v}"></b></em></li>`).join("")}</ul>
   <div class="miss" id="miss"><small>Most missed across your team</small><b>Trades, never gives</b></div>
   ${foot("You see every session, and what they ask most.","Start again with the twin ↺")}`;
   const ul=Q("#lrn",scr);Q("#all",scr).onclick=()=>QA("input",ul).forEach(x=>x.checked=true);
   const done=()=>{QA("li",ul).forEach((li,x)=>{const on=Q("input",li).checked||D.asg;if(!on)return;Q(".ps",li).textContent="Assigned";setTimeout(()=>{if(!c.alive())return;li.classList.add("pr");Q(".ps",li).textContent=`Practised ${LRN[x][2]}×`},700+x*180)});setTimeout(()=>{if(c.alive()){Q("#miss",scr).classList.add("on");enable()}},1800)};
   Q("#asg",scr).onclick=()=>{if(!QA("input:checked",ul).length)QA("input",ul).forEach(x=>x.checked=true);D.asg=true;done()};if(D.asg){QA("input",ul).forEach(x=>x.checked=true);done()}},
  async a(c){await c.wait(900);await c.tap(Q("#all",scr));await c.wait(700);await c.tap(Q("#asg",scr));await c.wait(4600);await c.tap(Q("#nx",scr))}}];
const FLOW={tw:TW,rp:RP},NAME={tw:"AI twin",rp:"Role-play"};

/* ---------- sidebar, guide, and moving between steps ---------- */
const nav=Q("#steps");
nav.innerHTML=Object.entries(FLOW).map(([m,L])=>`<div class="grp ${m}"><p>${IC(m)}${NAME[m]}</p>${L.map((s,i)=>`<button type="button" data-m="${m}" data-i="${i}"><span class="n">${i+1}</span>${s.t}</button>`).join("")}</div>`).join("");
QA("button",nav).forEach(b=>b.onclick=()=>go(b.dataset.m,+b.dataset.i));
QA(".mode button").forEach(b=>b.onclick=()=>go(b.dataset.m,0));
function go(m,i,loop){if(loop&&m==="tw")reset();S.m=m;S.i=i;const L=FLOW[m],s=L[i];app.className="app "+m;document.body.dataset.m=m;scr.className="screen";
 QA(".mode button").forEach(b=>b.setAttribute("aria-selected",b.dataset.m===m));
 QA("button",nav).forEach(b=>{const same=b.dataset.m===m,k=+b.dataset.i;b.classList.toggle("on",same&&k===i);b.classList.toggle("dn",same&&k<i);b.setAttribute("aria-current",same&&k===i?"step":"false")});
 {const sd=Q(".side"),on=Q("button.on",nav);if(sd.scrollWidth>sd.clientWidth&&on)sd.scrollTo({left:on.offsetLeft-sd.offsetLeft-40,behavior:RMO?"auto":"smooth"})}
 Q("#crumb").innerHTML=`${IC(m)}${NAME[m]} <span>/</span> ${s.t}`;Q("#cnt").textContent=`Step ${i+1} of ${L.length}`;
 Q("#gK").textContent=`${NAME[m]} · step ${i+1} of ${L.length}`;Q("#gH").textContent=s.h;Q("#gP").textContent=s.p;
 Q("#gN").innerHTML=L.map((_,k)=>`<i class="${k<i?"d":k===i?"c":""}"></i>`).join("");
 const c=mk();s.r(c);scr.animate&&!RMO&&scr.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:380,easing:"cubic-bezier(.23,1,.32,1)"});
 if(S.auto)s.a(c).catch(()=>{})}
/* any touch inside the app hands control to the visitor */
const autoBtn=Q("#auto");const showAuto=()=>{autoBtn.classList.toggle("off",!S.auto);Q(".tx",autoBtn).textContent=S.auto?"Playing by itself · click anything to take over":"You’re in control · play it again"};
app.addEventListener("pointerdown",()=>{if(S.auto){S.auto=false;showAuto()}},{capture:true});
app.addEventListener("keydown",()=>{if(S.auto){S.auto=false;showAuto()}},{capture:true});
autoBtn.onclick=()=>{S.auto=!S.auto;showAuto();go(S.m,S.i)};
/* the guide keeps its tallest height, so the app never jumps when the words change */
const guide=Q("#guide");const fitGuide=()=>{guide.style.minHeight="";const keep=[Q("#gK").textContent,Q("#gH").textContent,Q("#gP").textContent];let mx=0;Object.entries(FLOW).forEach(([m,L])=>L.forEach((s,i)=>{Q("#gK").textContent=`${NAME[m]} · step ${i+1} of ${L.length}`;Q("#gH").textContent=s.h;Q("#gP").textContent=s.p;mx=Math.max(mx,guide.offsetHeight)}));[Q("#gK").textContent,Q("#gH").textContent,Q("#gP").textContent]=keep;guide.style.minHeight=mx+"px"};
let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fitGuide,150)});document.fonts.ready.then(fitGuide);
showAuto();go("tw",0);fitGuide();

/* ---------- the dock: everything else, as tabs ---------- */
const tabs=QA("#tabs button"),panels=QA(".panel");
const tab=t=>{tabs.forEach(b=>b.setAttribute("aria-selected",b.dataset.t===t));panels.forEach(p=>p.hidden=p.dataset.p!==t)};
tabs.forEach(b=>b.onclick=()=>tab(b.dataset.t));
QA("[data-go=book]").forEach(b=>b.onclick=()=>{tab("book");Q("#dock").scrollIntoView({behavior:RMO?"auto":"smooth"})});

{const fl=Q("#fl");(window.FIELDS||[]).forEach(f=>{const r=f.needs.find(n=>n.m==="role"),li=E("li");li.innerHTML=`<div><h3>${f.label}</h3><p>${f.who.replace("L&D","L&amp;D")}, and their ${f.learners}</p></div><span class="tag tw">${IC("tw")}A twin for ${f.learners}</span><span class="tag rp">${IC("rp")}${r.t.replace(/[“”]/g,"")}</span>`;fl.append(li)})}

const PEOPLE={};(window.FIELDS||[]).forEach(f=>f.coaches.forEach(c=>PEOPLE[c.n]=c));
const IMG={"Olga Sinenko":"olga-sinenko","Flo Akinbiyi":"flo-akinbiyi","Shehzad Mukadam":"shehzad-mukadam","Marcus Cauchi":"marcus-cauchi","Bevan Broadbent":"bevan-broadbent","Clive Miller":"clive-miller","Vasanth Bhat":"vasanth-bhat","Prathosh A P":"prathosh-a-p","Jameel":"jameel","Natalie Serebrennik":"natalie-serebrennik","Gopal RajGuru":"gopal-rajguru","Antoni Lacinai":"antoni-lacinai","Seán Weafer":"sean-weafer","Daniele Ponzo":"daniele-ponzo","Tony Latimer":"tony-latimer","Darren Mitchell":"darren-mitchell","Aishwarya Naresh Reganti":"aishwarya-reganti"};
const ROLE={"Aishwarya Naresh Reganti":"Founder and CEO, LevelUp Labs","Prathosh A P":"ML professor, IISc","Flo Akinbiyi":"Communication coach","Shehzad Mukadam":"Sales trainer","Bevan Broadbent":"Founder coach","Clive Miller":"Complex B2B sales coach","Antoni Lacinai":"Communication coach","Daniele Ponzo":"English coach for IT professionals","Darren Mitchell":"Sales leadership coach","Tony Latimer":"Leadership coach","Seán Weafer":"Sales and leadership mentor"};
const LIVE=new Set(["Olga Sinenko","Vasanth Bhat"]);
{const ct=Q("#ctry");[["UAE",["Olga Sinenko","Flo Akinbiyi","Shehzad Mukadam"]],["UK",["Marcus Cauchi","Bevan Broadbent","Clive Miller"]],["India",["Vasanth Bhat","Prathosh A P"]],["Canada",["Jameel","Natalie Serebrennik"]],["Switzerland",["Gopal RajGuru"]],["Sweden",["Antoni Lacinai"]],["Ireland",["Seán Weafer"]],["Italy",["Daniele Ponzo"]],["Singapore",["Tony Latimer"]],["Australia",["Darren Mitchell"]],["US",["Aishwarya Naresh Reganti"]]].forEach(([n,ps])=>{
  ps.forEach(p=>{const d=E("div","co"),im=E("img");im.src="img/"+IMG[p]+".jpg";im.alt="";im.width=48;im.height=48;im.loading="lazy";const r=(PEOPLE[p]&&PEOPLE[p].r||ROLE[p]||"").replace(/, [A-Z][\w ]+$/,"");const b=E("b","",p);if(LIVE.has(p))b.append(E("span","live-t","Live"));d.append(im,b,E("small","",r),E("span","cn",n));ct.append(d)})})}

{const qa=Q("#qa");[["Is it really ready in 7 days?","Yes, for your first version. We build it from work you’ve already made public, and you check it before anyone else sees it."],...(window.FAQ||[])].forEach(([q,a],i)=>{const d=E("details");d.name="faq";if(!i)d.open=true;const s=E("summary");s.append(E("span","",q),E("i"));d.append(s,E("p","",a));qa.append(d)})}

{const cr=Q("#crew");(window.TEAM||[]).forEach(t=>{const li=E("li"),a=E(t[4]?"a":"div");if(t[4]){a.href="https://www.linkedin.com/in/"+t[4]+"/";a.target="_blank";a.rel="noopener";a.setAttribute("aria-label",t[0]+" on LinkedIn")}a.append(E("b","",t[0]),E("span","",t[1]),E("small","",t[2]));li.append(a);cr.append(li)})}

/* booking */
{const pk=Q("#pick"),t0=new Date();t0.setHours(0,0,0,0);let mon=new Date(t0.getFullYear(),t0.getMonth(),1),day=null,slot=null;
 const free=d=>d>t0&&d.getDay()%6&&(d-t0)/864e5<45,D2=d=>d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),T=d=>d.toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"});
 const slots=d=>[10,11,12,14,15,16,17].map(h=>{const s=new Date(d);s.setHours(h,0,0,0);return s});
 const zone=(Intl.DateTimeFormat().resolvedOptions().timeZone||"Asia/Kolkata").split("/").pop().replace(/_/g," ").replace("Calcutta","Kolkata");
 while(![...Array(31)].some((_,i)=>{const d=new Date(mon.getFullYear(),mon.getMonth(),i+1);return d.getMonth()===mon.getMonth()&&free(d)}))mon=new Date(mon.getFullYear(),mon.getMonth()+1,1);
 const ar=(x,l,f,dis)=>{const b=E("button","ar",x);b.type="button";b.setAttribute("aria-label",l);b.disabled=dis;b.onclick=f;return b};
 const draw=()=>{pk.replaceChildren();const h=E("header"),nv=E("div"),g=E("div","gr"),sl=E("div","slots");
  const mv=k=>()=>{mon=new Date(mon.getFullYear(),mon.getMonth()+k,1);day=null;slot=null;draw()};
  nv.append(ar("‹","Previous month",mv(-1),mon<=new Date(t0.getFullYear(),t0.getMonth(),1)),ar("›","Next month",mv(1),mon>=new Date(t0.getFullYear(),t0.getMonth()+1,1)));
  h.append(E("b","","Select a date and time"),nv);g.append(E("b","mon",mon.toLocaleDateString("en-GB",{month:"long",year:"numeric"})));
  "Mon Tue Wed Thu Fri Sat Sun".split(" ").forEach(x=>g.append(E("small","",x)));for(let i=(mon.getDay()+6)%7;i--;)g.append(E("span"));
  const n=new Date(mon.getFullYear(),mon.getMonth()+1,0).getDate(),all=[...Array(n)].map((_,i)=>new Date(mon.getFullYear(),mon.getMonth(),i+1));if(!day)day=all.find(free);
  all.forEach(d=>{const b=E("button","",d.getDate());b.type="button";b.disabled=!free(d);b.setAttribute("aria-label",D2(d));b.setAttribute("aria-pressed",!!day&&+d===+day);b.onclick=()=>{day=d;slot=null;draw();Q(".gr [aria-pressed=true]",pk).focus({preventScroll:true})};g.append(b)});
  sl.append(E("b","",D2(day)));slots(day).forEach(s=>{if(slot&&+s===+slot){const row=E("div","pair2");const a=E("button","",T(s));a.type="button";a.setAttribute("aria-pressed","true");a.onclick=()=>{slot=null;draw()};const nx=E("button","go2","Next");nx.type="button";nx.onclick=done;row.append(a,nx);sl.append(row)}else{const b=E("button","",T(s));b.type="button";b.setAttribute("aria-label",D2(s)+", "+T(s));b.onclick=()=>{slot=s;draw();Q(".slots .go2",pk).focus({preventScroll:true})};sl.append(b)}});
  pk.append(h,g,sl,E("p","z","Times shown in "+zone))};
 const done=()=>{pk.replaceChildren();const d=E("div","fin"),bk=E("button","","Pick another time");bk.type="button";bk.onclick=()=>{slot=null;draw()};d.append(E("h3","","See you then."),E("p","",D2(slot)+", "+T(slot)+". 30 minutes, video call."),E("p","","This is a prototype, so nothing was sent."),bk);pk.append(d)};
 draw()}
