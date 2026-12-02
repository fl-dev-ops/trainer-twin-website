/** The people behind TrainerTwin. Photos live in /public/v2/team. */
const TEAM = [
  { name: "Shanmuga Anandaraman", role: "Co-founder & CEO", cred: "Ex-Director of Product, Freshworks", photo: "shyam-anandaraman", href: "https://www.linkedin.com/in/shyamanandaraman/" },
  { name: "Harini Shekar", role: "Co-founder & CTO", cred: "Ex-AI Director, PayPal", photo: "harini-shekar", href: "https://www.linkedin.com/in/harini-shekar/" },
  { name: "Dharshini Jenefer", role: "Partnerships", cred: "MA Education, Azim Premji University", photo: "dharshini-jenefer", href: "https://www.linkedin.com/in/dharshini-jenefer-b8445398/" },
  { name: "Catherine Nivedha", role: "Growth and Product", cred: "British Council coach, 9 years", photo: "catherine-nivedha", href: "https://www.linkedin.com/in/catherine-nivedha-7a27811b0/" },
  { name: "Lalith Kumar", role: "GTM Engineer", cred: "Ex-co-founder, Cliency", photo: "lalith-kumar", href: "https://www.linkedin.com/in/lalithlogs/" },
  { name: "Surya Umapathy", role: "Founding AI Engineer", cred: "Ex-Freshworks", photo: "surya-umapathy", href: "https://www.linkedin.com/in/suryaumapathy2812/" },
  { name: "Bhuvan T", role: "Founding Designer", cred: "Ex-Freshworks", photo: "bhuvan-t", href: "https://www.linkedin.com/in/bhuvanui/" },
  { name: "Sandhya Shanmuga Sundaram", role: "Admin & HR", cred: "Ex-Siemens (US) · Ex-Amazon (India)", photo: "sandhya", href: "https://www.linkedin.com/company/trainertwin-by-forever-learning/" },
];

export function Team() {
  return (
    <section className="sec sec--line team" id="team" aria-labelledby="team-h">
      <div className="wrap">
        <div className="head" data-reveal>
          <span className="eyebrow">Team</span>
          <h2 id="team-h">The team behind TrainerTwin.</h2>
        </div>
        <ul className="team-grid" data-reveal data-reveal-delay="100">
          {TEAM.map((person) => (
            <li key={person.name}>
              <a
                className="team-card"
                href={person.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${person.name}, ${person.role}, on LinkedIn`}
              >
                <img
                  src={`/v2/team/${person.photo}.jpg`}
                  alt=""
                  width={320}
                  height={320}
                  loading="lazy"
                />
                <span className="team-name">{person.name}</span>
                <span className="team-role">{person.role}</span>
                <span className="team-cred">{person.cred}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
