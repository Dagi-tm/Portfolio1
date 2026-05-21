import "./App.css";

const skills = [
  "React",
  "TypeScript",
  "Responsive Design",
  "UI/UX systems",
  "Performance",
  "API integration",
];

const projects = [
  {
    title: "Modern Analytics Dashboard",
    description:
      "A clean, data-driven dashboard built for fast decision making and mobile-first use.",
    tags: ["React", "Tailwind", "Figma"],
  },
  {
    title: "Brand Experience Website",
    description:
      "A polished portfolio site combining motion, content hierarchy, and accessibility.",
    tags: ["TypeScript", "CSS Grid", "Animations"],
  },
  {
    title: "E-commerce Launch Page",
    description:
      "A conversion-focused product page with custom interactions and checkout flows.",
    tags: ["JavaScript", "SEO", "Performance"],
  },
];

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#hero">
          Dagem Zerihun
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="hero" className="hero-section">
          <div className="hero-copy">
            <div className="hero-photo">
              <img
                src="https://via.placeholder.com/150"
                alt="Dagem Zerihun"
                className="profile-photo"
              />
            </div>
            <p className="eyebrow">Creative web developer</p>
            <h1>Hi, I’m Dagem Zerihun.</h1>
            <p className="hero-text">
              I build polished and responsive digital experiences for brands
              that want to grow online. My focus is fast interfaces, thoughtful
              design systems, and strong storytelling.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                View projects
              </a>
              <a className="button secondary" href="#contact">
                Resume
              </a>
              <a className="button secondary" href="#contact">
                Let’s connect
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <strong>6+</strong>
                <span>Years experience</span>
              </div>
              <div>
                <strong>25+</strong>
                <span>Projects completed</span>
              </div>
              <div>
                <strong>Remote</strong>
                <span>Friendly collaboration</span>
              </div>
            </div>
          </div>

          <aside className="hero-card">
            <div className="hero-card-panel">
              <span className="badge">Featured</span>
              <h2>Design system for a finance brand</h2>
              <p>
                Delivered a scalable, accessible UI library with reusable cards,
                charts, and onboarding flows.
              </p>
              <div className="hero-tags">
                <span>React</span>
                <span>Networking</span>
                <span>Figma</span>
              </div>
            </div>
          </aside>
        </section>

        <section id="about" className="section-panel about-panel">
          <div className="section-head">
            <span className="section-number">01.</span>
            <h2>About me</h2>
          </div>
          <div className="about-grid">
            <div>
              <p>
                I design and build responsive websites and tools for modern
                companies. My goal is to create digital products that feel fast,
                clear, and enjoyable to use.
              </p>
              <p>
                I enjoy working across the full product lifecycle: from research
                and strategy to polished interfaces and smooth delivery.
              </p>
            </div>
            <div className="about-cards">
              <div>
                <strong>Design systems</strong>
                <p>Component-driven UI patterns that scale with teams.</p>
              </div>
              <div>
                <strong>Performance</strong>
                <p>Fast load times without sacrificing visual polish.</p>
              </div>
              <div>
                <strong>Collaboration</strong>
                <p>Clear communication with product and design partners.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section-panel experience-panel">
          <div className="section-head">
            <span className="section-number">02.</span>
            <h2>Experience</h2>
          </div>
          <div className="experience-grid">
            <article className="experience-card">
              <strong>Frontend Developer</strong>
              <span> 2026 </span>
              <p>
                Built responsive web apps for clients using React, TypeScript,
                and modern frontend architecture.
              </p>
            </article>
            <article className="experience-card">
              <strong>Networking</strong>
              <span> 2024-2025</span>
              <p>Designed and configured a small office network system.</p>
            </article>
            <article className="experience-card">
              <strong>Audio recognition using python</strong>
              <span>2025</span>
              <p>
                build audio recognition systems that analyze sound signals and
                identify spoken words, patterns, or specific audio events in
                real time.
              </p>
            </article>
          </div>
        </section>

        <section id="skills" className="section-panel skills-panel">
          <div className="section-head">
            <span className="section-number">03.</span>
            <h2>Skills</h2>
          </div>
          <div className="skill-grid">
            {skills.map((skill) => (
              <div key={skill} className="skill-card">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section-panel projects-panel">
          <div className="section-head">
            <span className="section-number">04.</span>
            <h2>Projects</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-card__top">
                  <span className="badge">Project</span>
                  <p className="project-title">{project.title}</p>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section-panel contact-panel">
          <div className="section-head">
            <span className="section-number">05.</span>
            <h2>Let’s work together</h2>
          </div>
          <div className="contact-copy">
            <p>
              If you have a project, idea, or role where I can help, send a note
              and I’ll reply quickly.
            </p>
            <a
              className="button primary contact-button"
              href="mailto:dagem2152@gmail.com"
            >
              dagem2152@gmail.com
            </a>
            <p
              style={{ marginTop: "18px", color: "rgba(255, 255, 255, 0.72)" }}
            >
              Phone: +251 969687325
            </p>
            <div className="social-links" style={{ marginTop: "24px" }}>
              <a
                href="https://github.com/Dagi-tm"
                target="_blank"
                rel="noopener noreferrer"
                className="button secondary"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="page-footer">
        © {currentYear} Dagem Zerihun. Crafted for clarity, performance, and
        growth.
      </footer>
    </div>
  );
}

export default App;
