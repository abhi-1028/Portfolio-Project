import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { projects, projectFilters } from '../../data/portfolioData.js';
import './Projects.css';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <span className="eyebrow">Projects</span>
          <h2 className="section-title">
            Things I've <span className="accent-word">built</span>
          </h2>
          <p className="section-desc">
            A selection of projects spanning frontend, backend, and full stack development.
          </p>
        </motion.div>

        <div className="projects-filters" role="tablist" aria-label="Filter projects">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              role="tab"
              aria-selected={activeFilter === filter}
              className={`filter-btn ${activeFilter === filter ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <motion.p
            className="projects-empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            No projects tagged "{activeFilter}" yet — check back soon.
          </motion.p>
        )}

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className="project-card card"
              >
                <div className="project-image-wrap">
                  <img src={project.image} alt={project.title} className="project-image" loading="lazy" />
                  <div className="project-overlay">
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-overlay-btn"
                      aria-label={`Live demo of ${project.title}`}
                    >
                      <FiExternalLink size={17} />
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-overlay-btn"
                      aria-label={`GitHub repository for ${project.title}`}
                    >
                      <FiGithub size={17} />
                    </a>
                  </div>
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                      <FiExternalLink size={14} /> Live Demo
                    </a>
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm project-github-btn">
                      <FiGithub size={14} /> GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
