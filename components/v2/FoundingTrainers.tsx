"use client";

import { Aurora } from "@/components/Aurora";
import { Card, CardBody, CardTitle } from "@/components/Card";
import { DraggableMarquee } from "@/components/DraggableMarquee";
import { CtaLink } from "./CtaLink";

type Founder = {
  name: string;
  /** Role and country, as on the November page. */
  meta: string;
  /** What they are exploring with their twin. */
  uses: string[];
  live: boolean;
  photo: string;
};

const FOUNDERS: Founder[] = [
  { name: "Vasanth Bhat", meta: "Staff engineer & tech career coach · India", uses: ["Role-plays with twin debrief"], live: true, photo: "vasanth-bhat" },
  { name: "Olga Sinenko", meta: "Real-estate sales coach · UAE", uses: ["Role-plays with twin debrief", "Deal support"], live: true, photo: "olga-sinenko" },
  { name: "Aishwarya Naresh Reganti", meta: "Founder & CEO, LevelUp Labs · US", uses: ["Course Q&A"], live: false, photo: "aishwarya-reganti" },
  { name: "Prathosh A P", meta: "ML professor, IISc · India", uses: ["Course Q&A"], live: false, photo: "prathosh-a-p" },
  { name: "Jameel", meta: "Demand planning interview coach · Canada", uses: ["Role-plays with twin debrief"], live: false, photo: "jameel" },
  { name: "Antoni Lacinai", meta: "Keynote speaker & communication coach · Sweden", uses: ["Role-plays with twin debrief"], live: false, photo: "antoni-lacinai" },
  { name: "Daniele Ponzo", meta: "English coach for IT professionals · Italy", uses: [], live: false, photo: "daniele-ponzo" },
  { name: "Darren Mitchell", meta: "Sales leadership coach · Australia", uses: [], live: false, photo: "darren-mitchell" },
  { name: "Tony Latimer", meta: "CEO & leadership coach · Singapore", uses: ["Course Q&A"], live: false, photo: "tony-latimer" },
  { name: "Marcus Cauchi", meta: "Sales prospecting coach · UK", uses: ["Course Q&A"], live: false, photo: "marcus-cauchi" },
  { name: "Bevan Broadbent", meta: "Founder coach · UK", uses: ["Lead generation"], live: false, photo: "bevan-broadbent" },
  { name: "Flo Akinbiyi", meta: "Communication coach & TEDx speaker · UAE", uses: ["Executive speaking practice"], live: false, photo: "flo-akinbiyi" },
  { name: "Gopal RajGuru", meta: "Sales, leadership & negotiation coach · Switzerland", uses: ["Role-plays with twin debrief", "Course Q&A"], live: false, photo: "gopal-rajguru" },
  { name: "Seán Weafer", meta: "Sales & leadership mentor · Ireland", uses: ["Mentoring", "Role-plays with twin debrief"], live: false, photo: "sean-weafer" },
  { name: "Clive Miller", meta: "Complex B2B sales coach · UK", uses: ["Course Q&A"], live: false, photo: "clive-miller" },
  { name: "Shehzad Mukadam", meta: "Sales trainer · UAE", uses: ["Role-plays with twin debrief", "1:1 coaching"], live: false, photo: "shehzad-mukadam" },
  { name: "Natalie Serebrennik", meta: "Career & executive presence coach · Canada", uses: ["Role-plays with twin debrief"], live: false, photo: "natalie-serebrennik" },
];

/** Messages coaches have sent, shown under the cards. Images are screenshots. */
type Note = { who: string; role: string; quote?: string; time?: string; image?: string; avatar?: string };
const NOTES: Note[] = [
  { who: "Olga Sinenko", role: "Real-estate sales coach · Dubai, calibrating her twin", image: "olga-whatsapp" },
  { who: "Prathosh A P", role: "Assoc. Prof., IISc / IITD, on our coaching method", quote: "The analysis is very good.", time: "5:26 pm", avatar: "prathosh-avatar" },
  { who: "Gopal RajGuru", role: "Sales, leadership & negotiation coach", quote: "You have created an interesting product…", time: "8:22 PM", avatar: "gopal-avatar" },
  { who: "E.", role: "Learner using Olga’s twin", quote: "So I usually work with a twin… just send a screenshot of the chat with the buyer, and then the twin is replying what should be next." },
];

type MarqueeItem = Founder | "others";
const MARQUEE_ITEMS: MarqueeItem[] = [...FOUNDERS, "others"];

/**
 * v3-only: draggable, infinitely looping story cards. The 48-second duration
 * matches the previous CSS marquee exactly.
 */
export function FoundingTrainers({
  eyebrow,
  headClassName,
}: {
  /** A small label over the heading. The homepage sets one; the older pages have none. */
  eyebrow?: string;
  /** Extra class on the heading block, for a page that restyles it. */
  headClassName?: string;
} = {}) {
  return (
    <section
      className="sec sec--aurora found"
      id="founders"
      aria-labelledby="found-h"
    >
      {/* The same wash that opens "What your twin can do", on the same three
          tokens — the two light sections either side of the dark band read as
          one pair rather than as two unrelated grounds. */}
      <Aurora
        className="sec-aurora"
        colorStops={["--tt-blue-300", "--tt-primary-subtle", "--tt-primary"]}
        blend={0.78}
        amplitude={0.65}
        speed={0.32}
        lightMode
      />
      <div className="wrap">
        <div
          className={headClassName ? `head ${headClassName}` : "head"}
          data-reveal
        >
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2 id="found-h">Coaches around the world are exploring their twins.</h2>
        </div>
      </div>
      <div data-reveal data-reveal-delay="100">
        <DraggableMarquee
          items={MARQUEE_ITEMS}
          getItemKey={(item) => (item === "others" ? item : item.name)}
          renderItem={(item, _index, duplicate) =>
            item === "others" ? (
              <OthersCard duplicate={duplicate} />
            ) : (
              <FounderCard founder={item} duplicate={duplicate} />
            )
          }
          durationSeconds={48}
          repeatCount={2}
          pauseOnHover
          className="found-rail"
          trackClassName="found-track"
          label="TrainerTwin community stories. Drag or use the left and right arrow keys."
        />
      </div>
      <div className="wrap">
        <div className="notes" data-reveal>
          <h3 className="notes-title">What they’ve told us</h3>
          <ul className="notes-grid">
            {NOTES.map((note) => (
              <li key={note.who + (note.quote ?? "")} className="note">
                {note.image ? (
                  <img
                    className="note-shot"
                    src={`/v2/notes/${note.image}.jpg`}
                    alt={`Message from ${note.who}`}
                    loading="lazy"
                  />
                ) : (
                  <p className="note-quote">
                    “{note.quote}”
                    {note.time ? <span className="note-time">{note.time}</span> : null}
                  </p>
                )}
                <p className="note-who">
                  {note.avatar ? (
                    <img src={`/v2/notes/${note.avatar}.jpg`} alt="" width={28} height={28} />
                  ) : null}
                  <span>
                    <b>{note.who}</b>
                    {note.role}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FounderCard({
  founder,
  duplicate,
}: {
  founder: Founder;
  duplicate: boolean;
}) {
  const label = duplicate ? "" : founder.name;
  return (
    <Card className="found-card">
      <CardBody className="found-copycol">
        <CardTitle display className="found-name">
          {founder.name}
        </CardTitle>
        <p className="found-domain">{founder.meta}</p>
        <p className={founder.live ? "found-status found-status--live" : "found-status"}>
          {founder.live ? "Live" : "Shown interest · Demo built"}
        </p>
        {founder.uses.map((line) => (
          <p key={line} className="found-copy">
            {line}
          </p>
        ))}
      </CardBody>
      <div className="found-media">
        <img
          className="found-photo"
          src={`/v2/coaches/${founder.photo}.jpg`}
          alt={label}
          width={800}
          height={800}
          loading="lazy"
        />
      </div>
    </Card>
  );
}

function OthersCard({ duplicate }: { duplicate: boolean }) {
  return (
    <Card className="found-card found-card--others">
      <CardBody className="found-copycol found-copycol--others">
        <h3 className="found-others">
          And many more are already exploring what we’re building.
        </h3>
        <CtaLink
          href="#early-access"
          className="hero-v3-cta found-cta"
          tabIndex={duplicate ? -1 : undefined}
        >
          Talk to us
        </CtaLink>
      </CardBody>
    </Card>
  );
}
