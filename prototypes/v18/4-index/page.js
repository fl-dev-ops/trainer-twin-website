/* v18 · 4 Index */
(() => {
const { Q, QA, E, loop } = K;

/* the panel: a twin call, then a role-play call, with what each can do */
const show = Q("#show"), wave = Q(".x-wave");
K.bars(wave, 54, 54, 8);
QA(".x-rows .v-wave").forEach(w => K.bars(w, 34, 50, 10));
const MODE = {
  tw: { av: '<i class="ic tw lg"></i>', t: "Calling your coach’s twin", s: "Sales coaching", tag: "In your coach’s voice" },
  rp: { av: "D", t: "Practising with Daniel, a buyer", s: "The discount request · Realistic", tag: "Debrief when you hang up" }
};
let mode = "tw", sec = 0, more = 0;
const items = QA("#more li");
const set = m => {
  mode = m; sec = 0; show.classList.remove("tw", "rp"); show.classList.add(m);
  QA(".x-seg button", show).forEach(b => b.classList.toggle("on", b.dataset.m === m));
  const d = MODE[m]; Q("#cAv").innerHTML = d.av; Q("#cT").textContent = d.t; Q("#cS").textContent = d.s; Q("#cTag").textContent = d.tag;
  more = m === "tw" ? 0 : 3; items.forEach((li, j) => li.classList.toggle("on", j === more));
};
QA(".x-seg button", show).forEach(b => b.onclick = () => set(b.dataset.m));
set("tw");
loop(show, 1000, () => {
  sec++; Q("#cTm").textContent = "00:" + String(sec).padStart(2, "0");
  if (sec % 2 === 0) { const base = mode === "tw" ? 0 : 3; more = base + ((more - base + 1) % 3); items.forEach((li, j) => li.classList.toggle("on", j === more)); }
  if (sec >= 6) set(mode === "tw" ? "rp" : "tw");
});

/* fields table, one row lit at a time */
const tb = Q("#tbody"), rows = [];
(window.FIELDS || []).forEach(f => {
  const roles = f.needs.filter(n => n.m === "role");
  const r = E("div", "x-tr", `<span><b>${f.label}</b><small>${f.who}</small></span><ul>${f.asks.map(a => `<li class="a">${a}</li>`).join("")}</ul><ul>${roles.map(x => `<li class="r">${x.p}</li>`).join("")}</ul>`);
  r.setAttribute("role", "row"); tb.append(r); rows.push(r);
});
let ri = 0; rows[0].classList.add("on");
loop(tb, 4000, () => { rows[ri].classList.remove("on"); ri = (ri + 1) % rows.length; rows[ri].classList.add("on"); });

/* coaches in ruled cells, plus one for you */
const cells = Q("#cells");
K.coaches().forEach(c => cells.append(E("li", "", `<img src="${c.img}" alt="" loading="lazy"><b>${c.name}</b><span>${c.role}</span><small class="${c.live ? "live" : ""}">${c.live ? "Live with clients · " : ""}${c.country}</small>`)));
cells.append(E("li", "you", `<b>Your twin could be next.</b><a href="#book">Book a call →</a>`));
})();
