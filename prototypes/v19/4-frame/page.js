/* v19 · 4 Frame */
(() => {
const { Q, CAST, img, coaches, every } = K;

/* hero badge ticks */
const N = ["3 clients talking now", "2 clients talking now", "4 clients talking now"]; let n = 0;
every(Q(".f-hero"), 4000, () => { n = (n + 1) % N.length; Q("#badgeN").textContent = N[n]; });

/* the cast slider */
const track = Q("#track");
track.innerHTML = CAST.personas.map(p => `<article class="f-p"><div class="f-p-ph"><img src="${img("persona-" + p.k)}" alt="${p.n}, ${p.r.toLowerCase()} (AI-generated role-play character)" loading="lazy"><span class="chip"><span class="mk rp"></span>${p.sit}</span></div><b>${p.n}</b><span>${p.r}</span><p><em>What they won’t say</em>${p.hid}</p></article>`).join("") +
  CAST.learners.filter(l => l.m === "rp").map(l => `<article class="f-p learner"><div class="f-p-ph"><img src="${img("learner-" + l.k)}" alt="${l.n} (AI-generated)" loading="lazy"><span class="chip"><span class="dot"></span>${l.when}</span></div><b>${l.n}, ${l.r.toLowerCase()}</b><span>A client</span><p><em>What happened</em>${l.did}.</p></article>`).join("");
const step = d => track.scrollBy({ left: d * (track.querySelector(".f-p").getBoundingClientRect().width + 16), behavior: "smooth" });
Q("#cp").onclick = () => step(-1); Q("#cn").onclick = () => step(1);

/* real coaches */
Q("#grid").innerHTML = coaches().slice(0, 16).map(c => `<li><img src="${c.img}" alt="" loading="lazy"><b>${c.name}</b><small class="${c.live ? "live" : ""}">${c.live ? "Live · " : ""}${c.country}</small></li>`).join("");
})();
