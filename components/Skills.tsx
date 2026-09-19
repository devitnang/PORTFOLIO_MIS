import styles from "./Skills.module.css";
import ScrollReveal from "./ScrollReveal";

const dbSkills = [
  { name: "Oracle", level: 75, color: "#c74634" },
  { name: "MySQL", level: 85, color: "#00758f" },
  { name: "SQL Server", level: 80, color: "#a91d22" },
  { name: "PostgreSQL", level: 72, color: "#336791" },
];

const toolSkills = [
  {
    name: "Flutter",
    icon: (
      <svg viewBox="0 0 256 317" width="24" height="24">
        <path fill="#47C5FB" d="M158 0 0 158l49 48L255 0zM157 145l-85 85 49 50 49-49 85-86z" />
        <path fill="#00569E" d="m121 280 37 37h97l-85-86z" />
        <path fill="#00B5F8" d="m72 230 48-48 50 49-49 49z" />
      </svg>
    ),
    desc: "Cross-Platform Mobile App Development",
  },
  {
    name: "Figma",
    icon: (
      <svg viewBox="0 0 38 57" fill="none" width="24" height="24">
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1abcfe"/>
        <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z" fill="#0acf83"/>
        <path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19z" fill="#ff7262"/>
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#f24e1e"/>
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#a259ff"/>
      </svg>
    ),
    desc: "UI/UX Design & Prototyping",
  },
  {
    name: "Git / GitHub",
    icon: (
      <svg viewBox="0 0 24 24" fill="var(--primary)" width="24" height="24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
    desc: "Version Control & Collaboration",
  },
  {
    name: "MS Excel / Google Sheets",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#107c41" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M8 13l8 4" />
        <path d="M8 17l8-4" />
      </svg>
    ),
    desc: "Data Analysis & Spreadsheet Modeling",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <ScrollReveal direction="up">
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <div className="title-divider" />
          <p className="section-subtitle">Technologies and tools I work with</p>
        </ScrollReveal>

        <div className={styles.grid}>
          {/* Technical / Database */}
          <ScrollReveal direction="right" delay={0.1}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
                    <ellipse cx="12" cy="5" rx="9" ry="3"/>
                    <path d="M3 5v4c0 1.657 4.03 3 9 3s9-1.343 9-3V5"/>
                    <path d="M3 9v4c0 1.657 4.03 3 9 3s9-1.343 9-3V9"/>
                    <path d="M3 13v4c0 1.657 4.03 3 9 3s9-1.343 9-3v-4"/>
                  </svg>
                </div>
                <h3 className={styles.cardTitle}>Database</h3>
              </div>
              <div className={styles.dbList}>
                {dbSkills.map((db) => (
                  <div key={db.name} className={styles.dbItem}>
                    <div className={styles.dbTop}>
                      <span className={styles.dbName}>{db.name}</span>
                      <span className={styles.dbPercent}>{db.level}%</span>
                    </div>
                    <div className={styles.barBg}>
                      <div
                        className={styles.barFill}
                        style={{
                          width: `${db.level}%`,
                          background: `linear-gradient(90deg, ${db.color}, ${db.color}aa)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Design & Tools */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
                    <path d="M12 19l7-7 3 3-7 7-3-3z"/>
                    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
                    <path d="M2 2l7.586 7.586"/>
                    <circle cx="11" cy="11" r="2"/>
                  </svg>
                </div>
                <h3 className={styles.cardTitle}>Design & Tools</h3>
              </div>
              <div className={styles.toolList}>
                {toolSkills.map((tool) => (
                  <div key={tool.name} className={styles.toolItem}>
                    <div className={styles.toolIconWrap}>{tool.icon}</div>
                    <div>
                      <div className={styles.toolName}>{tool.name}</div>
                      <div className={styles.toolDesc}>{tool.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Technical skills tags */}
              <div className={styles.techSection}>
                <div className={styles.techLabel}>Technical Skills</div>
                <div className={styles.techTags}>
                  {["System Analysis", "ERD Design", "DFD", "SQL Queries", "Data Modeling", "Business Analysis", "Flutter", "Excel & Google Sheets"].map(
                    (t) => (
                      <span key={t} className={styles.techTag}>{t}</span>
                    )
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
