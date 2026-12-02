/**
 * "What they've told us. In their own messages." From the V16 prototype: four
 * cards on a soft orange-and-blue ground: a learner, two coaches' WhatsApp
 * messages and a thread between Olga and the team.
 */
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

        <div className="ts-feat" data-reveal data-reveal-delay="100">
          <div className="ts-fbg" aria-hidden="true" />
          <div className="ts-notes">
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
      </div>
    </section>
  );
}
