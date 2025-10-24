import React, { useState, useEffect } from "react";
import Myprofile from "../assets/Profile.jpeg";
import { FaFacebook, FaInstagram, FaGithub, FaDiscord } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./Contact.css";

function Contact() {
  const [showModal, setShowModal] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setIsSubmitted(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setIsSubmitted(false);
  };

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        closeModal();
      }, 5000); 

      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <section id="contact" className="contact-section">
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

      <div className="contact-container">
        <div className="contact-left">
          <p className="contact-subtitle">Contact Me</p>
          <h1 className="contact-title">
            LET’S <span>CONNECT!</span>
          </h1>
          <p className="contact-desc">
            If you have any questions or would like to discuss a potential project,
            feel free to get in touch. You’re welcome to{" "}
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
              <h4>Information</h4>
              <p>Liloan, Cebu City</p>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <div className="profile-card">
            <img src={Myprofile} alt="Profile" />
            <div className="profile-info">
              <h3>Andrey Bitoon</h3>
              <p>UI/UX Designer</p>
            </div>

            <div className="social-icons">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=andreybitoon0%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email via Gmail"
              >
                <MdEmail />
              </a>
              <a
                href="https://www.facebook.com/ndreybitoon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.instagram.com/andreybitoon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.github.com/dreyqt"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Github"
              >
                <FaGithub />
              </a>
              <a
                href="https://discord.gg/pF8N2A8t"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord"
              >
                <FaDiscord />
              </a>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-left">
              {!isSubmitted ? (
                <>
                  <h3>Contact Me</h3>
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <label>Name</label>
                    <input type="text" placeholder="Yourname" required />

                    <label>Email</label>
                    <input type="email" placeholder="Your email" required />

                    <label>Message</label>
                    <textarea
                      placeholder="Please provide more information"
                      rows="4"
                      required
                    ></textarea>

                    <button type="submit" className="submit-btn">Submit</button>
                  </form>
                </>
              ) : (
                <div className="success-message">
                  <h3 style={{ color: '#00ff00', textAlign: 'center' }}>Thank You!</h3>
                  <p style={{ color: '#bbb', textAlign: 'center', fontSize: '1.1rem' }}>
                    Your message has been submitted successfully. I'll get back to you soon!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Contact;