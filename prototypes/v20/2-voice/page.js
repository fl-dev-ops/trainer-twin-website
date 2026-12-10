/* v20 · 2 Voice */
(() => {
const { Q, QA, CAST, img } = K;

/* intro: one line at a time as you scroll through the sticky stage */
const stage = Q("#stage"), lines = QA(".v-lines p");
const upd = () => {
  const r = stage.getBoundingClientRect(), span = stage.offsetHeight - innerHeight;
  const t = Math.min(1, Math.max(0, -r.top / span));
  const i = Math.min(lines.length - 1, Math.floor(t * lines.length));
  lines.forEach((p, j) => { p.classList.toggle("on", j === i); p.classList.toggle("past", j === i - 1); });
};
addEventListener("scroll", upd, { passive: true }); upd();

/* the rest of the cast */
Q("#others").innerHTML = CAST.personas.slice(1).map(p => `<li><img src="${img("persona-" + p.k)}" alt=""><span><b>${p.n}</b><small>${p.r}</small></span></li>`).join("");

QA("[data-dots]").forEach(el => K.dots(el, el.dataset.dots));
K.stories(Q("#rail")); K.slide(Q("#rail"), Q("#sp"), Q("#sn"));
K.float("maya");
})();
