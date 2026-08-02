import { motion } from 'framer-motion';
import { FiFileText, FiEye } from 'react-icons/fi';
import { certifications } from '../../data/portfolioData.js';
import './Certifications.css';

export default function Certifications() {
  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <span className="eyebrow">Certifications</span>
          <h2 className="section-title">Certifications</h2>
        </motion.div>

        <div className="cert-grid">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              className="cert-card card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: 'easeInOut', delay: i * 0.05 }}
            >
              <span className="cert-icon">
                <FiFileText size={20} />
              </span>
              <h3 className="cert-name">{cert.name}</h3>
              <p className="cert-org">{cert.organization}</p>
              <span className="cert-year">{cert.year}</span>
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm cert-view-btn"
              >
                <FiEye size={14} /> View Certificate
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
