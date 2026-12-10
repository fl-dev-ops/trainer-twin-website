/* v20 · 3 Library */
(() => {
const { Q, QA, CAST, img, every, type, coaches } = K;

/* the library: two twins and four role-play characters, one speaks at a time */
const P = CAST.personas;
const T = [
  { im: "studio-maya", n: "Maya’s twin", tag: "Twin", m: "tw", line: "Start with what you’ve noticed, not what she’s done." },
  { im: "persona-daniel", n: "Daniel, a buyer", tag: "Role-play", m: "rp", line: "We like it. But the other agency came in fifteen percent lower." },
  { im: "persona-meera", n: "Meera, a hiring manager", tag: "Role-play", m: "rp", line: "Tell me about a project that didn’t go to plan." },
  { im: "studio-kofi", n: "Kofi’s twin", tag: "Twin", m: "tw", line: "Don’t ask if they’ve decided. Ask what changed on their side." },
  { im: "persona-anika", n: "Anika, a senior engineer", tag: "Role-play", m: "rp", line: "I’ve been delivering. Is this about the one last week?" },
  { im: "persona-haddad", n: "Mr Haddad, a customer", tag: "Role-play", m: "rp", line: "This is the second time I’m calling about the same thing." }
];
const grid = Q("#grid");
grid.innerHTML = T.map(t => `<li class="${t.m}"><img src="${img(t.im)}" alt="${t.n} (AI-generated)"><span class="tg"><span class="mk ${t.m}"></span>${t.tag}</span></li>`).join("");
const items = QA("li", grid); let i = -1;
const speak = () => {
  i = (i + 1) % T.length; const t = T[i];
  grid.classList.add("live"); items.forEach((x, j) => x.classList.toggle("on", j === i));
  Q("#sayImg").src = img(t.im); Q("#sayWho").textContent = t.n; type(Q("#sayLine"), t.line, 22);
};
speak(); every(Q(".l-hero"), 4200, speak);

QA("[data-dots]").forEach(el => K.dots(el, el.dataset.dots));
Q("#coachList").innerHTML = coaches().slice(0, 14).map(c => `<li><img src="${c.img}" alt="" loading="lazy"><span><b>${c.name}</b><small class="${c.live ? "live" : ""}">${c.live ? "Live with clients" : c.role} · ${c.country}</small></span></li>`).join("");
K.float("kofi", "Talk to Kofi’s twin");
})();
