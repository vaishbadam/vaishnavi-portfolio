import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const projects = [
  {
    number: "01",
    type: "DATABASE · BUSINESS ANALYTICS",
    title: "Sales & Order Management Analytics",
    description: "A MySQL analytics system built to turn retail transaction data into useful business insights — from revenue performance to customer retention.",
    tags: ["MySQL", "CTEs", "Window Functions", "RFM Analysis"],
    details: [
      "Designed a normalized relational schema with customers, products, orders, order items, payments and audit logs.",
      "Analyzed net revenue, average order value, category contribution and month-over-month growth.",
      "Built customer segments and repeat-purchase analysis using RFM-style logic.",
      "Created views, stored procedures, triggers and indexes for reporting and operational workflows."
    ],
    github: "https://github.com/vaishbadam",
    mark: "SQL"
  },
  {
    number: "02",
    type: "DATA VISUALIZATION",
    title: "Uber Analysis Dashboard",
    description: "An interactive Power BI dashboard exploring trip patterns, revenue trends and peak-hour activity.",
    tags: ["Power BI", "Data Visualization", "KPIs"],
    details: [
      "Built an interactive dashboard to explore Uber trip data.",
      "Created KPIs, charts and filters to track revenue, trip trends and peak hours."
    ],
    github: "https://github.com/vaishbadam",
    mark: "BI"
  },
  {
    number: "03",
    type: "DATABASE MANAGEMENT",
    title: "Voting System",
    description: "A DBMS-based voting system focused on structured voter and candidate records, vote casting and result analysis.",
    tags: ["SQL", "DBMS", "Relational Design"],
    details: [
      "Designed relational tables for voter and candidate management.",
      "Implemented SQL queries to support vote casting and result analysis."
    ],
    github: "https://github.com/vaishbadam",
    mark: "DB"
  }
];

const skills = [
  ["Programming", "Python", "SQL", "Java"],
  ["Data & Analysis", "Pandas", "NumPy", "Data Cleaning", "Data Visualization", "Statistics Basics"],
  ["Visualization", "Power BI (Basic)", "Tableau", "Matplotlib"],
  ["Database & Tools", "MySQL", "GitHub", "Jupyter Notebook", "VS Code"]
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>V<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Skills", "Projects", "Education", "Contact"].map(item =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-resume" href="/resume.pdf" download>Resume <Arrow diagonal /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"></span> COMPUTER SCIENCE STUDENT · HYDERABAD, INDIA</div>
            <h1>Curious mind.<br /><em>Meaningful</em> work.</h1>
            <p className="hero-intro">Hi, I’m <strong>Vaishnavi</strong> — an aspiring Data Analyst and Software Developer who enjoys finding patterns in data, building useful things and learning how technology can solve real problems.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <Arrow /></a>
              <a className="text-link" href="/resume.pdf" download>Download resume <Arrow diagonal /></a>
            </div>
            <div className="hero-meta">
              <div><span className="meta-value">8.73</span><span className="meta-label">CURRENT CGPA</span></div>
              <div><span className="meta-value">03</span><span className="meta-label">FEATURED PROJECTS</span></div>
              <div><span className="meta-value">2027</span><span className="meta-label">GRADUATION*</span></div>
            </div>
            <p className="micro-note">*Expected graduation year — please confirm before publishing.</p>
          </div>
          <div className="hero-art" aria-label="Abstract decorative illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="art-card">
              <span className="art-small">A NOTE ON MY WORK</span>
              <div className="art-monogram">V<span>.</span></div>
              <div className="art-bottom"><span>DATA</span><span>DESIGN</span><span>DEVELOPMENT</span></div>
            </div>
            <span className="floating-note note-top">always learning ↗</span>
            <span className="floating-note note-bottom">less noise, more insight.</span>
            <div className="dot-grid"></div>
          </div>
          <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <div className="section-kicker reveal">01 / A LITTLE ABOUT ME</div>
          <div className="about-grid">
            <h2 className="section-title reveal">I like making<br /><em>things make sense.</em></h2>
            <div className="about-text reveal">
              <p>I’m a Computer Science and Engineering student at CMR Technical Campus, Hyderabad. I’m interested in the space where data, technology and problem-solving meet.</p>
              <p>My current focus is strengthening my foundations in SQL, Python, data analysis and software development through hands-on projects. I enjoy learning by building, asking questions and improving one iteration at a time.</p>
              <div className="availability"><span className="availability-dot"></span> Open to internship opportunities</div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <div className="section-kicker reveal">02 / WHAT I WORK WITH</div>
          <div className="section-heading-row reveal">
            <h2 className="section-title">Tools of my<br /><em>curiosity.</em></h2>
            <p className="section-aside">A growing toolkit for exploring data, building solutions and communicating ideas clearly.</p>
          </div>
          <div className="skills-grid">
            {skills.map(([group, ...items], index) => (
              <div className="skill-card reveal" key={group} style={{ transitionDelay: `${index * 80}ms` }}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group}</h3>
                <div className="skill-pills">{items.map(item => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-pad" id="projects">
          <div className="section-kicker reveal">03 / SELECTED PROJECTS</div>
          <div className="section-heading-row reveal">
            <h2 className="section-title">Learning by<br /><em>building.</em></h2>
            <p className="section-aside">A few projects where I’ve applied concepts to practical problems. Select a project to see more detail.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-row reveal ${activeProject === index ? "expanded" : ""}`} key={project.number}>
                <button className="project-main" onClick={() => setActiveProject(activeProject === index ? null : index)} aria-expanded={activeProject === index}>
                  <span className="project-number">{project.number}</span>
                  <span className="project-info">
                    <span className="project-type">{project.type}</span>
                    <span className="project-title">{project.title}</span>
                    <span className="project-description">{project.description}</span>
                    <span className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</span>
                  </span>
                  <span className="project-mark">{project.mark}</span>
                  <span className="project-expand">{activeProject === index ? "−" : "+"}</span>
                </button>
                {activeProject === index && (
                  <div className="project-details">
                    <div><span className="detail-label">WHAT I DID</span><ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div>
                    <a className="text-link" href={project.github} target="_blank" rel="noreferrer">View on GitHub <Arrow diagonal /></a>
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className="micro-note">GitHub project links are placeholders — replace them with your actual repository URLs before publishing.</p>
        </section>

        <section className="education section-wrap section-pad" id="education">
          <div className="section-kicker reveal">04 / THE LEARNING PATH</div>
          <div className="section-heading-row reveal">
            <h2 className="section-title">Grounded in<br /><em>learning.</em></h2>
            <p className="section-aside">My academic journey so far.</p>
          </div>
          <div className="timeline">
            <div className="timeline-item reveal">
              <span className="timeline-date">2023 — PRESENT</span>
              <div><h3>Bachelor of Technology</h3><p>Computer Science & Engineering · CMR Technical Campus, Hyderabad</p><span className="timeline-result">CGPA: 8.73</span></div>
            </div>
            <div className="timeline-item reveal">
              <span className="timeline-date">2021 — 2023</span>
              <div><h3>Intermediate · MPC</h3><p>Narayana Junior College, Sanga Reddy</p><span className="timeline-result">915 / 1000 marks</span></div>
            </div>
            <div className="timeline-item reveal">
              <span className="timeline-date">2021</span>
              <div><h3>SSC</h3><p>Sri Chaitanya Techno School, Armoor</p><span className="timeline-result">GPA: 10 / 10</span></div>
            </div>
          </div>
          <div className="certifications reveal">
            <span className="detail-label">CERTIFICATIONS</span>
            <div className="cert-item"><span>Gen AI</span><span>NASSCOM Skill Development Program</span><Arrow diagonal /></div>
            <div className="cert-item"><span>Data Analyst</span><span>Microsoft · Simplilearn Certificate</span><Arrow diagonal /></div>
          </div>
        </section>

        <section className="contact section-wrap section-pad" id="contact">
          <div className="section-kicker reveal">05 / LET’S CONNECT</div>
          <div className="contact-panel reveal">
            <div>
              <p className="contact-overline">HAVE A ROLE, IDEA OR QUESTION?</p>
              <h2>Let’s make<br /><em>something useful.</em></h2>
              <p className="contact-copy">I’m always happy to connect, learn about opportunities and talk about projects.</p>
            </div>
            <div className="contact-links">
              <a href="mailto:vaishnavibadam2005@gmail.com"><span>Email</span><strong>vaishnavibadam2005@gmail.com</strong><Arrow diagonal /></a>
              <a href="tel:+916309338371"><span>Phone</span><strong>+91 63093 38371</strong><Arrow diagonal /></a>
              <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Add your LinkedIn profile URL</strong><Arrow diagonal /></a>
              <a href="https://github.com/vaishbadam" target="_blank" rel="noreferrer"><span>GitHub</span><strong>github.com/vaishbadam</strong><Arrow diagonal /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">V<span>.</span></a>
        <span>© {new Date().getFullYear()} Vaishnavi. Made with curiosity.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
