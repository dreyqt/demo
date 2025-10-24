import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useMouseParallax } from './useMouseParallax';
import './Home.css';

function Home() {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Welcome to My Creative Universe';
  const mousePos = useMouseParallax();

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section
      id="home"
      className="home-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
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
      <div
        className="parallax-bg"
        style={{
          transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
        }}
      >
        <div className="floating-shape shape1"></div>
        <div className="floating-shape shape2"></div>
        <div className="floating-shape shape3"></div>
      </div>
      <div className="home-container">
        <motion.h1
          className="home-title"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {typedText}<span className="cursor">|</span>
        </motion.h1>
        <motion.p
          className="home-subtitle"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Crafting Innovative UI/UX Designs That Inspire
        </motion.p>
        <motion.button
          className="cta-btn"
          whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(158, 240, 26, 0.8)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('profile').scrollIntoView({ behavior: 'smooth' })}
        >
          Explore My Work
        </motion.button>
      </div>
    </motion.section>
  );
}

export default Home;