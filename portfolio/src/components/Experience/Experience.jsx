import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';
import { experience } from '../../data/portfolioData.js';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">
            Where I've <span className="accent-word">worked</span>
          </h2>
        </motion.div>

        <div className="timeline">
          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              <div className="timeline-marker">
                <span className="timeline-marker-dot">
                  <FiBriefcase size={14} />
                </span>
              </div>
              <div className="timeline-card card">
                <span className="timeline-duration">{item.duration}</span>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
                <ul className="timeline-points">
                  {item.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
