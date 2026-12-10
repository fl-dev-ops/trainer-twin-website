/* v19 · 1 Studio */
(() => {
const { Q, QA, E, CAST, img, every, type } = K;

/* hero: who is using Maya's twin right now */
const ASK = [["Lucía is asking", "What do I say when they ask for a discount?"], ["Arjun is asking", "How do I tell someone their work has slipped?"], ["Layla is asking", "Why do we add noise to the training data?"]];
const RP = ["Wei is practising with Daniel, a buyer", "Amara is practising with Meera, a hiring manager", "Arjun is practising with Anika, a senior engineer"];
let h = 0;
every(Q(".s-hero"), 5200, () => { h = (h + 1) % ASK.length; Q("#nowWho").textContent = ASK[h][0]; type(Q("#nowWhat"), ASK[h][1], 24); Q("#rpLine").textContent = RP[h]; });

/* a week of clients */
Q("#weekRow").innerHTML = CAST.learners.map(l => `<li data-in><div class="ph"><img src="${img("learner-" + l.k)}" alt="${l.n}, ${l.r.toLowerCase()} (AI-generated)" loading="lazy"><span class="chip"><span class="mk ${l.m}"></span>${l.m === "tw" ? "Asked the twin" : "Role-play"}</span></div><time>${l.when}</time><b>${l.n}, ${l.r.toLowerCase()}</b><p>${l.did}.</p></li>`).join("");

/* the cast */
Q("#cast").innerHTML = CAST.personas.map(p => `<li data-in><div class="ph"><img src="${img("persona-" + p.k)}" alt="${p.n}, ${p.r.toLowerCase()} (AI-generated role-play character)" loading="lazy"><span class="chip"><span class="mk rp"></span>${p.sit}</span></div><b>${p.n}</b><span>${p.r}</span><p><em>What they won’t say</em><i>${p.hid}</i></p></li>`).join("");
const cast = QA("#cast li"); let c = 0;
every(Q("#cast"), 2400, () => { cast.forEach(x => x.classList.remove("peek")); cast[c % cast.length].classList.add("peek"); c++; });

/* real coaches */
Q("#wall").innerHTML = K.coaches().slice(0, 12).map(c => `<li><img src="${c.img}" alt="" loading="lazy"><span><b>${c.name}</b><span class="${c.live ? "live" : ""}">${c.live ? "Live with clients" : c.role}${c.country ? " · " + c.country : ""}</span></span></li>`).join("");
})();
