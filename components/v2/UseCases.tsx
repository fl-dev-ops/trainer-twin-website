import { Aurora } from "@/components/Aurora";
import { CtaLink } from "./CtaLink";

/** Line glyphs on a 24 grid, one per use case. */
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const svg = (children: React.ReactNode) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" {...stroke}>
    {children}
  </svg>
);

const CASES = [
  {
    title: "Course Q&A",
    body: "Learners ask about your course and get answers in your words, any time.",
    icon: svg(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01" />
      </>,
    ),
  },
  {
    title: "After a live class or masterclass",
    body: "Learners clear their doubts that evening, with your recordings and material behind every answer.",
    icon: svg(
      <>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
      </>,
    ),
  },
  {
    title: "Role-play practice",
    body: "Learners choose a role-play, practise the conversation, then the twin debriefs them using your methodology.",
    icon: svg(
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5" />
      </>,
    ),
  },
  {
    title: "Deal support",
    body: "Learners share a screenshot of a real conversation with a client or buyer and get their next move.",
    icon: svg(
      <path d="M21 12l-8.5 8.5a5 5 0 0 1-7-7L14 5a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 8" />,
    ),
  },
  {
    title: "A new income stream",
    body: "Embed your twin on your own website. Learners pay as they go, topping up minutes when they need them, and payments come straight to your account.",
    icon: svg(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M14.8 9.2c-.5-.9-1.6-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2s1.2 1.7 2.8 2.1 2.8 1 2.8 2.2-1.2 2.1-2.8 2.1c-1.3 0-2.4-.6-2.9-1.5M12 6.3v1.5M12 16.2v1.5" />
      </>,
    ),
  },
];

/**
 * "What coaches are exploring with their twins" — five ways coaches use a twin,
 * and a sixth card inviting a different idea. Keeps the `modes` id the page's
 * navigation and the section's gradient already hang on.
 */
export function UseCases() {
  return (
    <section className="sec sec--aurora" id="modes" aria-labelledby="modes-h">
      <Aurora
        className="sec-aurora"
        colorStops={["--tt-blue-300", "--tt-primary-subtle", "--tt-primary"]}
        blend={0.78}
        amplitude={0.65}
        speed={0.32}
        lightMode
      />
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Use cases</span>
          <h2 id="modes-h">What coaches are exploring with their twins</h2>
          <p>
            These are the ways coaches, trainers and professors are exploring
            their twins with us.
          </p>
        </div>

        <div className="uc-grid" data-reveal data-reveal-delay="100">
          {CASES.map((item) => (
            <article key={item.title} className="uc-card">
              <span className="uc-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
          <article className="uc-card uc-card--idea">
            <span className="uc-icon">
              {svg(
                <>
                  <path d="M4 13a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                  <path d="M15 13a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2z" />
                  <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
                </>,
              )}
            </span>
            <h3>Have a different idea for your twin?</h3>
            <p>We’d be happy to explore it with you.</p>
            <div className="uc-cta">
              <CtaLink size="md" href="#early-access" className="hdr-cta">
                Tell us your idea
              </CtaLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
