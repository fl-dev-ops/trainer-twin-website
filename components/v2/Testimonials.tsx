/**
 * "What they've told us": four cards on a soft orange-and-blue ground. Olga's
 * WhatsApp message, two coaches' messages, and a learner's words. Coaches show
 * their photo; the learner, who has none, shows an initial.
 */
export function Testimonials() {
  return (
    <section className="ts" id="said" aria-labelledby="said-h">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">What they say</span>
          <h2 id="said-h">What they’ve told us</h2>
        </div>

        <div className="ts-feat" data-reveal data-reveal-delay="100">
          <div className="ts-fbg" aria-hidden="true" />

          <div className="ts-notes">
            <figure className="ts-nt">
              <div className="ts-pic">
                <img
                  src="/v2/notes/olga-whatsapp.jpg"
                  alt="WhatsApp message from Olga: I finished 2 sessions. Feels good enough to be honest."
                  width={876}
                  height={260}
                  loading="lazy"
                />
              </div>
              <figcaption>
                <img className="ts-face" src="/v2/coaches/olga-sinenko.jpg" alt="" width={44} height={44} loading="lazy" />
                <div>
                  <b>Olga Sinenko</b>
                  <small>Real-estate sales coach · Dubai, calibrating her twin</small>
                </div>
              </figcaption>
            </figure>

            <figure className="ts-nt">
              <div className="ts-chat">
                <p className="ts-bubble">
                  The analysis is very good.<span>5:26 pm</span>
                </p>
              </div>
              <figcaption>
                <img className="ts-face" src="/v2/coaches/prathosh-a-p.jpg" alt="" width={44} height={44} loading="lazy" />
                <div>
                  <b>Prathosh A P</b>
                  <small>Assoc. Prof., IISc / IITD, on our coaching method</small>
                </div>
              </figcaption>
            </figure>

            <figure className="ts-nt">
              <div className="ts-chat">
                <p className="ts-bubble">
                  You have created an interesting product…<span>8:22 PM</span>
                </p>
              </div>
              <figcaption>
                <img className="ts-face" src="/v2/coaches/gopal-rajguru.jpg" alt="" width={44} height={44} loading="lazy" />
                <div>
                  <b>Gopal RajGuru</b>
                  <small>Sales, leadership &amp; negotiation coach</small>
                </div>
              </figcaption>
            </figure>

            <figure className="ts-nt">
              <blockquote className="ts-quote">
                “So I usually work with a twin… just send a screenshot of the chat with the buyer, and
                then the twin is replying what should be next.”
              </blockquote>
              <figcaption>
                <span className="ts-initial" aria-hidden="true">E</span>
                <div>
                  <b>E.</b>
                  <small>Learner using Olga’s twin</small>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
