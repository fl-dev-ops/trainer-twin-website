/* v18 · 1 Moment */
(() => {
const { Q, QA, E, type, loop, reduced } = K;

/* hero: three moments on one card */
const stage = Q("#stage"), say = Q("#say"), sayWho = Q("#sayWho"), capT = Q("#capT"), capS = Q("#capS"), bubble = Q(".m-say");
const M = [
  { k: "tw", who: "A salesperson asks your twin", line: "They want it cheaper. What do I say first?", t: "AI twin", s: "Your answers, in your voice, at 11pm before the meeting." },
  { k: "rp", who: "Daniel, a role-play buyer", line: "We like it. But the other agency came in fifteen percent lower.", t: "Role-play", s: "A buyer who pushes back, so the real one doesn’t surprise them." },
  { k: "tw", who: "The debrief, in your method", line: "You offered a discount before asking a single question.", t: "Debrief", s: "What they did, what they missed, and one thing to try next time." }
];
const modes = QA(".m-modes button");
let mi = 0, mt = null, busy = 0;
const show = async i => {
  const id = ++busy; mi = i; const m = M[i];
  modes.forEach((b, j) => b.classList.toggle("on", j === i));
  stage.classList.toggle("rp", m.k === "rp");
  bubble.classList.add("hide");
  await new Promise(r => setTimeout(r, 380)); if (id !== busy) return;
  capT.textContent = m.t; capS.textContent = m.s; sayWho.textContent = m.who; say.textContent = "";
  bubble.classList.remove("hide"); stage.classList.add("talk");
  await type(say, m.line, 32); if (id !== busy) return;
  stage.classList.remove("talk");
};
const next = () => show((mi + 1) % M.length);
modes.forEach((b, j) => b.onclick = () => { show(j); clearInterval(mt); mt = setInterval(next, 6500); });
show(0); mt = setInterval(next, 6500);

/* capability cards: waveform bars, peek at the hidden reason */
QA(".v-wave").forEach(w => { for (let i = 0; i < 34; i++) { const b = E("i"); const x = Math.sin(i * .55) * .5 + .5; b.style.setProperty("--h", (14 + x * 60 + (i % 3) * 6) + "px"); b.style.setProperty("--d", (-(i * 0.09)).toFixed(2) + "s"); w.append(b); } });
const who = Q(".v-who"); if (who) { const card = who.closest(".m-card"); loop(card, 3200, () => card.classList.toggle("peek")); }

/* loop panel */
const pills = QA(".m-pill"), wins = QA(".w"), winT = Q("#winT"), askT = Q("#askT");
const TITLES = ["Ask your coach", "Practise", "Your debrief", "Coach view"];
QA(".w-bars").forEach(w => { for (let i = 0; i < 40; i++) { const b = E("i"); b.style.setProperty("--h", (8 + Math.abs(Math.sin(i * .7)) * 28) + "px"); b.style.setProperty("--d", (-(i * .07)).toFixed(2) + "s"); w.append(b); } });
let li = 0, lt;
const step = i => {
  li = i; pills.forEach((p, j) => p.classList.toggle("on", j === i)); wins.forEach((w, j) => w.classList.toggle("on", j === i)); winT.textContent = TITLES[i];
  if (i === 0) type(askT, "What do I say after they hear the price?", 38);
};
pills.forEach((p, j) => p.onclick = () => { step(j); });
const loopEl = Q("#loop"); let started = false;
K.inView(loopEl, () => { if (!started) { started = true; step(0); } });
loop(loopEl, 5000, () => step((li + 1) % 4));

/* week */
const wkItems = QA("#wkList li"), wks = QA(".wk"); let wi = 0;
const wk = i => { wi = i; wkItems.forEach((l, j) => { l.classList.remove("on"); if (j === i) { void l.offsetWidth; l.classList.add("on"); } }); wks.forEach((w, j) => w.classList.toggle("on", j === i)); };
wkItems.forEach((l, j) => Q("button", l).onclick = () => wk(j));
loop(Q("#week"), 5000, () => wk((wi + 1) % 3));

/* proof: Olga left, voices stacked right */
Q("#pfQ").innerHTML = `<blockquote>“I finished 2 sessions. Feels good enough to be honest.”</blockquote><figcaption><b>Olga Sinenko</b>Real-estate sales coach, Dubai · after checking her twin</figcaption>`;
const S = [
  `<div class="grain g-peach shot"><img src="../kit/img/olga-whatsapp.jpg" alt="Olga on WhatsApp: I finished 2 sessions. Feels good enough to be honest."></div><span class="tag">Olga’s message to our team, on WhatsApp</span>`,
  `<div class="grain g-peach"><p class="big">“I just send a screenshot of the chat with the buyer, and the twin replies with what should be next.”</p><p style="color:#5a2c18;margin-top:14px">E. · a learner using Olga’s twin</p></div>`,
  `<div class="grain g-blue"><p class="big">“The analysis is very good.”</p><p style="color:#1c2c6a;margin-top:14px">Prathosh A P · Assoc. Prof., IISc, on our coaching method</p></div>`,
  `<div class="grain g-dusk"><p class="big">“You have created an interesting product…”</p><p style="color:#3a2f4a;margin-top:14px">Gopal RajGuru · sales, leadership and negotiation coach</p></div>`
];
const stack = Q("#pfS"); const cards = S.map(h => { const c = E("div", "m-sc", h); stack.append(c); return c; });
let pi = 0;
const lay = () => cards.forEach((c, j) => { const p = (j - pi + cards.length) % cards.length; c.dataset.p = p; c.style.zIndex = 10 - p; c.setAttribute("aria-hidden", p ? "true" : "false"); });
Q("#pfN").onclick = () => { pi = (pi + 1) % cards.length; lay(); };
Q("#pfP").onclick = () => { pi = (pi - 1 + cards.length) % cards.length; lay(); };
lay();

/* fields: list left, one card right, every 4 seconds */
const F = window.FIELDS || [], fl = Q("#flList"), fv = Q("#flV"), fc = Q("#flCard");
const BG = ["g-peach", "g-blue", "g-dusk", "g-peach", "g-blue", "g-dusk"];
const lines = {
  sales: "Salespeople ask what to say after the price, and practise a buyer who wants a discount.",
  career: "Candidates prepare the night before, and practise the interview question they dread.",
  leadership: "Managers think a decision through, and rehearse the feedback they’ve been putting off.",
  speaking: "Speakers find the point of their talk, and rehearse in front of a board that interrupts.",
  teaching: "Students clear doubts after class, and defend their thinking to a tough examiner.",
  teams: "New staff get answers on the job, and practise an upset customer before day one."
};
F.forEach((f, i) => { const li = E("li"); li.innerHTML = `<button><b>${f.label}</b><i class="bar"></i></button>`; Q("button", li).onclick = () => field(i); fl.append(li); });
let fi = 0;
const field = i => {
  fi = i; const f = F[i];
  QA("li", fl).forEach((l, j) => { l.classList.remove("on"); if (j === i) { void l.offsetWidth; l.classList.add("on"); } });
  BG.forEach(b => fv.classList.remove(b)); fv.classList.add(BG[i]);
  fc.classList.add("fade");
  setTimeout(() => {
    const roles = f.needs.filter(n => n.m === "role").slice(0, 2);
    fc.innerHTML = `<small>${f.who}</small><p style="font-size:1.08rem;line-height:1.4">${lines[f.id] || ""}</p>
      <div class="tw"><h4><i class="ic tw"></i>They ask the twin</h4><ul>${f.asks.slice(0, 2).map(a => `<li>${a}</li>`).join("")}</ul></div>
      <div class="rp"><h4><i class="ic rp"></i>They practise with</h4><ul>${roles.map(r => `<li>${r.p} · <span style="color:var(--soft)">${r.t.replace(/[“”]/g, "")}</span></li>`).join("")}</ul></div>`;
    fc.classList.remove("fade");
  }, 300);
};
field(0);
loop(Q("#fields"), 4000, () => field((fi + 1) % F.length));

/* coaches: faces live here and nowhere else */
const C = K.coaches(), faces = Q("#faces"), cl = Q("#cList");
["olga-sinenko", "vasanth-bhat", "antoni-lacinai", "tony-latimer", "flo-akinbiyi"].forEach(p => { const im = E("img"); im.src = "../kit/img/" + p + ".jpg"; im.alt = ""; faces.append(im); });
const card = c => `<li><img src="${c.img}" alt="" loading="lazy"><b>${c.name}</b><span>${c.role}</span><small class="${c.live ? "live" : ""}">${c.live ? "Live with clients · " : ""}${c.country}</small></li>`;
const half = Math.ceil(C.length / 2);
[C.slice(0, half), C.slice(half)].forEach((set, r) => { const row = E("ul", "m-row" + (r ? " r2" : "")); row.innerHTML = set.map(card).join("") + set.map(card).join("").replace(/<li>/g, '<li aria-hidden="true">'); cl.append(row); });
})();
