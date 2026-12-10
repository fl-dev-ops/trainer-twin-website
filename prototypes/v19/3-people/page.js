/* v19 · 3 People */
(() => {
const { Q, CAST, img, coaches } = K;

/* hero strip: learners and role-play characters, drifting */
const L = CAST.learners.map(l => `<figure class="p-card" style="margin:0"><img src="${img("learner-" + l.k)}" alt="${l.n}, ${l.r.toLowerCase()} (AI-generated)"><span class="chip"><span class="mk ${l.m}"></span>${l.when}</span><p><b>${l.n}, ${l.r.toLowerCase()}</b>${l.did}.</p></figure>`);
const P = CAST.personas.map(p => `<figure class="p-card tall" style="margin:0"><img src="${img("persona-" + p.k)}" alt="${p.n}, a role-play character (AI-generated)"><span class="chip"><span class="mk rp"></span>Role-play character</span><p><b>${p.n}, ${p.r.toLowerCase()}</b>${p.sit}</p></figure>`);
const mix = [L[0], P[0], L[1], L[2], P[1], L[3], P[2], L[4], P[3]].join("");
const strip = Q("#people"); strip.innerHTML = mix + mix.replace(/<figure /g, '<figure aria-hidden="true" ');

/* real coaches marquee */
const c = coaches().map(x => `<li><img src="${x.img}" alt=""><span><b>${x.name}</b><small class="${x.live ? "live" : ""}">${x.live ? "Live with clients" : x.role} · ${x.country}</small></span></li>`).join("");
Q("#marq").innerHTML = c + c.replace(/<li>/g, '<li aria-hidden="true">');
})();
