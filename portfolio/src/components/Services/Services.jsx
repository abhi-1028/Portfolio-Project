import { motion } from 'framer-motion';
import {
  FiCode,
  FiLayers,
  FiSmartphone,
  FiFeather,
  FiShare2,
  FiZap,
} from 'react-icons/fi';
import { services } from '../../data/portfolioData.js';
import './Services.css';

const serviceIcons = [FiCode, FiLayers, FiSmartphone, FiFeather, FiShare2, FiZap];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <span className="eyebrow">Services</span>
          <h2 className="section-title">
            What I can <span className="accent-word">do</span>
          </h2>
        </motion.div>

        <div className="services-grid">
          {services.map((service, i) => {
            const Icon = serviceIcons[i % serviceIcons.length];
            return (
              <motion.div
                key={service.id}
                className="service-card card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: 'easeInOut', delay: i * 0.06 }}
              >
                <span className="service-icon">
                  <Icon size={20} />
                </span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
