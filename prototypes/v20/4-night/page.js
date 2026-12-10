/* v20 · 4 Night */
(() => {
const { Q, QA, E, CAST, img, every, type, coaches } = K;
const L = CAST.learners;

/* hero fan of client photos, the twin in the middle */
const fan = [L[0], L[1], null, L[2], L[3]];
Q("#cards").innerHTML = fan.map((l, i) => l
  ? `<div class="n-card c${i}"><img src="${img("learner-" + l.k)}" alt="${l.n} (AI-generated)"><span class="chip"><span class="mk ${l.m}"></span>${l.when.split(",")[1].trim()}</span><p><b>${l.n}</b>${l.m === "tw" ? "Asking the twin" : "Practising a role-play"}</p></div>`
  : `<div class="n-card c2"><img src="${img("studio-maya")}" alt="Maya, a coach (AI-generated)"><span class="chip"><span class="dot live"></span>Maya’s twin · live</span><p><b>Maya’s twin</b>3 clients talking now</p></div>`).join("");

/* call panel */
const C = [
  { im: "studio-maya", n: "Maya’s twin", s: "Leadership coach", m: "tw", tag: "Twin · in Maya’s voice", line: "Start with what you’ve noticed, not what she’s done. Then ask what’s getting in the way." },
  { im: "studio-kofi", n: "Kofi’s twin", s: "Sales coach", m: "tw", tag: "Twin · in Kofi’s voice", line: "Don’t ask if they’ve decided. Ask what changed on their side since you spoke." },
  { im: "persona-daniel", n: "Daniel", s: "A buyer", m: "rp", tag: "Role-play · The discount request", line: "We like it. But the other agency came in fifteen percent lower." },
  { im: "persona-meera", n: "Meera", s: "A hiring manager", m: "rp", tag: "Role-play · Tell me about a failure", line: "Tell me about a project that didn’t go to plan. What was your part in it?" },
  { im: "persona-haddad", n: "Mr Haddad", s: "An upset customer", m: "rp", tag: "Role-play · The second complaint", line: "This is the second time I’m calling about the same thing." }
];
const pick = Q("#pick"), scr = Q(".n-screen"); let ci = 0, sec = 0, tm;
C.forEach((c, i) => { const li = E("li"); li.innerHTML = `<button role="tab"><img src="${img(c.im)}" alt=""><span><b>${c.n}</b><small>${c.s}</small></span><span class="k ${c.m}">${c.m === "tw" ? "Twin" : "Role-play"}</span></button>`; Q("button", li).onclick = () => { show(i); restart(); }; pick.append(li); });
const show = i => {
  ci = i; sec = 0; const c = C[i];
  QA("button", pick).forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i); });
  scr.classList.toggle("rp", c.m === "rp");
  Q("#scrImg").src = img(c.im); Q("#scrImg").alt = `${c.n} (AI-generated)`;
  Q("#scrTag").innerHTML = `<span class="mk ${c.m}"></span>${c.tag}`; Q("#scrTm").textContent = "00:00";
  type(Q("#scrLine"), c.line, 24);
};
const restart = () => { clearInterval(tm); tm = setInterval(() => { sec++; Q("#scrTm").textContent = "00:" + String(sec).padStart(2, "0"); if (sec >= 7) show((ci + 1) % C.length); }, 1000); };
show(0); restart();

QA("[data-dots]").forEach(el => K.dots(el, el.dataset.dots));
K.stories(Q("#rail")); K.slide(Q("#rail"), Q("#sp"), Q("#sn"));
Q("#wall").innerHTML = coaches().map(c => `<span><img src="${c.img}" alt="">${c.name}</span>`).join("");
K.float("kofi", "Talk to Kofi’s twin");
})();
