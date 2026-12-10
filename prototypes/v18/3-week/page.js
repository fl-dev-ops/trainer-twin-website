/* v18 · 3 Week */
(() => {
const { Q, QA, E, loop } = K;

/* one week: light each day in turn */
const days = QA("#rail li"); let d = 0;
loop(Q("#rail"), 3200, () => { days[d].classList.remove("on"); d = (d + 1) % days.length; days[d].classList.add("on"); });

/* twin profile: voice bars; role-play: peek at what he won't say */
QA(".w-mini").forEach(w => K.bars(w, 44, 22, 6));
const rpCard = Q("#roleplay .w-prof"); loop(rpCard, 3000, () => rpCard.classList.toggle("peek"));

/* seven columns grow when seen */
const cols = Q("#cols");
K.inView(cols, () => cols.classList.add("go"), null, "0px 0px -20% 0px");

/* fields: pills + one wide panel, every 4 seconds */
const F = window.FIELDS || [], pills = Q("#pills"), fp = Q("#fp"); let fi = 0;
F.forEach((f, i) => { const b = E("button", "", f.label); b.setAttribute("role", "tab"); b.onclick = () => field(i); pills.append(b); });
const field = i => {
  fi = i; const f = F[i];
  QA("button", pills).forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i); });
  fp.classList.add("fade");
  setTimeout(() => {
    const roles = f.needs.filter(n => n.m === "role");
    fp.innerHTML = `<div class="grain g-peach"><h3><i class="ic tw"></i>${f.learners[0].toUpperCase() + f.learners.slice(1)} ask the twin</h3><ul>${f.asks.map(a => `<li>${a}</li>`).join("")}</ul></div>
      <div class="grain g-blue"><h3><i class="ic rp"></i>And practise with</h3><ul>${roles.slice(0, 3).map(r => `<li>${r.p}<small>${r.t.replace(/[“”]/g, "")}</small></li>`).join("")}</ul></div>`;
    fp.classList.remove("fade");
  }, 300);
};
field(0); loop(Q("#fields"), 4000, () => field((fi + 1) % F.length));

/* coaches floating around the closing words */
const SPOTS = [[7, 16, 92], [22, 8, 70], [78, 10, 84], [92, 24, 66], [6, 48, 74], [14, 80, 88], [30, 90, 64], [70, 88, 78], [88, 70, 90], [93, 50, 60], [20, 40, 56], [80, 40, 58], [42, 7, 52], [58, 93, 56], [5, 88, 54], [94, 88, 52], [60, 6, 60]];
const fl = Q("#float");
K.coaches().slice(0, SPOTS.length).forEach((c, i) => {
  const [x, y, s] = SPOTS[i];
  const f = E("figure", y > 22 && y < 80 ? "mid" : "", `<img src="${c.img}" alt="" loading="lazy"><figcaption>${c.name} · ${c.country}</figcaption>`);
  f.style.cssText = `left:calc(${x}% - ${s / 2}px);top:calc(${y}% - ${s / 2}px);--s:${s}px;animation-delay:${-(i * .7).toFixed(1)}s`;
  fl.append(f);
});
})();
