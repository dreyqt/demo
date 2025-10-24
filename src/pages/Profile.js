import React from "react";
import prof from "../assets/prof.png";
import "./Profile.css";

function Profile() {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-content">
        <div className="left-section">
          <h1 className="name">
            <span className="italic">AN</span>DREY <span className="italic">BITOON</span>
          </h1>
          <p className="description">
            An aspiring Web Designer and Game Developer based in Philippines, I craft precisely designed worlds with
            polished and impactful visuals for artist.
          </p>

          <a href="/Andrey_Bitoon_CV.pdf" download className="showreel-btn">
            Download CV
          </a>
          <img
            src={prof}
            alt="prof"
            className="profile-image"
          />
        </div>

        <div className="right-section">
          <div className="info-block">
            <h4>UI/UX DESIGN</h4>
            <p>
              Crafting dynamic and user-friendly pleasing designs to enhance your projects.
            </p>
          </div>
          <hr />
          <div className="info-block">
            <h4>Game Development</h4>
            <p>
              Developing impactful vision and amazing concepts aligned with games are one of my best hobbies.
            </p>
          </div>
          <hr />
          <div className="info-block">
            <h4>Website Developer</h4>
            <p>
              Developing websites that turns your ideas into reality. 
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
