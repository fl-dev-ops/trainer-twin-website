/**
 * "What they've told us. In their own messages." From the V16 prototype: Olga's
 * message as the lead quote with three numbers under it, then four smaller
 * cards: a learner, two coaches' WhatsApp messages and a thread between Olga and
 * the team.
 */
const STATS = [
  { n: "30+", t: "screenshots her learners sent the twin in under 48 hours" },
  { n: "+60 min", t: "one learner used up her minutes and asked for more" },
  { n: "1 hour", t: "of checking her twin before she said “good enough”" },
];

export function Testimonials() {
  return (
    <section className="ts" id="said" aria-labelledby="said-h">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">What they say</span>
          <h2 id="said-h">
            <span className="ts-soft">What they’ve told us.</span> In their own messages.
          </h2>
          <p>Coaches, and the people they coach. Shared with their permission.</p>
        </div>

        <figure className="ts-feat" data-reveal data-reveal-delay="100">
          <div className="ts-fbg" aria-hidden="true" />
          <div className="ts-fin">
            <blockquote>“I finished 2 sessions. Feels good enough to be honest.”</blockquote>
            <figcaption>
              <span className="ts-av ts-av--tw">OS</span>
              <div>
                <b>Olga Sinenko</b>
                <small>Real-estate sales coach, Dubai · on calibrating her twin</small>
              </div>
              <span className="ts-tag">WhatsApp</span>
            </figcaption>
            <div className="ts-stats">
              {STATS.map((s) => (
                <div key={s.n}>
                  <b>{s.n}</b>
                  <span>{s.t}</span>
                </div>
              ))}
            </div>
          </div>
        </figure>

        <div className="ts-notes" data-reveal data-reveal-delay="150">
          <figure className="ts-nt">
            <p>
              “So I usually work with a twin… just send a screenshot of the chat with the buyer, and
              then the twin is replying what should be next.”
            </p>
            <figcaption>
              <span className="ts-av ts-av--gr">E</span>
              <div>
                <b>E.</b>
                <small>Learner using Olga’s twin</small>
              </div>
            </figcaption>
          </figure>

          <figure className="ts-nt">
            <p className="ts-wa">
              The analysis is very good.<span>5:26 pm</span>
            </p>
            <figcaption>
              <span className="ts-av ts-av--gr">PA</span>
              <div>
                <b>Prathosh A P</b>
                <small>Assoc. Prof., IISc · on our coaching method</small>
              </div>
            </figcaption>
          </figure>

          <figure className="ts-nt">
            <p className="ts-wa">
              You have created an interesting product…<span>8:22 pm</span>
            </p>
            <figcaption>
              <span className="ts-av ts-av--gr">GR</span>
              <div>
                <b>Gopal RajGuru</b>
                <small>Sales, leadership and negotiation coach</small>
              </div>
            </figcaption>
          </figure>

          <figure className="ts-nt ts-nt--thread">
            <p className="ts-lbl">Olga and our team, on WhatsApp</p>
            <div className="ts-msg ts-msg--me">
              A learner has used all her minutes but is still using the twin. Add more?
            </div>
            <div className="ts-msg">Let’s give her more</div>
            <div className="ts-msg ts-msg--me">Added 60 more mins ✅</div>
            <div className="ts-msg">I’ll even ask her to record a voice note</div>
          </figure>
        </div>
      </div>
    </section>
  );
}
