import React from "react";
import profile from '../assets/Profile.jpeg'
import './Profile.css'

function Profile(){
    return(

        <section id="profile" className="profile-section">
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
            <div className="profile-container">
                <div className="profile-text">
                    <h1>Hello, I'm <span className="highlight">Andrey Biot Bitoon</span></h1>
                    <h3>UI/UX Designer</h3>
                    <p>
                        Welcome to my very own portfolio.
                    </p>

                    <button className="btn">View my Projects</button>
                </div>

                <div className="profile-image">
                    <img
                        src={profile}
                        alt="Your Profile"
                    />
                </div>
            </div>
        </section>
    );
}

export default Profile