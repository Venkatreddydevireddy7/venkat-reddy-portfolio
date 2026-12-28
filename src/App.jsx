import React from "react";
import "./App.css";

const skills = ["C", "C++", "Python", "JavaScript", "HTML", "CSS", "React", "Git & GitHub"];

const projects = [
  {
    number: "01",
    name: "Portfolio Website",
    type: "WEB DEVELOPMENT",
    description: "A personal portfolio showcasing my technical skills, projects and journey as a developer.",
    tech: "React · CSS · JavaScript",
    link: "https://github.com/Venkatreddydevireddy7"
  },
  {
    number: "02",
    name: "Project Two",
    type: "PERSONAL PROJECT",
    description: "Add your project description here. Explain the problem you solved and the technologies you used.",
    tech: "Add your technologies",
    link: "https://github.com/Venkatreddydevireddy7"
  },
  {
    number: "03",
    name: "Project Three",
    type: "DEVELOPMENT",
    description: "Showcase another project here with a short explanation of its features and purpose.",
    tech: "Add your technologies",
    link: "https://github.com/Venkatreddydevireddy7"
  }
];

const linkedin = "https://www.linkedin.com/in/devireddy-venkatreddy-52938a382";
const github = "https://github.com/Venkatreddydevireddy7";

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">VR<span>.</span></a>
        <div className="nav-links">
          <a href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a>
          <a href="#projects">Projects</a><a href="#contact" className="nav-contact">Let's Talk ↗</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability"><span className="green-dot"></span> AVAILABLE FOR OPPORTUNITIES</div>
          <p className="hero-small">HELLO, I'M</p>
          <h1>Venkatreddy<br /><span>Devireddy.</span></h1>
          <p className="hero-description">An aspiring developer passionate about building meaningful digital experiences through creativity, technology and continuous learning.</p>
          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">Explore My Work ↗</a>
            <a href="#contact" className="secondary-btn">Get In Touch</a>
          </div>
          <div className="hero-socials">
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-top"><span>DEVELOPER / CREATIVE THINKER</span><span>2026 — PRESENT</span></div>
          <div className="monogram"><span>V</span><span>R</span></div>
          <div className="visual-bottom"><p>BUILDING IDEAS.</p><p>WRITING CODE.</p><p>CREATING IMPACT.</p></div>
          <div className="visual-index">01 / 04</div>
        </div>
        <div className="hero-footer"><span>BASED IN INDIA</span><span>SCROLL TO EXPLORE ↓</span><span>DESIGN · CODE · CREATE</span></div>
      </section>

      <section className="section about" id="about">
        <div className="section-label"><span>01 / ABOUT ME</span><span>GET TO KNOW ME</span></div>
        <div className="about-grid">
          <h2>Curious mind.<br /><span>Creative developer.</span></h2>
          <div className="about-text">
            <p>I'm Venkatreddy Devireddy, an aspiring developer who enjoys exploring technology and turning ideas into practical digital solutions.</p>
            <p>I believe in learning by building. Every project gives me an opportunity to improve my skills, experiment with new technologies and understand how things work.</p>
            <p>My goal is to become a skilled developer and create applications that make a meaningful difference.</p>
            <a href="#contact" className="text-link">Let's connect ↗</a>
          </div>
        </div>
      </section>

      <section className="section skills" id="skills">
        <div className="section-label"><span>02 / MY TOOLKIT</span><span>TECHNOLOGIES & SKILLS</span></div>
        <h2>Tools I use to<br /><span>bring ideas to life.</span></h2>
        <div className="skills-grid">
          {skills.map((skill, index) => <div className="skill-card" key={skill}><span className="skill-number">0{index + 1}</span><h3>{skill}</h3><span className="skill-arrow">↗</span></div>)}
        </div>
        <p className="skill-note">Always learning. Always experimenting. Always improving.</p>
      </section>

      <section className="section projects" id="projects">
        <div className="section-label"><span>03 / SELECTED WORK</span><span>MY PROJECTS</span></div>
        <div className="projects-heading"><h2>Ideas into<br /><span>reality.</span></h2><p>A collection of projects where I experiment, learn and develop my technical abilities.</p></div>
        <div className="project-list">
          {projects.map(project => <a className="project-card" href={project.link} target="_blank" rel="noreferrer" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div className="project-info"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><span className="project-tech">{project.tech}</span></div>
            <span className="project-arrow">↗</span>
          </a>)}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="section-label"><span>04 / CONTACT</span><span>LET'S CONNECT</span></div>
        <p className="contact-small">HAVE AN IDEA? LET'S MAKE IT HAPPEN.</p>
        <h2>Let's build<br /><span>something great.</span></h2>
        <p className="contact-description">Interested in connecting, collaborating or discussing technology? Find me here.</p>
        <div className="contact-links">
          <a href={linkedin} target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>Connect with me ↗</strong></a>
          <a href={github} target="_blank" rel="noreferrer"><span>GITHUB</span><strong>Explore my repositories ↗</strong></a>
        </div>
        <footer><a href="#home" className="footer-logo">VR.</a><p>Designed & developed by Venkatreddy Devireddy.</p><a href="#home">BACK TO TOP ↑</a></footer>
      </section>
    </div>
  );
}

export default App;
