/* v19 kit: helpers, the fictional cast, questions, booking, footer. */
(() => {
const K = window.K = {};
K.Q = (s, r = document) => r.querySelector(s);
K.QA = (s, r = document) => [...r.querySelectorAll(s)];
K.E = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
K.base = (document.currentScript && document.currentScript.src || "").replace(/kit\.js.*$/, "");
K.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
K.inView = (el, on, off, m = "0px") => new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? on && on() : off && off()), { rootMargin: m }).observe(el);
K.every = (el, ms, fn) => { let t = null; K.inView(el, () => { if (!t) t = setInterval(fn, ms); }, () => { clearInterval(t); t = null; }); };
K.type = (el, text, sp = 26) => new Promise(r => { if (K.reduced) { el.textContent = text; return r(); } el.textContent = ""; let i = 0; const s = () => { el.textContent = text.slice(0, ++i); i < text.length ? setTimeout(s, sp) : r(); }; s(); });
K.bars = (el, n = 28, amp = 22, base = 5) => { for (let i = 0; i < n; i++) { const b = document.createElement("i"); b.style.setProperty("--h", (base + Math.abs(Math.sin(i * .62)) * amp + (i % 3) * 2) + "px"); b.style.setProperty("--d", (-(i * .08)).toFixed(2) + "s"); el.append(b); } };
K.img = n => K.base + "people/" + n + ".webp";

/* AI-generated, fictional people. Never shown as real coaches or real quotes. */
K.CAST = {
  maya: { n: "Maya", r: "Leadership coach", img: "coach-maya" },
  kofi: { n: "Kofi", r: "Sales coach", img: "coach-kofi" },
  learners: [
    { k: "night", n: "Lucía", r: "Account executive", when: "Tuesday, 11:40 pm", did: "Asked the twin what to say when a client wants a discount", m: "tw" },
    { k: "car", n: "Wei", r: "Regional sales lead", when: "Wednesday, 8:05 am", did: "Practised a tough renewal call outside the client’s office", m: "rp" },
    { k: "walk", n: "Amara", r: "Product designer", when: "Thursday, 6:30 pm", did: "Rehearsed her salary answer on the walk home", m: "rp" },
    { k: "desk", n: "Arjun", r: "New team manager", when: "Friday, 7:15 pm", did: "Talked through a hard feedback conversation", m: "tw" },
    { k: "student", n: "Layla", r: "Master’s student", when: "Sunday, 4:00 pm", did: "Cleared a doubt from Monday’s lecture", m: "tw" }
  ],
  personas: [
    { k: "daniel", n: "Daniel", r: "A buyer", sit: "The discount request", hid: "He already has approval for your price." },
    { k: "meera", n: "Meera", r: "A hiring manager", sit: "Tell me about a failure", hid: "She’s listening for what you changed afterwards." },
    { k: "anika", n: "Anika", r: "A senior engineer", sit: "The overdue conversation", hid: "She’s caring for a parent and hasn’t told anyone." },
    { k: "haddad", n: "Mr Haddad", r: "An upset customer", sit: "The second complaint", hid: "He doesn’t want a refund. He wants an apology." }
  ]
};

/* real coaches (from data.js), for the one section that shows them */
K.coaches = () => (window.FIELDS || []).flatMap(f => f.coaches.map(c => { const p = c.r.split(", "); const ctry = p.length > 1 ? p.pop() : ""; return { name: c.n, role: p.join(", "), country: ctry, img: K.base + "img/" + c.p + ".jpg", live: !!c.live }; }));

/* questions, rewritten */
K.QS = [
  ["Is it really my voice?", "Yes. Twenty to thirty seconds of you speaking is enough for us to build it. You hear it before anyone else does."],
  ["What if a client asks something I don’t teach?", "The twin says it doesn’t know, and passes the question to you. You see every one of those questions."],
  ["Who are the role-play people?", "Characters we build from the situations your clients actually face: a buyer, an interviewer, a colleague. Each has something they won’t say out loud."],
  ["Do I have to set anything up?", "No. Send us one link to your work. We build it, you check it, then you share one link with your clients."],
  ["Can I see what my clients are doing?", "Yes. Every conversation, every practice, and the questions they ask most."],
  ["Who owns what we build?", "You do. Your material and your methods stay yours."]
];
K.qs = el => K.QS.forEach(([q, a]) => { const d = K.E("details"); d.innerHTML = `<summary>${q}</summary><p>${a}</p>`; el.append(d); });

/* booking: the next ten weekdays, times, then a link to your work. Sends nothing. */
K.book = el => {
  el.classList.add("bk");
  const days = []; const d = new Date(); d.setHours(0, 0, 0, 0);
  while (days.length < 10) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) days.push(new Date(d)); }
  const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").replace(/_/g, " ");
  el.innerHTML = `<div class="bk-top"><div><b>Book a 30-minute video call</b><br><small>Times shown in ${tz}</small></div><small>Pick a day, then a time</small></div>
    <div class="bk-days" role="listbox" aria-label="Day">${days.map((x, i) => `<button role="option" data-i="${i}"><small>${WD[x.getDay()]}</small><b>${x.getDate()}</b><span>${MO[x.getMonth()]}</span></button>`).join("")}</div>
    <div class="bk-times" aria-live="polite"><span class="dim" style="align-self:center;font-size:.94rem">Choose a day to see open times.</span></div>
    <div class="bk-slot"></div>
    <p class="bk-note">Prototype: nothing is sent yet.</p>`;
  const times = K.Q(".bk-times", el), slot = K.Q(".bk-slot", el);
  K.QA(".bk-days button", el).forEach(b => b.onclick = () => {
    K.QA(".bk-days button", el).forEach(x => x.classList.toggle("on", x === b));
    const seed = days[+b.dataset.i].getDate() % 3, list = ["9:00", "9:30", "10:30", "11:00", "12:30", "2:00", "3:30", "4:00", "5:30"].filter((_, j) => (j + seed) % 4);
    times.innerHTML = ""; slot.innerHTML = "";
    list.forEach(t => { const tb = K.E("button", "", t + (t.startsWith("9") || t.startsWith("10") || t.startsWith("11") ? " am" : " pm")); tb.onclick = () => {
      K.QA("button", times).forEach(x => x.classList.toggle("on", x === tb));
      slot.innerHTML = `<form class="bk-form"><input required placeholder="Your name" autocomplete="name"><input required type="email" placeholder="Email" autocomplete="email"><input required type="url" placeholder="Link to your work (course, YouTube, site)"><button class="bt" type="submit">Confirm</button></form>`;
      K.Q("form", slot).onsubmit = e => { e.preventDefault(); slot.innerHTML = `<p class="bk-done">Booked for ${b.querySelector("small").textContent} ${b.querySelector("b").textContent} ${b.querySelector("span").textContent}, ${tb.textContent}. (Prototype: nothing was sent.)</p>`; };
    }; times.append(tb); });
  });
};

/* footer */
K.foot = (el, line = "Your clients are practising tonight. Will it be with you?") => {
  el.className = "ft";
  el.innerHTML = `<div class="ft-in">
    <div class="ft-top"><h2>${line}</h2><a class="bt light" href="#book">Book a call</a></div>
    <div class="ft-cols">
      <div><a class="logo" href="#top"><img src="${K.base}img/tt-mark.png" alt="">TrainerTwin</a><p>An AI twin and role-plays, built from your coaching, for the time between sessions.</p></div>
      <div><h4>Product</h4><ul><li><a href="#twin">The twin</a></li><li><a href="#roleplay">Role-plays</a></li><li><a href="#days">First 7 days</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="#coaches">Coaches</a></li><li><a href="#team">Team</a></li><li><a href="https://trainertwin.com/privacy">Privacy</a></li></ul></div>
      <div><h4>Talk to us</h4><ul><li><a href="https://wa.me/919840717917">WhatsApp</a></li><li><a href="https://www.linkedin.com/company/trainertwin-by-forever-learning/">LinkedIn</a></li><li><a href="https://www.youtube.com/@TrainerTwin">YouTube</a></li></ul></div>
    </div>
    <div class="ft-base"><span>© 2026 Forever Learning</span><span>Prototype. People in photographs are AI-generated and fictional. Coaches, quotes and numbers are real.</span></div></div>`;
};

document.addEventListener("DOMContentLoaded", () => {
  K.QA("[data-qs]").forEach(K.qs);
  K.QA("[data-book]").forEach(K.book);
  K.QA("[data-foot]").forEach(f => K.foot(f, f.dataset.foot || undefined));
  K.QA(".bars[data-n]").forEach(b => K.bars(b, +b.dataset.n || 28));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
  K.QA("[data-in]").forEach(x => io.observe(x));
});
})();
