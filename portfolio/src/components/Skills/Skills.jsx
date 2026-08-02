import { motion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaBootstrap,
  FaJava,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiRedux,
  SiExpress,
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiPostman,
} from 'react-icons/si';

import { VscVscode } from 'react-icons/vsc';
import { FiCode } from 'react-icons/fi';
import { skillCategories } from '../../data/portfolioData.js';
import './Skills.css';

const skillIcons = {
  HTML: { Icon: FaHtml5, color: '#E34F26' },
  CSS: { Icon: FaCss3Alt, color: '#1572B6' },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E' },
  React: { Icon: FaReact, color: '#61DAFB' },
  Redux: { Icon: SiRedux, color: '#764ABC' },
  Bootstrap: { Icon: FaBootstrap, color: '#7952B3' },
  Java: { Icon: FaJava, color: '#E76F00' },
  'Spring Boot': { Icon: SiSpringboot, color: '#6DB33F' },
  'Node.js': { Icon: FaNodeJs, color: '#3C873A' },
  Express: { Icon: SiExpress, color: '#8A8A8A' },
  MySQL: { Icon: SiMysql, color: '#4479A1' },
  MongoDB: { Icon: SiMongodb, color: '#47A248' },
  Git: { Icon: FaGitAlt, color: '#F05032' },
  GitHub: { Icon: FaGithub, color: '#8A8A8A' },
  'VS Code': { Icon: VscVscode, color: '#007ACC' },  
  Postman: { Icon: SiPostman, color: '#FF6C37' },
  Figma: { Icon: FaFigma, color: '#F24E1E' },
};

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <span className="eyebrow">Skills</span>
          <h2 className="section-title">
            My technical <span className="accent-word">stack</span>
          </h2>
          <p className="section-desc">
            Tools and technologies I use to design, build, and ship full stack web applications.
          </p>
        </motion.div>

        <div className="skills-categories">
          {skillCategories.map((cat, catIndex) => (
            <motion.div
              key={cat.id}
              className="skills-category"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: 'easeInOut', delay: catIndex * 0.05 }}
            >
              <h3 className="skills-category-title">
                {cat.title === 'Tools' ? 'Tools & Platforms' : cat.title}
              </h3>

              <div className="skills-grid">
                {cat.skills.map((skill, i) => {
                  const meta = skillIcons[skill.name] || { Icon: FiCode, color: 'var(--primary)' };
                  const { Icon, color } = meta;
                  return (
                    <motion.div
                      key={skill.name}
                      className="skill-card"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.45, ease: 'easeInOut', delay: i * 0.06 }}
                    >
                      <div className="skill-card-top">
                        <span className="skill-icon" style={{ '--icon-color': color }}>
                          <Icon size={22} color={color} />
                        </span>
                        <span className="skill-percent">{skill.level}%</span>
                      </div>
                      <h4 className="skill-name">{skill.name}</h4>
                      <div className="skill-bar-track">
                        <motion.div
                          className="skill-bar-fill"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 1, ease: 'easeInOut', delay: 0.15 }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
