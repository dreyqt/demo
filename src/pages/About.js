import React from "react";
import Profile from '../assets/Profile.jpeg'
import './About.css'

function About(){
    return(

        <section id="about" className="about-section">
            <div className="particle particle1"></div>
            <div className="particle particle2"></div>
            <div className="particle particle3"></div>
            <div className="particle particle4"></div>
            <div className="particle particle5"></div>
            <div className="particle particle6"></div>
            <div className="particle particle7"></div>
            <div className="particle particle8"></div>
            <div className="particle particle9"></div>
            <div className="particle particle10"></div>
            <div className="about-container">
                <div className="about-image">
                    <img
                        src={Profile}
                        alt="About Me"
                    />
                </div>

                <div className="about-text">
                    <h2>About Me</h2>
                    <p>
                        Hi! I'm <strong>Athara M. Malacay</strong>, a passionate UI/UX Designer who enjoys turning ideas into beautiful, 
                        interactive prototypes. 
                    </p>
                    <p>
                        My Goal is to create user-friendly and responsive designs that not only function well but also create great user 
                        experiences.
                    </p>

                    <ul className="about-list">
                        <li>📖 Bachelor of Science in Information Technology</li>
                        <li>💻UI/Ux Designer</li>
                        <li>📍Danao City, Cebu</li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default About