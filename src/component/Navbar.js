import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import './Navbar.css';

function Navbar() {
  const [activeSection, setActiveSection] = useState('home');

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Update active section on scroll
  useEffect(() => {
    const handleScrollEvent = () => {
      const sections = ['home', 'profile', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScrollEvent);
    return () => window.removeEventListener('scroll', handleScrollEvent);
  }, []);

  return (
    <motion.div 
      className="navbar-container"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="bottom-navbar">
        <nav className="nav-links">
          {['home', 'profile', 'about', 'projects', 'contact'].map((id) => (
            <motion.button
              key={id}
              onClick={() => handleScroll(id)}
              className={activeSection === id ? 'active' : ''}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </motion.button>
          ))}
        </nav>
      </div>
    </motion.div>
  );
}

export default Navbar;
