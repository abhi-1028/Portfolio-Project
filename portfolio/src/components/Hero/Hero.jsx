import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiDownload } from 'react-icons/fi';
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJava,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa';

import {
  SiJavascript,
  SiSpringboot,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
} from 'react-icons/si';

import { VscVscode } from 'react-icons/vsc';
import { personalInfo } from '../../data/portfolioData.js';
import './Hero.css';

function useTypingEffect(words, typingSpeed = 90, deletingSpeed = 50, pause = 1400) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    if (!deleting && subIndex === words[index].length) {
      const timeout = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(timeout);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (deleting ? -1 : 1));
      },
      deleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, words, typingSpeed, deletingSpeed, pause]);

  useEffect(() => {
    setText(words[index].substring(0, subIndex));
  }, [subIndex, index, words]);

  return text;
}

// Outer ring: 8 icons, evenly spaced. Inner ring: 6 icons, offset for visual interleave.
const OUTER_RADIUS = 190;
const INNER_RADIUS = 130;

const outerTech = [
  { Icon: FaHtml5, color: '#E34F26', label: 'HTML5' },
  { Icon: SiJavascript, color: '#F7DF1E', label: 'JavaScript' },
  { Icon: FaReact, color: '#61DAFB', label: 'React' },
  { Icon: FaJava, color: '#E76F00', label: 'Java' },
  { Icon: FaNodeJs, color: '#3C873A', label: 'Node.js' },
  { Icon: SiMongodb, color: '#47A248', label: 'MongoDB' },
  { Icon: FaGithub, color: '#E5E7FF', label: 'GitHub' },
  { Icon: VscVscode, color: '#007ACC', label: 'VS Code' },
];

const innerTech = [
  { Icon: FaCss3Alt, color: '#1572B6', label: 'CSS3' },
  { Icon: SiSpringboot, color: '#6DB33F', label: 'Spring Boot' },
  { Icon: SiExpress, color: '#B8BCD9', label: 'Express.js' },
  { Icon: SiMysql, color: '#4479A1', label: 'MySQL' },
  { Icon: FaGitAlt, color: '#F05032', label: 'Git' },
  { Icon: SiPostman, color: '#FF6C37', label: 'Postman' },
];

function ringPositions(items, radius) {
  return items.map((item, i) => {
    const angle = (360 / items.length) * i - 90;
    const rad = (angle * Math.PI) / 180;
    return {
      ...item,
      x: Math.cos(rad) * radius,
      y: Math.sin(rad) * radius,
      delay: i * 0.08,
    };
  });
}

const orbitParticles = Array.from({ length: 10 }).map((_, i) => ({
  id: i,
  top: `${(i * 37) % 100}%`,
  left: `${(i * 53) % 100}%`,
  delay: (i % 5) * 0.6,
  duration: 3 + (i % 4),
}));

function TechOrbit() {
  const stageRef = useRef(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(springY, [-1, 1], [8, -8]);
  const rotateY = useTransform(springX, [-1, 1], [-10, 10]);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mql.matches);
  }, []);

  const handlePointerMove = (e) => {
    if (reduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 2);
    mouseY.set(y * 2);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const outerPositions = ringPositions(outerTech, OUTER_RADIUS);
  const innerPositions = ringPositions(innerTech, INNER_RADIUS);

  return (
    <div
      className="orbit-wrap"
      ref={stageRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-hidden="true"
    >
      <div className="orbit-bg-glow" />
      <div className="orbit-bg-grid" />

      {orbitParticles.map((p) => (
        <motion.span
          key={p.id}
          className="orbit-star"
          style={{ top: p.top, left: p.left }}
          animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.7, 1.3, 0.7] }}
          transition={{ duration: p.duration, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
        />
      ))}

      <motion.div
        className="orbit-stage"
        style={{ rotateX: reduceMotion ? 0 : rotateX, rotateY: reduceMotion ? 0 : rotateY }}
      >
        <motion.div
          className="orbit-ring orbit-ring-outer"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="orbit-ring orbit-ring-mid"
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="orbit-ring orbit-ring-inner"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        />

        <motion.div
          className="orbit-core"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeInOut', delay: 0.2 }}
        >
          <span className="orbit-core-pulse" />
          <span className="orbit-core-badge">AJ</span>
        </motion.div>

        {outerPositions.map(({ Icon, color, label, x, y, delay }, i) => (
          <div
            key={`outer-${label}`}
            className={`orbit-slot${i % 2 === 1 ? ' orbit-slot-simplify' : ''}`}
            style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
          >
            <motion.div
              className="orbit-card"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: reduceMotion ? 0 : [0, -9, 0],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.5 + delay },
                scale: { duration: 0.5, delay: 0.5 + delay },
                y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 },
              }}
              whileHover={reduceMotion ? undefined : { scale: 1.18, rotate: 6, zIndex: 5 }}
            >
              <Icon size={18} color={color} />
            </motion.div>
          </div>
        ))}

        {innerPositions.map(({ Icon, color, label, x, y, delay }, i) => (
          <div key={`inner-${label}`} className="orbit-slot" style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}>
            <motion.div
              className="orbit-card orbit-card-sm"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: reduceMotion ? 0 : [0, 8, 0],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.7 + delay },
                scale: { duration: 0.5, delay: 0.7 + delay },
                y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.25 },
              }}
              whileHover={reduceMotion ? undefined : { scale: 1.2, rotate: -6, zIndex: 5 }}
            >
              <Icon size={15} color={color} />
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const typedRole = useTypingEffect(personalInfo.titles);

  return (
    <section id="home" className="hero">
      <div className="hero-blob" aria-hidden="true" />
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`particle particle-${i % 4}`} />
        ))}
      </div>

      <div className="container hero-inner">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
          <span className="eyebrow">Open to opportunities</span>
          <h1 className="hero-heading">
            Hi, I'm <span className="text-gradient">{personalInfo.name}</span>
          </h1>
          <div className="hero-role">
            <span className="hero-role-text">{typedRole}</span>
            <span className="cursor" aria-hidden="true" />
          </div>
          <p className="hero-desc">{personalInfo.heroIntro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href={personalInfo.resumePath} download className="btn btn-outline">
              <FiDownload size={16} /> Download Resume
            </a>
          </div>

          <div className="hero-social" aria-label="Social links">
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FiGithub size={19} />
            </a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={19} />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <FiMail size={19} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.15 }}
        >
          <TechOrbit />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero-scroll-cue"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <FiArrowDown size={18} />
      </motion.a>
    </section>
  );
}
