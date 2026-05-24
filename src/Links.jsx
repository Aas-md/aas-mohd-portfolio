import { FaGithub, FaLinkedin, FaCode  ,FaEnvelope, FaExternalLinkAlt, FaFileAlt } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si"; 

import "./Links.css";

export default function Links() {
  let resumeLink = "https://drive.google.com/file/d/1Rh0gZsYhRo4Jk0ZuPz8J0-UzQFg3W3JV/view?usp=drive_link";
  let githubLink = "https://github.com/Aas-md";
  let linkedInLink = "https://www.linkedin.com/in/aas-mohammad-a28a9a202/";
  let leetcodeLink = "https://leetcode.com/u/aasmohd7071/"

  return (
    <div className="hero-buttons-container">
      <div className="main-buttons">
        <a href={resumeLink} target="_blank" rel="noreferrer" className="resume-btn">
          <FaFileAlt />
          View & Download Resume
        </a>

        <a href="#projects" className="work-btn">
          Explore My Work
        </a>
      </div>

      <div className="social-icons">
        <a href={githubLink} target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href={linkedInLink} target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>

        <a href={leetcodeLink} target="_blank" rel="noreferrer">
          <SiLeetcode  />
        </a>

        <a href="mailto:test@gmail.com">
          <FaEnvelope />
        </a>
      </div>
    </div>
  );
}
