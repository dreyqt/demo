import React from "react";
import "./About.css";

function About() {
  const skills = [
    { name: "Figma  " },
    { name: "HTML" },
    { name: "CSS"},
    { name: "React"},
    { name: "JAVA"},
    { name: "Laravel "},
    { name: "JavaScript",},
  ];


  const repeatedSkills = [...skills, ...skills, ...skills, ...skills, ...skills];

  return (
    <section id="about" className="about-container">
  <h1 className="about-title">SKILLS SKILLS</h1>

  <div className="marquee">
    <div className="marquee-content">
      {repeatedSkills.map((item, index) => (
        <div key={index} className="skills-item">
          <span className="skills-name">{item.name}</span>
          <span className="skills-count">{item.count}</span>
        </div>
      ))}
    </div>
  </div>
</section>

  );
}

export default About;
