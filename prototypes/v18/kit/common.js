/* v18 kit: small shared helpers and the shared blocks (questions, booking, team, footer). */
(() => {
const K = window.K = {};
K.Q = (s, r = document) => r.querySelector(s);
K.QA = (s, r = document) => [...r.querySelectorAll(s)];
K.E = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
K.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
K.base = (document.currentScript && document.currentScript.src || "").replace(/common\.js.*$/, "");

/* run cb while el is on screen; returns nothing */
K.inView = (el, on, off, margin = "0px") => {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? on && on() : off && off()), { rootMargin: margin });
  io.observe(el);
};
/* a timer that only ticks while its element is visible */
K.loop = (el, ms, tick) => {
  let t = null;
  K.inView(el, () => { if (!t) t = setInterval(tick, ms); }, () => { clearInterval(t); t = null; });
};
/* reveal on scroll */
K.reveal = () => {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
  K.QA("[data-reveal]").forEach(el => io.observe(el));
};
/* type a sentence into el, letter by letter */
K.type = (el, text, speed = 28) => new Promise(res => {
  if (K.reduced) { el.textContent = text; return res(); }
  el.textContent = ""; let i = 0;
  const step = () => { el.textContent = text.slice(0, ++i); i < text.length ? setTimeout(step, speed) : res(); };
  step();
});

/* coaches, flattened from the fields; live = with their clients now */
const COUNTRY = { UAE: "UAE", UK: "UK", India: "India", Canada: "Canada", Switzerland: "Switzerland", Sweden: "Sweden", Ireland: "Ireland", Italy: "Italy", Singapore: "Singapore", Australia: "Australia", US: "US" };
K.coaches = () => (window.FIELDS || []).flatMap(f => f.coaches.map(c => {
  const parts = c.r.split(", "); const ctry = parts.length > 1 ? parts.pop() : "";
  return { name: c.n, role: parts.join(", "), country: COUNTRY[ctry] || ctry, img: K.base + "img/" + c.p + ".jpg", live: !!c.live, field: f.label };
}));

const arrow = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8h8M8 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
K.arrow = arrow;

/* questions */
K.faq = el => {
  (window.FAQ || []).concat([["How much does it cost?", "You pay for the minutes your learners use. We’ll walk you through it on the call."]]).forEach(([q, a]) => {
    const d = K.E("details"); d.innerHTML = `<summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p>`; el.append(d);
  });
};

/* team: initials only, faces stay in the coaches section */
K.team = el => (window.TEAM || []).forEach(([n, r, c]) => {
  const ini = n.split(" ").slice(0, 2).map(w => w[0]).join("");
  el.append(K.E("li", "", `<span class="av" aria-hidden="true">${ini}</span><b>${n}</b><span>${r}</span><small>${c}</small>`));
});

/* booking calendar: pick a day, a time, then leave a link to your work. Sends nothing (prototype). */
K.cal = el => {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  let view = new Date(now.getFullYear(), now.getMonth(), 1), day = null, slot = null;
  const MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const WD = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const ok = d => { const w = d.getDay(); const diff = (d - now) / 864e5; return diff >= 1 && diff <= 45 && w !== 0 && w !== 6; };
  const slots = d => { const s = []; const seed = d.getDate() % 4; for (let h = 9; h < 18; h++) for (const m of [0, 30]) if ((h + m + seed) % 3 !== 0) s.push(`${h > 12 ? h - 12 : h}:${m ? "30" : "00"} ${h >= 12 ? "pm" : "am"}`); return s; };
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "your time zone";
  el.classList.add("cal");
  el.innerHTML = `
  <div class="cal-a">
    <span class="who"><img src="${K.base}img/tt-mark.png" alt="">TrainerTwin team</span>
    <h3>See your twin and role&#8209;plays</h3>
    <ul>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="7.5"/><path d="M10 6v4l2.5 2"/></svg>30 minutes</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="5" width="11" height="10" rx="2"/><path d="M13.5 9l4-2.5v7l-4-2.5"/></svg>Video call</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 10.5l3.5 3.5L16 6"/></svg>Nothing to prepare</li>
    </ul>
    <p class="body" style="font-size:.98rem">Tell us what you teach and who you help. We’ll show you what yours could look like.</p>
    <p class="note">Prototype: booking doesn’t send anything yet.</p>
  </div>
  <div class="cal-b">
    <header><b class="cal-m"></b><span><button class="cal-p" aria-label="Previous month"><svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button><button class="cal-n" aria-label="Next month"><svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button></span></header>
    <div class="cal-wd">${WD.map(w => `<span>${w}</span>`).join("")}</div>
    <div class="cal-days"></div>
    <p class="cal-tz">Times in ${tz.replace(/_/g, " ")}</p>
  </div>
  <div class="cal-c" aria-live="polite"></div>`;
  const days = K.Q(".cal-days", el), right = K.Q(".cal-c", el), prev = K.Q(".cal-p", el);
  const drawRight = () => {
    if (!day) { right.innerHTML = `<b>Pick a day</b><p class="cal-empty">Weekdays in the next six weeks are open.</p>`; return; }
    const label = `${WD[day.getDay()]}, ${MON[day.getMonth()]} ${day.getDate()}`;
    if (!slot) {
      right.innerHTML = `<b>${label}</b><div class="cal-slots"></div>`;
      const box = K.Q(".cal-slots", right);
      slots(day).forEach(s => { const b = K.E("button", "", s); b.onclick = () => { slot = s; drawRight(); }; box.append(b); });
      return;
    }
    right.innerHTML = `<b>${label} · ${slot}</b>
      <form class="cal-form">
        <input required name="n" placeholder="Your name" autocomplete="name">
        <input required name="e" type="email" placeholder="Email" autocomplete="email">
        <input required name="w" type="url" placeholder="A link to your work (course, YouTube, site)">
        <button class="btn" type="submit">Confirm</button>
        <button class="btn line" type="button">Change time</button>
      </form>`;
    const f = K.Q("form", right);
    K.Q(".btn.line", f).onclick = () => { slot = null; drawRight(); };
    f.onsubmit = e => { e.preventDefault(); right.innerHTML = `<div class="cal-done"><b>You’re booked (in the prototype)</b><span>${label} · ${slot}</span><span>On the real site, a calendar invite would go to you now.</span></div>`; };
  };
  const draw = () => {
    K.Q(".cal-m", el).textContent = `${MON[view.getMonth()]} ${view.getFullYear()}`;
    prev.disabled = view <= new Date(now.getFullYear(), now.getMonth(), 1);
    days.innerHTML = "";
    for (let i = 0; i < view.getDay(); i++) days.append(K.E("span"));
    const n = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    for (let d = 1; d <= n; d++) {
      const dt = new Date(view.getFullYear(), view.getMonth(), d), b = K.E("button", "", d);
      if (ok(dt)) { b.classList.add("ok"); b.onclick = () => { day = dt; slot = null; draw(); drawRight(); }; } else b.disabled = true;
      if (day && +dt === +day) b.classList.add("on");
      days.append(b);
    }
  };
  prev.onclick = () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); draw(); };
  K.Q(".cal-n", el).onclick = () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); draw(); };
  draw(); drawRight();
};

/* footer: the same in all four, grey panel with the big faded name */
K.foot = el => {
  el.classList.add("foot");
  el.innerHTML = `
  <div class="foot-g">
    <div><a class="brand" href="#top"><img src="${K.base}img/tt-mark.png" alt="">TrainerTwin</a><p>Your AI twin and role&#8209;plays, so the people you coach keep practising between sessions.</p></div>
    <div><h4>Product</h4><ul><li><a href="#twin">AI twin</a></li><li><a href="#roleplay">Role-play</a></li><li><a href="#week">Your first 7 days</a></li></ul></div>
    <div><h4>Company</h4><ul><li><a href="#coaches">Coaches</a></li><li><a href="#team">Team</a></li><li><a href="#book">Book a call</a></li></ul></div>
    <div><h4>Follow</h4><ul><li><a href="https://www.linkedin.com/company/trainertwin-by-forever-learning/">LinkedIn</a></li><li><a href="https://www.youtube.com/@TrainerTwin">YouTube</a></li><li><a href="https://wa.me/919840717917">WhatsApp</a></li></ul></div>
  </div>
  <div class="foot-s"><span>© 2026 Forever Learning</span><span>Prototype. Product screens are illustrations; quotes, numbers and coaches are real.</span><a href="https://trainertwin.com/privacy">Privacy</a></div>
  <div class="foot-w" aria-hidden="true">TrainerTwin</div>`;
};

document.addEventListener("DOMContentLoaded", () => {
  K.QA("[data-faq]").forEach(K.faq);
  K.QA("[data-team]").forEach(K.team);
  K.QA("[data-cal]").forEach(K.cal);
  K.QA("[data-foot]").forEach(K.foot);
  K.reveal();
});
})();
/* waveform bars into any .bars-like box */
K.bars = (el, n = 34, amp = 60, base = 14) => { for (let i = 0; i < n; i++) { const b = document.createElement("i"); const x = Math.sin(i * .55) * .5 + .5; b.style.setProperty("--h", (base + x * amp + (i % 3) * 6) + "px"); b.style.setProperty("--d", (-(i * .09)).toFixed(2) + "s"); el.append(b); } };
/* WhatsApp-style chat. msgs: [["in"|"out", text, "6:58 PM"], ...] */
K.wa = ({ who, ini, sub = "WhatsApp", day = "", msgs, cap = "" }) => {
  const tick = '<svg viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5.5l3 3L10 1.5M6.5 8.5l.5.5 7-7.5"/></svg>';
  const chat = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `<figure class="wa" role="group" aria-label="WhatsApp messages with ${esc(who)}"><div class="wa-h"><span class="wa-av" aria-hidden="true">${ini}</span><span><b>${esc(who)}</b><small>${sub}</small></span>${chat}</div><div class="wa-b">${day ? `<span class="wa-day">${day}</span>` : ""}${msgs.map(([d, t, tm]) => `<p class="wa-m ${d}">${esc(t)}${tm ? `<time>${tm}${d === "out" ? tick : ""}</time>` : ""}</p>`).join("")}</div>${cap ? `<figcaption class="wa-cap">${cap}</figcaption>` : ""}</figure>`;
};
K.partners = () => `<ul class="partners" aria-label="Programmes we are part of"><li><i style="--c:conic-gradient(#f35325 0 25%,#81bc06 0 50%,#ffba08 0 75%,#05a6f0 0)"></i><b>Microsoft</b>for Startups</li><li><i style="--c:#ff9900"></i><b>AWS</b>Activate</li><li><i style="--c:#76b900"></i><b>NVIDIA</b>Inception</li><li><i style="--c:linear-gradient(135deg,#f47b20,#138808)"></i><b>Startup India</b></li></ul>`;
/* the real conversations (times only where we have them) */
K.WA = {
  olga: { who: "Olga Sinenko", ini: "OS", sub: "Real-estate sales coach, Dubai", msgs: [["in", "I finished 2 sessions", "6:58 PM"], ["in", "Feels good enough to be honest", "6:58 PM"]], cap: "Olga’s message to our team, after checking her twin" },
  minutes: { who: "Olga Sinenko", ini: "OS", sub: "Real-estate sales coach, Dubai", msgs: [["out", "A learner has used all her minutes but is still using the twin. Add more?"], ["in", "Let’s give her more"], ["out", "Added 60 more mins ✅"], ["in", "I’ll even ask her to record a voice note"]], cap: "Olga and our team, on WhatsApp" }
};
document.addEventListener("DOMContentLoaded", () => {
  K.QA("[data-wa]").forEach(el => { el.outerHTML = K.wa(K.WA[el.dataset.wa]); });
  K.QA("[data-partners]").forEach(el => { el.outerHTML = K.partners(); });
});
