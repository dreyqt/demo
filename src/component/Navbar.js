import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./Navbar.css";

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const observerRef = useRef(null); // To store the observer instance

  const handleScrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id); // Optionally set immediately on click for instant feedback
    }
  };

  useEffect(() => {
    const sections = ["home", "profile", "about", "projects", "contact"];
    const observerOptions = {
      root: null, // Use the viewport
      rootMargin: "0px",
      threshold: 0.5, // 50% of the section must be visible to trigger
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    observerRef.current = new IntersectionObserver(observerCallback, observerOptions);

    // Observe each section
    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        observerRef.current.observe(section);
      }
    });

    // Cleanup on unmount
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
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
          {["home", "profile", "about", "projects", "contact"].map((id) => (
            <motion.button
              key={id}
              onClick={() => handleScrollTo(id)}
              className={activeSection === id ? "active" : ""}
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