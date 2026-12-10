/* v18 · 2 Pair */
(() => {
const { Q, QA, E, type, loop } = K;

/* hero pair: questions typed into the twin, people rotating on the role-play side */
QA(".p-wave").forEach(w => K.bars(w, 38, 70, 16));
QA(".p-wave2").forEach(w => K.bars(w, 38, 80, 16));
const ASKS = ["What do I say after the price?", "They went quiet for nine days. Now what?", "How do I open the call without sounding scripted?"];
let ai = 0; const twQ = Q("#twQ");
const ask = () => type(twQ, ASKS[ai++ % ASKS.length], 34);
ask(); loop(Q(".p-pair"), 5200, ask);
const P = [["D", "Daniel, a buyer", "The discount request", "He already has approval for your price."], ["M", "Meera, a hiring manager", "“Tell me about a failure”", "She’s listening for what you changed afterwards."], ["A", "Anika, a senior engineer", "The overdue conversation", "She’s caring for a parent and hasn’t told anyone."]];
let pi = 0; const card = Q(".p-persona");
const person = () => {
  card.classList.add("fade"); card.classList.remove("peek");
  setTimeout(() => { const [a, n, s, h] = P[++pi % P.length]; Q("#rpAv").textContent = a; Q("#rpN").textContent = n; Q("#rpS").textContent = s; Q("#rpH").textContent = h; card.classList.remove("fade"); setTimeout(() => card.classList.add("peek"), 1600); }, 350);
};
setTimeout(() => card.classList.add("peek"), 1600);
loop(Q(".p-pair"), 5200, person);

/* how it works: tabs, list, one stage */
const T = {
  tw: { t: "AI twin", s: "You, answering their questions", items: [["It sounds like you", "Your voice, your phrases, the way you’d push back. They can type or call."], ["It only answers from your work", "Anything you don’t teach, it says so and passes the question to you."], ["You see what they ask", "Every question, grouped, so you know what to teach next session."]] },
  rp: { t: "Role-play", s: "Someone they practise on", items: [["People with a reason of their own", "Each one wants something they won’t say. Your learner has to find it."], ["A debrief in your method", "Not a generic score. What they did, what they missed, one thing to try next."], ["Harder each time", "Start gentle. When they’re ready, the same person pushes back harder."]] }
};
const seg = Q(".p-seg"), intro = Q("#howIntro"), list = Q("#howList"), stages = QA(".ps");
let tab = "tw", idx = 0;
const draw = () => {
  seg.classList.toggle("rp", tab === "rp"); QA("button", seg).forEach(b => b.classList.toggle("on", b.dataset.t === tab));
  intro.className = "p-intro " + tab; intro.innerHTML = `<span class="p-mk"><i class="ic ${tab} wh"></i></span><div><b>${T[tab].t}</b><span>${T[tab].s}</span></div>`;
  list.innerHTML = ""; T[tab].items.forEach(([b, p], j) => { const li = E("li", j === idx ? "on" : "", `<button><b>${b}</b><p>${p}</p></button>`); Q("button", li).onclick = () => { idx = j; draw(); }; list.append(li); });
  stages.forEach(s => s.classList.toggle("on", s.dataset.k === tab + idx));
};
QA("button", seg).forEach(b => b.onclick = () => { tab = b.dataset.t; idx = 0; draw(); });
draw();
loop(Q("#how"), 4200, () => { idx++; if (idx > 2) { idx = 0; tab = tab === "tw" ? "rp" : "tw"; } draw(); });

/* fields: six cards, each swapping one question and one role-play */
const BG = ["g-peach", "g-blue", "g-dusk", "g-blue", "g-peach", "g-dusk"];
const fg = Q("#fg"), boxes = [];
(window.FIELDS || []).forEach((f, i) => {
  const roles = f.needs.filter(n => n.m === "role");
  const c = E("article", "p-f", `<div class="grain ${BG[i]}"><p class="q"><small><i class="ic tw"></i>They ask the twin</small><span></span></p><p class="q r"><small><i class="ic rp"></i>They practise with</small><span></span></p></div><h3>${f.label}</h3><p>${f.who}</p>`);
  c.dataset.reveal = ""; fg.append(c);
  const [a, b] = QA(".q span", c); let k = 0;
  const set = () => { a.textContent = f.asks[k % f.asks.length]; const r = roles[k % roles.length]; b.textContent = r.p; };
  set(); boxes.push({ c, next: () => { k++; QA(".q", c).forEach(q => q.classList.add("fade")); setTimeout(() => { set(); QA(".q", c).forEach(q => q.classList.remove("fade")); }, 400); } });
});
let bi = 0; loop(fg, 1400, () => { boxes[bi % boxes.length].next(); bi++; });

/* coaches by country */
const by = {}; K.coaches().forEach(c => (by[c.country] = by[c.country] || []).push(c));
const tbl = Q("#tbl");
Object.entries(by).sort((a, b) => b[1].length - a[1].length).forEach(([ctry, cs]) => {
  tbl.append(E("div", "p-row", `<h3>${ctry}<small>${cs.length}</small></h3><ul>${cs.map(c => `<li><img src="${c.img}" alt="" loading="lazy"><span><b>${c.name}</b><span class="${c.live ? "live" : ""}">${c.live ? "Live with clients" : c.role}</span></span></li>`).join("")}</ul>`));
});
tbl.append(E("div", "p-row you", `<b>Your country next?</b><a href="#book">Book a call →</a>`));
})();
