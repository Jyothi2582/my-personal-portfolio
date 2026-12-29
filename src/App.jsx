import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./App.css";

const pageNames = ["Home", "About", "Skills", "Projects", "Contact"];

const pageVariants = {
  initial: { opacity: 0, y: 28, scale: 0.985 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.99,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const skills = [
  "HTML", "CSS", "JavaScript", "React",
  "Python", "SQL", "Django", "Git & GitHub",
];

const projects = [
  {
    number: "01",
    category: "MUSIC EXPERIENCE",
    name: "AURORA",
    description:
      "An interactive music visualizer with animated audio experiences, multiple visual modes and a modern interface.",
    tags: ["JavaScript", "Django", "PostgreSQL", "Cloudinary"],
    link: "https://jyothi2582.github.io/AURORA/",
    linkLabel: "Explore project",
  },
  {
    number: "02",
    category: "DESIGN STUDIO",
    name: "Interface Lab",
    description:
      "A creative interface design studio with customizable templates, design controls and live previews.",
    tags: ["React", "CSS", "Framer Motion"],
    link: "https://github.com/Jyothi2582/interface-lab",
    linkLabel: "View on GitHub",
  },
  {
    number: "03",
    category: "FULL-STACK APPLICATION",
    name: "Student Management Portal",
    description:
      "A student record management application with admin login and CRUD operations to add, view, update and delete student details.",
    tags: ["HTML", "CSS", "JavaScript", "Backend", "MySQL"],
    link: "",
    linkLabel: "",
  },
];

function App() {
  const [activePage, setActivePage] = useState(0);

  const goToPage = (index) => {
    setActivePage((index + pageNames.length) % pageNames.length);
  };

  const nextPage = () => goToPage(activePage + 1);
  const previousPage = () => goToPage(activePage - 1);

  return (
    <main className="portfolio page-mode">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />
      <div className="background-glow glow-three" />

      <div className="particles" aria-hidden="true">
        {Array.from({ length: 22 }, (_, index) => (
          <motion.span
            key={index}
            animate={{
              y: [0, -24 - (index % 4) * 5, 0],
              opacity: [0.18, 0.8, 0.18],
              scale: [0.8, 1.35, 0.8],
            }}
            transition={{
              duration: 3 + (index % 5),
              repeat: Infinity,
              delay: index * 0.16,
              ease: "easeInOut",
            }}
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 23) % 100}%`,
            }}
          />
        ))}
      </div>

      <nav className="navbar page-navbar">
        <button className="logo" onClick={() => goToPage(0)} aria-label="Go to home">
          JY<span>.</span>
        </button>

        <div className="nav-links">
          {pageNames.map((page, index) => (
            <button
              key={page}
              className={activePage === index ? "active-nav" : ""}
              onClick={() => goToPage(index)}
              aria-current={activePage === index ? "page" : undefined}
            >
              {page}
            </button>
          ))}
        </div>

        <button className="nav-contact" onClick={() => goToPage(4)}>
          Let's Talk <span aria-hidden="true">↗</span>
        </button>
      </nav>

      <div className="page-stage">
        <AnimatePresence mode="wait">
          <motion.section
            key={activePage}
            className={`screen-page screen-${activePage}`}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {activePage === 0 && (
              <div className="home-layout">
                <div className="hero-content">
                  <div className="availability">
                    <span className="status-dot" />
                    OPEN TO OPPORTUNITIES
                  </div>

                  <p className="intro">HELLO, I'M</p>

                  <motion.h1
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.6 }}
                  >
                    Jyothi
                    <br />
                    <span>Danaboina.</span>
                  </motion.h1>

                  <h2>
                    Aspiring Developer <span>|</span> Creative Thinker
                  </h2>

                  <p className="hero-description">
                    I create meaningful digital experiences by combining
                    creativity, technology and problem-solving. I'm passionate
                    about web development and turning ideas into reality.
                  </p>

                  <div className="hero-buttons">
                    <button className="primary-btn" onClick={() => goToPage(3)}>
                      Explore My Work <span>↗</span>
                    </button>
                    <button className="secondary-btn" onClick={() => goToPage(4)}>
                      Contact Me <span>✉</span>
                    </button>
                  </div>

                  <div className="social-links">
                    <a href="https://github.com/Jyothi2582" target="_blank" rel="noreferrer">GH</a>
                    {/* Replace this LinkedIn URL with your profile URL. */}
                    <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">in</a>
                    {/* Replace this email address with your own. */}
                    <a href="mailto:your-email@example.com">✉</a>
                  </div>
                </div>

                <div className="portrait-area">
                  <motion.div
                    className="orbit orbit-one"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="orbit orbit-two"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 19, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="orbit orbit-three"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                  />

                  <div className="portrait-glow" />

                  <motion.div
                    className="portrait-frame"
                    animate={{ y: [0, -13, 0], rotateY: [-4, 4, -4] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <img
                      src="/profile.png"
                      alt="Portrait of Jyothi"
                      className="profile-image"
                    />
                  </motion.div>

                  <motion.div
                    className="floating-card card-top"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    ✨ Creative Mind
                  </motion.div>
                  <motion.div
                    className="floating-card card-bottom"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {"</>"} Developer
                  </motion.div>
                </div>
              </div>
            )}

            {activePage === 1 && (
              <div className="content-page about-page">
                <p className="section-label">01 / GET TO KNOW ME</p>
                <h1>Curious mind.<br /><span>Creative builder.</span></h1>
                <p className="page-description">
                  I'm a B.Tech Data Science student graduating in 2027,
                  interested in web development and software engineering.
                  I enjoy learning new technologies and building projects
                  that solve real problems.
                </p>
                <div className="about-highlights">
                  <motion.article whileHover={{ y: -7 }}>
                    <span>01</span>
                    <h3>My Education</h3>
                    <p>B.Tech — Data Science</p>
                    <p>Graduation: 2027</p>
                  </motion.article>
                  <motion.article whileHover={{ y: -7 }}>
                    <span>02</span>
                    <h3>My Interests</h3>
                    <p>Frontend Development</p>
                    <p>Software Engineering</p>
                  </motion.article>
                  <motion.article whileHover={{ y: -7 }}>
                    <span>03</span>
                    <h3>My Mindset</h3>
                    <p>Creative thinking</p>
                    <p>Continuous learning</p>
                  </motion.article>
                </div>
              </div>
            )}

            {activePage === 2 && (
              <div className="content-page skills-page">
                <p className="section-label">02 / WHAT I WORK WITH</p>
                <h1>My creative<br /><span>toolkit.</span></h1>
                <p className="page-description">
                  Technologies and tools I use while learning and building
                  digital experiences.
                </p>
                <div className="page-skills">
                  {skills.map((skill, index) => (
                    <motion.article
                      key={skill}
                      className="skill-card"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.07 }}
                      whileHover={{ scale: 1.045, y: -5 }}
                    >
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <h3>{skill}</h3>
                    </motion.article>
                  ))}
                </div>
              </div>
            )}

            {activePage === 3 && (
              <div className="content-page projects-page">
                <p className="section-label">03 / SELECTED WORK</p>
                <h1>Ideas into <span>reality.</span></h1>
                <div className="project-grid page-projects">
                  {projects.map((project) => (
                    <motion.article
                      className="project-card"
                      key={project.number}
                      whileHover={{ y: -7, scale: 1.015 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="project-card-top">
                        <span className="project-number">{project.number}</span>
                        <span className="project-category">{project.category}</span>
                      </div>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                      <div className="project-tags">
                        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      {project.link ? (
                        <a href={project.link} target="_blank" rel="noreferrer">
                          {project.linkLabel} <span>↗</span>
                        </a>
                      ) : (
                        <span className="project-status">Full-stack academic project</span>
                      )}
                    </motion.article>
                  ))}
                </div>
              </div>
            )}

            {activePage === 4 && (
              <div className="content-page contact-page">
                <p className="section-label">04 / LET'S CONNECT</p>
                <h1>Have an idea?<br /><span>Let's build it.</span></h1>
                <p className="page-description">
                  I'm always interested in learning, collaborating and
                  exploring new opportunities.
                </p>
                {/* Replace this email address with your own. */}
                <a href="mailto:your-email@example.com" className="primary-btn">
                  Say Hello <span>✉</span>
                </a>
                <div className="contact-socials">
                  <a href="https://github.com/Jyothi2582" target="_blank" rel="noreferrer">GitHub ↗</a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                </div>
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </div>

      <div className="page-controls">
        <button onClick={previousPage} aria-label="Previous page">←</button>
        <div className="page-dots">
          {pageNames.map((page, index) => (
            <button
              key={page}
              className={activePage === index ? "active-dot" : ""}
              onClick={() => goToPage(index)}
              aria-label={`Open ${page} page`}
            />
          ))}
        </div>
        <span className="page-count">
          {String(activePage + 1).padStart(2, "0")} / 05
        </span>
        <button onClick={nextPage} aria-label="Next page">→</button>
      </div>
    </main>
  );
}

export default App;
