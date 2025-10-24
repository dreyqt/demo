import React, { useState } from "react";
import Myprofile from "../assets/Profile.jpeg";
import "./Contact.css";

function Contact() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        {/* Left Side */}
        <div className="contact-left">
          <p className="contact-subtitle">Contact</p>
          <h1 className="contact-title">
            LET’S <span>CONNECT!</span>
          </h1>
          <p className="contact-desc">
            If you have any questions or would like to discuss a potential
            project, feel free to get in touch. You’re welcome to{" "}
            <a
              href="#"
              className="link neon-link"
              onClick={(e) => {
                e.preventDefault();
                setShowModal(true);
              }}
            >
              contact me directly
            </a>{" "}
            or schedule a time to connect.
          </p>
          <div className="contact-info">
            <div className="contact-item">
              <h4>Email</h4>
              <p>andreybitoon19@gmail.com</p>
            </div>
            <div className="contact-item">
              <h4>Telephone</h4>
              <p>(+63) 91 207 9607</p>
            </div>
            <div className="contact-item">
              <h4>Info</h4>
              <p></p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="contact-right">
          <div className="profile-card">
            <img src={Myprofile} alt="Profile" />
            <div className="profile-info">
              <h3>Andrey Bitoon</h3>
              <p>UI/UX Designer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Overlay */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button
              className="modal-close-btn"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
            <div className="modal-left">
              <h3>EMAIL</h3>
              <p>andreybitoon19@gmail.com</p>
              <h3>TELEPHONE</h3>
              <p>(+63) 91 207 9607</p>
              <h3>INSTAGRAM</h3>
              <p>@andreybitoon</p>
            </div>
            <div className="modal-right">
              <img src={Myprofile} alt="Profile" />
              <h3>Andrey Bitoon</h3>
              <p>UI/UX Designer</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Contact;
