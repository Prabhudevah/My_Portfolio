import { useState } from "react";
import profileImg from "../assets/Mypicture.jpeg";
import resumePdf from "../assets/resume/Prabhu_H.pdf";
import About from "./About";
function ProjectCard({ title, description, tags, link }) {
  return (
    <a className="card" href={link} target="_blank" rel="noreferrer">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tags">
        {tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
}
function MainContent() {
  const [activeSection, setActiveSection] = useState(null);

  const handleNav = (e, section) => {
    e.preventDefault();
    setActiveSection(section);
  };

  const experiences = [
    {
      role: "Intern - Frontend Developer",
      company: "Grow Tech.",
      period: "July 2025- Aug 2025",
      description:
        "Building responsive web applications using React and modern JavaScript.",
    },
    {
      role: "Web Developer Intern",
      company: "Rooman Technologies",
      period: "Sept 2024 - Dec 2024",
      description:
        "Developed and maintained client websites using HTML, CSS, and JavaScript.",
    },
  ];

  const handleResumeDownload = () => {
    const link = document.createElement("a");
    link.href = resumePdf;
    link.download = "Prabhu_Resume.pdf";
    link.click();
  };
  const projects = [
    {
      title: "Fake Job Post Detection System",
      description:
        "ML-powered web app to classify fraudulent job postings with explainable insights.",
      tags: ["Html", "Css", "Javascript", "Python", "Machine Learning"],
      link: "https://github.com/Prabhudevah/Final-Year-project",
    },
    {
      title: "Photography_project",
      description:
        "A minimal photo/ video gallery with potrait navigation and lazy loading.",
      tags: ["Html", "Css", "Javascript"],
      link: "https://github.com/Prabhudevah/Photography_project",
    },
    {
      title: "Portfolio",
      description:
        "A minimal portfolio website to showcase my projects and skills.",
      tags: ["Html", "Css", "Javascript", "React"],
      link: "https://github.com/Prabhudevah/Portfolio",
    },
  ];
  return (
    <>
      <header id="top" className="hero">
        <div className="container">
          <nav className="nav">
            <a className="brand" href="#top"></a>
            <div className="nav-links">
              <a
                href="#About"
                className={activeSection === "about" ? "active" : undefined}
                onClick={(e) => handleNav(e, "about")}
              >
                About
              </a>
              <a
                href="#projects"
                className={activeSection === "projects" ? "active" : undefined}
                onClick={(e) => handleNav(e, "projects")}
              >
                Projects
              </a>
              <a
                href="#contact"
                className={activeSection === "contact" ? "active" : undefined}
                onClick={(e) => handleNav(e, "contact")}
              >
                Contact
              </a>
            </div>
          </nav>
          <div
            className="hero-inner"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              minHeight: "70vh",
            }}
          >
            <span
              style={{
                fontSize: "2.2rem",
                color: "#6EE7B7", // mint green
                marginBottom: "0.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontWeight: "600",
                textShadow: "0 2px 4px rgba(0,0,0,0.2)", // soft reflection-like shadow
              }}
            >
              <span>👨‍💻</span> Aspiring Software Developer
            </span>

            <h1
              style={{
                fontWeight: "bold",
                fontSize: "2.5rem",
                marginBottom: "0.5rem",
              }}
            >
              Hi, I'm Prabhu{" "}
              <span role="img" aria-label="wave">
                👋
              </span>
            </h1>
            <p
              style={{
                fontSize: "1.15rem",
                color: "#e0e0e0",
                maxWidth: "650px",
                margin: "0 auto 1.5rem auto",
                lineHeight: "1.7",
                textAlign: "center",
                background: "rgba(40,40,40,0.07)",
                padding: "1.2rem 2rem 3rem",
                borderRadius: "12px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
              }}
            >
              A dedicated Software Developer with strong skills in Python, Java,
              JavaScript, and SQL, along with hands-on experience in frameworks
              such as React.js, Node.js, Spring Boot, and Hibernate. Skilled in
              building full-stack applications, scalable backend systems, and
              AI-powered solutions.
              <br />
              <br />I have successfully completed multiple academic and personal
              projects, including web applications, machine learning models, and
              database management systems. My focus is on developing efficient,
              user-friendly, and impactful solutions that address real-world
              challenges.
            </p>
            <div
              style={{
                display: "flex",
                gap: "2rem",
                justifyContent: "center",
                marginBottom: "2rem",
              }}
            >
              <br />
              <div>
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "1.5rem",
                    color: "#4caf50",
                  }}
                >
                  4
                </span>
                <br />
                <span style={{ fontSize: "1rem", color: "#aaa" }}>
                  Years Education
                </span>
              </div>
              <div>
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "1.5rem",
                    color: "#4caf50",
                  }}
                >
                  3+
                </span>
                <br />
                <span style={{ fontSize: "1rem", color: "#aaa" }}>
                  Projects Completed
                </span>
              </div>
              <div>
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "1.5rem",
                    color: "#4caf50",
                  }}
                >
                  10+
                </span>
                <br />
                <span style={{ fontSize: "1rem", color: "#aaa" }}>
                  Technologies
                </span>
              </div>
            </div>
            <div
              className="cta-group"
              style={{
                marginBottom: "2rem",
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
              }}
            >
              <a
                className="btn primary"
                href="#projects"
                onClick={(e) => handleNav(e, "projects")}
              >
                View Projects
              </a>
              <a
                className="btn"
                href="#contact"
                onClick={(e) => handleNav(e, "contact")}
              >
                Contact Me
              </a>
              <a
                className="btn"
                href="#about"
                onClick={(e) => handleNav(e, "about")}
              >
                About Me
              </a>
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.05)",
                padding: "2rem",
                borderRadius: "1rem",
                maxWidth: 600,
                width: "100%",
                marginBottom: "1rem",
              }}
            >
              <h2 style={{ fontWeight: "bold", marginBottom: "1rem" }}>
                Resume
              </h2>
              <p style={{ marginBottom: "1rem", color: "#ccc" }}>
                Download or view my detailed resume to learn more about my
                experience and skills.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  justifyContent: "center",
                }}
              >
                <a
                  className="btn primary"
                  href={resumePdf}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Resume
                </a>
                <button className="btn" onClick={handleResumeDownload}>
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {activeSection === "about" && (
          <section id="about" className="section container">
            <div className="profile-section">
              <div className="profile-image">
                <img src={profileImg} alt="Prabhu" />
              </div>
              <div className="profile-info">
                <h2>About Me</h2>
                <p className="lead">
                  I'm <strong>Prabhu</strong>, a dedicated and detail-oriented
                  software developer passionate about building user-friendly and
                  efficient web applications.
                </p>

                <p className="muted">
                  I specialize in developing responsive websites and scalable
                  applications using modern technologies. Beyond coding, I enjoy
                  exploring new frameworks, enhancing my skills, and
                  contributing to open-source projects.
                </p>

                <br />
                <button className="btn primary" onClick={handleResumeDownload}>
                  📄 Download Resume
                </button>
              </div>
            </div>
            <div className="experience-section">
              <br />
              <h3>Experience</h3>
              <div className="timeline">
                {experiences.map((exp, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h4>{exp.role}</h4>
                      <p className="company">{exp.company}</p>
                      <p className="period">{exp.period}</p>
                      <p className="description">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeSection === "projects" && (
          <section id="projects" className="section container">
            <h2>Projects</h2>
            <p className="lead">
              Selected work that balances clarity, performance, and
              maintainability.
            </p>
            <div className="grid">
              {projects.map((p) => (
                <ProjectCard key={p.title} {...p} />
              ))}
            </div>
          </section>
        )}

        {activeSection === "contact" && (
          <section id="contact" className="section container">
            <h2>Contact</h2>
            <p>
              Have a project in mind or want to collaborate? Reach out and let’s
              build something great.
            </p>
            <div className="cta-group">
              <a className="btn primary" href="mailto:prabhudevah003@gmail.com">
                Email me
              </a>
              <a
                className="btn"
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Prabhu. All rights reserved.</p>
          <div className="nav-links">
            <a
              href="https://github.com/Prabhudevah"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.instagram.com/prabhu_hiremath_003/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/in/prabhu-hiremath-9262b82b8/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default MainContent;
