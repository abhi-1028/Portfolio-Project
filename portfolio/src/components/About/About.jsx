import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  FiFolder,
  FiCode,
  FiAward,
  FiCpu,
  FiFileText,
  FiGithub,
} from 'react-icons/fi';
import { personalInfo, aboutStats } from '../../data/portfolioData.js';
import './About.css';

const statIcons = {
  projects: FiFolder,
  leetcode: FiCode,
  hackathon: FiAward,
  tech: FiCpu,
  certs: FiFileText,
  github: FiGithub,
};

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let frame;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, value]);

  return (
    <span ref={ref} className="about-stat-value">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <span className="eyebrow">About Me</span>
          <h2 className="section-title">
            Get to know <span className="accent-word">me</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-image-wrap"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
          >
            <div className="about-image-frame">
              <img src={personalInfo.profileImage} alt={`${personalInfo.name} profile`} />
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeInOut', delay: 0.1 }}
          >
            <p className="about-text">{personalInfo.aboutParagraph}</p>

            <div className="about-stats">
              {aboutStats.map((stat) => {
                const Icon = statIcons[stat.icon] || FiFolder;
                return (
                  <div key={stat.id} className="about-stat-card card">
                    <span className="about-stat-icon">
                      <Icon size={18} />
                    </span>
                    <Counter value={stat.value} suffix={stat.suffix} />
                    <span className="about-stat-label">{stat.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
