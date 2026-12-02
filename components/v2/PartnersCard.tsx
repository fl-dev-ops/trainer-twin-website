/** Who TrainerTwin is part of: one white card on a soft shadow, the partners in grey. */
const PARTNERS = [
  { name: "Microsoft for Startups", src: "/home-v3/microsoft.png", width: 26, height: 26 },
  { name: "AWS Activate", src: "/v2/partners/aws-dark.png", width: 32, height: 20 },
  { name: "NVIDIA Inception", src: "/v2/partners/nvidia.png", width: 36, height: 24 },
  { name: "Startup India", src: "/v2/partners/startup-india.png", width: 112, height: 25, wordmark: true },
] as const;

export function PartnersCard() {
  return (
    <div className="ps-card">
      <p className="ps-label">TrainerTwin part of</p>
      <ul className="ps-list">
        {PARTNERS.map((partner) => (
          <li key={partner.name}>
            <img
              src={partner.src}
              className={partner.name === "AWS Activate" ? "aws" : undefined}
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
  );
}
