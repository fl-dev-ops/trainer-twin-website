/* v20 · 1 Cast */
(() => {
const { Q, QA, CAST, img, every, coaches } = K;

/* hero: rotating audience */
const W = ["for sales coaches", "for interview coaches", "for leadership coaches", "for language teachers", "for corporate trainers"];
let w = 0; const who = Q("#who");
every(Q(".k-hero"), 3200, () => { who.classList.add("out"); setTimeout(() => { w = (w + 1) % W.length; who.textContent = W[w]; who.classList.remove("out"); }, 350); });

/* hero row: two role-play characters each side, the twin in the middle */
const P = CAST.personas;
const card = (p, cls = "") => `<div class="pc ${cls}"><div class="pc-ph"><img src="${img("persona-" + p.k)}" alt="${p.n}, a role-play character (AI-generated)"><span class="k-tag">Role-play</span></div><b>${p.n}</b><span>${p.r}</span></div>`;
Q("#row").innerHTML = card(P[3], "far") + card(P[0]) +
  `<div class="pc mid"><div class="pc-ph"><img src="${img("studio-maya")}" alt="Maya, a leadership coach (AI-generated)"><div class="k-talk"><a href="#book"><i></i>Talk to Maya’s twin</a></div></div><b>Maya’s twin</b><span>Leadership coach</span></div>` +
  card(P[1]) + card(P[2], "far");

/* twin points cycle */
const li = QA("#twinList li"); let t = 0;
every(Q("#twinList"), 3600, () => { li[t].classList.remove("on"); t = (t + 1) % li.length; li[t].classList.add("on"); });

/* numbers */
QA("[data-dots]").forEach(el => K.dots(el, el.dataset.dots));

/* stories + real coach wall */
K.stories(Q("#rail")); K.slide(Q("#rail"), Q("#sp"), Q("#sn"));
Q("#wall").innerHTML = coaches().map(c => `<li><img src="${c.img}" alt=""><span>${c.name}${c.live ? ' · <span class="live">live</span>' : ""}</span></li>`).join("");

K.float("maya");
})();
/* phones: start the row on the twin */
(() => { const row = document.querySelector("#row"), mid = row && row.querySelector(".mid"); if (mid && innerWidth <= 760) row.scrollLeft = mid.offsetLeft - (row.clientWidth - mid.clientWidth) / 2; })();
