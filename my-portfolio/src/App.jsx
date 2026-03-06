import React from "react";
import Navbar from "./Navbar";
import data from "./data";
import "./portfolio.css";
import myimg from "./assets/pass_photo.jpg";
// import './App.css'

function App() {

  const p = data;

  return (
    <>
      <Navbar name={p.name} />

      <section id="home" className="hero">

        <img
          src={myimg}
          alt="profile"
          className="profile"
        />

        <h1>
          Hi, I'm <span>{p.name}</span>
        </h1>

        <h2>{p.title}</h2>

        <p className="hero-text">
          {p.desc}
        </p>

      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p className="hero-text">{p.about}</p>
      </section>

      <section id="education" className="section">
        <h2>Education</h2>

        {p.education.map((edu, i) => (
          <div key={i} className="card">
            <h3>{edu.degree}</h3>
            <p>{edu.college}</p>
            <span>{edu.year}</span>
          </div>
        ))}

      </section>

      {/* <section id="skills" className="section">
          <h2>Skills</h2>

          <div className="skills-grid">
            {p.skills.map((s, i) => (
              <div key={i} className="skill">{s}</div>
            ))}
          </div>

        </section> */}


      <section id="skills" className="skills-section">

        <h2>Technical Skills</h2>

        <p className="skills-sub">
          A comprehensive overview of my technical skills and development expertise
        </p>

        <div className="skills-grid">

          {p.skills.map((skill, i) => (
            <div className="skill-card" key={i}>

              <img
                src={skill.icon}
                alt={skill.name}
                className="skill-icon"
              />

              <h3 className="skill-name">{skill.name}</h3>

              <p className="skill-type">{skill.type}</p>

            </div>
          ))}

        </div>

      </section>

      <section id="projects" className="projects-section">

        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">

          {p.projects.map((pro, i) => (

            <div key={i} className="project-card">

              <h3>{pro.title}</h3>

              <p className="project-desc">{pro.description}</p>

              <div className="tech-section">
                <h4>Technologies Used</h4>

                <div className="tech-tags">
                  {pro.tech.map((t, index) => (
                    <span key={index} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>

              <div className="feature-section">
                <h4>Key Features</h4>

                <ul>
                  {pro.features.map((f, index) => (
                    <li key={index}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="project-buttons">

                <a href={pro.github} target="_blank" rel="noreferrer" className="btn-outline">
                  View Code
                </a>

                <a href={pro.live} target="_blank" rel="noreferrer" className="btn-primary">
                  Live Demo
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>

      <section id="experience" className="section">
        <h2>Experience</h2>

        {p.experience.map((exp, i) => (
          <div key={i} className="card">
            <h3>{exp.role}</h3>
            <h4>{exp.company}</h4>
            <h5>{exp.year}</h5>
            <br />
            <p>{exp.desc}</p>
          </div>
        ))}

      </section>

      <section id="contact" className="contact-section">

        <div className="contact-header">
          <h2>Get In Touch</h2>
          <p>
            I'm always open to discussing new opportunities, interesting projects,
            or just having a chat about technology
          </p>
        </div>

        <div className="contact-container">

          {/* LEFT SIDE */}
          <div className="contact-info">

            <h3>Let's Connect</h3>

            <p>
              Whether you have a project in mind, want to collaborate, or just want
              to say hello, I'd love to hear from you. Feel free to reach out
              through any of the channels below.
            </p>

            <div className="info-item">
              <span className="icon">📧</span>
              <div>
                <h4>Email</h4>
                <p>prashantmish932@gmail.com</p>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p>+91 9540396441</p>
              </div>
            </div>

            <div className="info-item">
              <span className="icon">📍</span>
              <div>
                <h4>Location</h4>
                <p>Delhi, India</p>
              </div>
            </div>

          </div>


          {/* RIGHT SIDE FORM */}

          <div className="contact-form">

            <h3>Send a Message</h3>

            <form>

              <div className="form-row">

                <div className="form-group">
                  <label>Name *</label>
                  <input type="text" placeholder="Your full name" />
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" placeholder="your.email@example.com" />
                </div>

              </div>

              <div className="form-group">
                <label>Subject *</label>
                <input type="text" placeholder="What's this about?" />
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea rows="5" placeholder="Tell me about your project or just say hello..."></textarea>
              </div>

              <button className="send-btn">Send Message</button>

            </form>

          </div>

        </div>

      </section>

      <footer className="footer">
        <p>© 2024 Aas Mohammad. Built with React & modern web technologies.</p>

        <p className="footer-love">
          Designed and developed with ❤️
        </p>
      </footer>
    </>
  );
}

export default App;