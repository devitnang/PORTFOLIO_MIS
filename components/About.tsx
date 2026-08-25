import styles from "./About.module.css";
import ScrollReveal from "./ScrollReveal";

const careerPaths = [
  {
    title: "System Analyst",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <circle cx="11" cy="11" r="8"/>
        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        <line x1="11" y1="8" x2="11" y2="14"/>
        <line x1="8" y1="11" x2="14" y2="11"/>
      </svg>
    ),
    desc: "Analyze and design information systems to meet business needs.",
  },
  {
    title: "IT Consultant",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <path d="M12 2a6 6 0 0 1 6 6c0 2.22-1.21 4.16-3 5.2V16a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.8C7.21 12.16 6 10.22 6 8a6 6 0 0 1 6-6z" />
        <path d="M9 21h6" />
        <path d="M10 18h4" />
      </svg>
    ),
    desc: "Advise organizations on technology strategies and solutions.",
  },
  {
    title: "Data Analyst",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    desc: "Transform raw data into actionable business insights.",
  },
  {
    title: "Database Administrator",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    desc: "Design, implement, and maintain database systems.",
  },
  {
    title: "System Administrator",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
    desc: "Configure, manage, and ensure smooth operation of IT infrastructure and servers.",
  },
];

export default function About() {
  return (
    <section id="about" className={`section section-alt`}>
      <div className="container">
        <ScrollReveal direction="up">
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <div className="title-divider" />
          <p className="section-subtitle">Get to know who I am and what drives me</p>
        </ScrollReveal>

        <div className={styles.grid}>
          {/* Bio */}
          <ScrollReveal direction="right" delay={0.1}>
            <div className={styles.bio}>
              <div className={styles.infoCard}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Name</span>
                  <span className={styles.infoValue}>Devit NANG</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Program</span>
                  <span className={styles.infoValue}>Management Information Systems</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Education</span>
                  <span className={styles.infoValue}>SETEC Institute</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Year</span>
                  <span className={styles.infoValue}>Year 4, Semester 1</span>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>GitHub</span>
                  <a
                    href="https://github.com/devitnang"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.infoLink}
                  >
                    @devitnang
                  </a>
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Telegram</span>
                  <a
                    href="https://t.me/nangdevit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.infoLink}
                  >
                    @nangdevit
                  </a>
                </div>
              </div>

              <p className={styles.bioText}>
                I am a final-year MIS student at SETEC Institute with a strong passion
                for leveraging technology to solve real-world business problems. My
                academic journey has equipped me with hands-on experience in system
                analysis, database design, and information systems development.
              </p>
              <p className={styles.bioText}>
                I enjoy designing efficient data architectures, creating clear system
                documentation (ERDs, DFDs), and working collaboratively on
                projects that make an impact.
              </p>
            </div>
          </ScrollReveal>

          {/* Career paths */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className={styles.careers}>
              <h3 className={styles.careerHeading}>Good Career Paths for MIS</h3>
              <div className={styles.careerGrid}>
                {careerPaths.map((c) => (
                  <div key={c.title} className={styles.careerCard}>
                    <span className={styles.careerIcon}>{c.icon}</span>
                    <div>
                      <h4 className={styles.careerTitle}>{c.title}</h4>
                      <p className={styles.careerDesc}>{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
