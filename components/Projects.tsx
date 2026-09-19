import styles from "./Projects.module.css";
import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    title: "Customer Relationship System",
    tags: ["SA/SE", "ERD", "DFD", "SQL"],
    desc:
      "A comprehensive CRM system designed to manage customer data, track interactions, and analyze sales pipelines. Includes full system analysis documentation with Entity Relationship Diagrams and Data Flow Diagrams.",
    githubUrl: "https://github.com/devitnang/Customer_Relationship_Management_System_SQL",
    deliverables: ["System Analysis", "ERD", "DFD", "SQL Scripts"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Library Management System",
    tags: ["SA/SE", "ERD", "DFD", "SQL"],
    desc:
      "A library management platform handling book inventory, member registration, borrowing records, and return tracking. Designed with full system analysis artifacts and a normalized relational database schema.",
    githubUrl: "https://github.com/devitnang/Library_Mangement_System_SA",
    deliverables: ["System Analysis", "ERD", "DFD", "SQL Scripts"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="8" y1="10" x2="14" y2="10" />
      </svg>
    ),
  },
  {
    title: "Online Groceries App",
    tags: ["Flutter", "REST API", "Spring Boot", "Java"],
    desc:
      "Developed an Online Groceries App using Flutter and REST API by using Java Spring Boot to simulate real-world API integration. Implemented product browsing, categories, product details, API data fetching, and responsive UI.",
    githubUrl: "https://github.com/devitnang/my_app",
    deliverables: ["Flutter App", "REST API", "Spring Boot", "Mobile UI"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    title: "E-Commerce UI",
    tags: ["Flutter", "Dart", "Mobile UI", "Responsive"],
    desc:
      "Designed and developed an E-Commerce user interface using Flutter. Implemented product listings, product details, navigation, shopping cart UI, responsive layouts, and a clean user experience across different screen sizes.",
    githubUrl: "https://github.com/devitnang/mid-ecommerce-flutter",
    deliverables: ["Flutter UI", "Shopping Cart", "Product Details", "Responsive Layout"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <ScrollReveal direction="up">
          <h2 className="section-title">
            My <span>Projects</span>
          </h2>
          <div className="title-divider" />
          <p className="section-subtitle">System analysis, mobile & software development projects</p>
        </ScrollReveal>

        <div className={styles.grid}>
          {projects.map((proj, idx) => (
            <ScrollReveal key={proj.title} direction="up" delay={idx * 0.15}>
              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.cardIcon}>{proj.icon}</span>
                  <div className={styles.tags}>
                    {proj.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{proj.title}</h3>
                  <p className={styles.cardDesc}>{proj.desc}</p>

                  <div className={styles.artifacts}>
                    <div className={styles.artifactsLabel}>Deliverables</div>
                    <div className={styles.artifactList}>
                      {proj.deliverables.map((a) => (
                        <span key={a} className={styles.artifact}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="12" height="12">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={styles.cardFooter}>
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.githubBtn}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    View on GitHub
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* More Projects on GitHub (Borderless Animated Underline Link) */}
        <ScrollReveal direction="up" delay={0.3}>
          <div className={styles.moreWrap}>
            <a
              href="https://github.com/devitnang?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.moreBtn}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span className={styles.moreText}>More Projects on GitHub...</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" className={styles.arrowIcon}>
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
