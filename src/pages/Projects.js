import React from "react";
import Capy from "../assets/Capybara.jpeg";
import Figma1 from "../assets/Figma1.png";
import Monopoly from "../assets/Monopoly.png";

import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <p className="projects-subtitle">✴ PROJECT</p>
        <h1 className="projects-title">Recent Projects</h1>
        <p className="projects-description">
          These projects are from our school projects that I just recently made. 
          I'm still learning about the ropes of using Figma, and
          studying coding — mainly focusing on React and Java.
        </p>
      </div>

      <div className="projects-grid">

        <div className="project-card">
          <div className="project-image">
            <img src={Figma1} alt="Figma1" />
            <div className="overlay">
              <a
                href="https://www.figma.com/proto/5l30xJlZsnltDjJErgUDyE/Resort-to-Dea-?node-id=359-329&p=f&t=zYvbTNI5mj9b1vi0-1&scaling=min-zoom&content-scaling=fixed&page-id=63%3A5670&starting-point-node-id=522%3A268"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="view-button">VIEW</button>
              </a>
            </div>
          </div>
          <div className="project-info">
            <p className="project-number">001.</p>
            <p className="project-name">RESORT WEB DESIGN</p>
            <p className="project-year">// 2025</p>
          </div>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img src={Capy} alt="Capybara" />
            <div className="overlay">
              <button className="view-button">VIEW</button>
            </div>
          </div>
          <div className="project-info">
            <p className="project-number">002.</p>
            <p className="project-name">CONTACT NOW</p>
            <p className="project-year">// 2025</p>
          </div>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img src={Capy} alt="Capybara" />
            <div className="overlay">
              <button className="view-button">VIEW</button>
            </div>
          </div>
          <div className="project-info">
            <p className="project-number">003.</p>
            <p className="project-name">YOUR PROJECT</p>
            <p className="project-year">// 2025</p>
          </div>
        </div>

        <div className="project-card">
          <div className="project-image">
            <img src={Monopoly} alt="Monopoly" />
            <div className="overlay">
              <button className="view-button">VIEW</button>
            </div>
          </div>
          <div className="project-info">
            <p className="project-number">004.</p>
            <p className="project-name">COULD BE HERE</p>
            <p className="project-year">// 2025</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
