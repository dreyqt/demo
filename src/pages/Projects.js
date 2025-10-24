import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMouseParallax } from './useMouseParallax';
import './Projects.css';
import FigmaImage from '../assets/Figma.jpeg'; 

const projects = [
  { 
    id: 1, 
    title: 'Figma UI/UX Design', 
    category: 'UI/UX',
    image: FigmaImage,
    description: 'A modern and clean UI/UX design prototype created in Figma for a mobile app interface.'
  },
 
];

function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const mousePos = useMouseParallax();

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <motion.section
      id="projects"
      className="projects-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div
        className="parallax-bg"
        style={{
          transform: `translate(${mousePos.x * 0.2}px, ${mousePos.y * 0.2}px)`,
        }}
      >
        <div className="floating-icon icon1"></div>
        <div className="floating-icon icon2"></div>
      </div>

      <div className="projects-container">
        <motion.h2
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My Projects
        </motion.h2>

        <div className="filters">
          {['All'].map(cat => (
            <button
              key={cat}
              className={filter === cat ? 'active' : ''}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <motion.div
              key={project.id}
              className="project-card"
              whileHover={{ scale: 1.05, y: -10 }}
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.category}</p>
            </motion.div>
          ))}
        </div>

        {selectedProject && (
  <motion.div
    className="modal"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    onClick={() => setSelectedProject(null)}
  >
    <motion.div
      className="modal-content"
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      onClick={e => e.stopPropagation()}
    >
      <button 
        className="close-btn" 
        onClick={() => setSelectedProject(null)}
      >
        ×
      </button>

      <div className="modal-body">
        <img src={selectedProject.image} alt={selectedProject.title} />
        <h3>{selectedProject.title}</h3>
        <p>{selectedProject.description}</p>
      </div>
    </motion.div>
  </motion.div>
)}

      </div>
    </motion.section>
  );
}

export default Projects;