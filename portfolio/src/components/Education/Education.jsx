import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiBook } from 'react-icons/fi';
import { education } from '../../data/portfolioData.js';
import './Education.css';

const levelIcons = [FiAward, FiBookOpen, FiBook];

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <span className="eyebrow">Education</span>
          <h2 className="section-title">
            Academic <span className="accent-word">background</span>
          </h2>
        </motion.div>

        <div className="edu-timeline">
          {education.map((item, i) => {
            const Icon = levelIcons[i % levelIcons.length];
            return (
              <motion.div
                key={item.id}
                className="edu-card card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeInOut', delay: i * 0.08 }}
              >
                <div className="edu-card-icon">
                  <Icon size={20} />
                </div>
                <div className="edu-card-body">
                  <span className="edu-duration">{item.duration}</span>
                  <h3 className="edu-degree">{item.degree}</h3>
                  <p className="edu-institution">{item.institution}</p>
                  <ul className="edu-achievements">
                    {item.achievements.map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
