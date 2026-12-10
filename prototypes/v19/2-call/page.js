/* v19 · 2 Call */
(() => {
const { Q, QA, E, CAST, img, every } = K;

/* hero: five clients, one at a time */
const L = CAST.learners;
const PERSONA = { car: CAST.personas[0], walk: CAST.personas[1] };
const stage = Q("#stage"), thumbs = Q(".c-thumbs"), photos = Q(".c-photos"), call = Q(".c-call");
L.forEach((l, i) => {
  const im = E("img"); im.src = img("learner-" + l.k); im.alt = `${l.n}, ${l.r.toLowerCase()} (AI-generated)`; if (i) im.loading = "lazy"; photos.append(im);
  const b = E("button", "", `<img src="${img("learner-" + l.k)}" alt="">`); b.setAttribute("aria-label", l.n); b.onclick = () => { show(i); restart(); }; thumbs.append(b);
});
let cur = 0, sec = 0, timer;
const show = i => {
  cur = i; sec = 0; const l = L[i];
  QA("img", photos).forEach((im, j) => im.classList.toggle("on", j === i));
  QA("button", thumbs).forEach((b, j) => b.classList.toggle("on", j === i));
  const p = PERSONA[l.k];
  call.classList.toggle("rp", l.m === "rp");
  Q("#callAv").innerHTML = `<img src="${img(p ? "persona-" + p.k : "coach-maya")}" alt="">`;
  Q("#callT").textContent = p ? `Practising with ${p.n}` : "On a call with Maya’s twin";
  Q("#callS").textContent = p ? `${p.r} · ${p.sit}` : "In Maya’s voice, from her course";
  Q("#capN").textContent = `${l.n}, ${l.when}`;
  Q("#capW").textContent = l.did + ".";
};
const restart = () => { clearInterval(timer); timer = setInterval(() => { sec++; Q("#callTm").textContent = "00:" + String(sec).padStart(2, "0"); if (sec >= 6) show((cur + 1) % L.length); }, 1000); };
show(0); restart();

/* the cast */
Q("#faces").innerHTML = CAST.personas.map(p => `<li><img src="${img("persona-" + p.k)}" alt=""><span><b>${p.n}, ${p.r.toLowerCase()}</b><small>${p.sit}</small></span></li>`).join("");

/* real coaches: Olga first, then the rest */
const rail = Q("#rail");
rail.innerHTML = `<figure class="c-quote"><blockquote>“I finished 2 sessions. Feels good enough to be honest.”</blockquote><p><b>Olga Sinenko</b>Real-estate sales coach, Dubai</p><dl><div><dt>30+</dt><dd>screenshots her learners sent the twin in 48 hours</dd></div><div><dt>+60 min</dt><dd>a learner ran out of minutes and asked for more</dd></div></dl></figure>` +
  K.coaches().map(c => `<div class="c-coach"><img src="${c.img}" alt="" loading="lazy"><b>${c.name}</b><span>${c.role}</span><small class="${c.live ? "live" : ""}">${c.live ? "Live with clients · " : ""}${c.country}</small></div>`).join("");
const step = d => rail.scrollBy({ left: d * (rail.firstElementChild.getBoundingClientRect().width + 14), behavior: "smooth" });
Q("#prev").onclick = () => step(-1); Q("#next").onclick = () => step(1);
})();
