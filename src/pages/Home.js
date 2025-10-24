import React from "react";
import homi from "../assets/homi.png";
import plant from "../assets/plant.png";
import "./Home.css";

const Home = () => {

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="home-section">
      <div className="grain-overlay"></div>

      <img src={plant} alt="plant" className="home-logo" />

      <div className="home-content">
        <h1 className="home-title">
          TURN YOUR IDEA
          <span className="idea-s">
            S
            <img src={homi} alt="homi" className="s-icon" />
          </span>
          <br /> INTO REALITY
        </h1>


        <button className="contact-btn" onClick={scrollToContact}>
          <span className="arrow"></span>
          Get in Touch
        </button>
      </div>

      <div className="info-text">
        <span className="plus">+</span>
        2025 I am an aspiring UI/UX designer, Game Developer, and a Website
        designer. Honing my skills in a good possible way.
      </div>
    </section>
  );
};

export default Home;
