/** Who TrainerTwin is part of, in a floating card between "What's a twin?" and "Use cases". */
const PARTNERS = [
  { name: "Microsoft for Startups", src: "/home-v3/microsoft.png", width: 26, height: 26 },
  { name: "AWS Activate", src: "/v2/partners/aws-dark.png", width: 32, height: 20 },
  { name: "NVIDIA Inception", src: "/v2/partners/nvidia.png", width: 36, height: 24 },
  { name: "Startup India", src: "/v2/partners/startup-india.png", width: 112, height: 25, wordmark: true },
] as const;

export function PartnersStrip() {
  return (
    <section className="ps" aria-label="Part of">
      <div className="ps-card" data-reveal>
        <p className="ps-label">Part of</p>
        <ul className="ps-list">
          {PARTNERS.map((partner) => (
            <li key={partner.name}>
              <img
                src={partner.src}
                alt={"wordmark" in partner ? partner.name : ""}
                width={partner.width}
                height={partner.height}
                loading="lazy"
              />
              {"wordmark" in partner ? null : <span>{partner.name}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
