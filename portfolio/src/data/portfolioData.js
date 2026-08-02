// Edit this file to update any text, links, or data across

export const personalInfo = {
  name: 'Abhilash',
  logoInitials: 'AJ',
  footerQuote: 'Simplicity is the art of solving complex problems quietly.',
  footerAttribution: '— by Abhi',
  titles: [
    'Full Stack Developer',
    'Web Developer',
    'React Developer',
    'Frontend Developer',
    'Tech Enthusiast',
  ],
  heroIntro:
    "I am a passionate Software Developer with a strong interest in building modern, responsive, and user-centric web applications. I enjoy transforming ideas into clean, scalable, and high-performance digital experiences using React, Java, and modern web technologies. With a continuous learning mindset and a problem-solving approach, I strive to write maintainable code and create applications that deliver real value while providing an exceptional user experience.",
  aboutParagraph:
    "I am a dedicated and growth-driven Software Developer with a passion for designing and building modern, scalable, and user-centric web applications. I enjoy transforming complex ideas into intuitive digital solutions by combining clean architecture, efficient code, and thoughtful user experiences. With a strong foundation in React, Java, and modern web technologies, I continuously strive to expand my technical expertise, embrace new challenges, and stay aligned with evolving industry standards. I believe that exceptional software is built through curiosity, collaboration, and attention to detail, and I am committed to developing solutions that are not only functional and high-performing but also meaningful, accessible, and impactful.",
  email: 'abhilash28122006@gmail.com',
  phone: '+91 8867930183',
  location: 'Karnataka, India',
  social: {
    github: 'https://github.com/abhi-1028',
    linkedin: 'https://www.linkedin.com/in/mr-abhilash-b2b831394',
    instagram: 'https://www.instagram.com/__abhi.__.2006?igsh=ZW1rM3FlZTVqdHN5',
  },
  resumePath: '/resume/Resume.pdf',
  profileImage: '/profile/profile.jpeg',
  profileImageDark: '/profile/profile-dark.jpeg',
};

export const aboutStats = [
  { id: 1, value: 15, suffix: '+', label: 'Projects Completed', icon: 'projects' },
  { id: 2, value: 150, suffix: '+', label: 'LeetCode Problems Solved', icon: 'leetcode' },
  { id: 3, value: 4, suffix: '+', label: 'Hackathons Attended', icon: 'hackathon' },
  { id: 4, value: 10, suffix: '+', label: 'Technologies Learned', icon: 'tech' },
  { id: 5, value: 6, suffix: '+', label: 'Certifications Earned', icon: 'certs' },
  { id: 6, value: 20, suffix: '+', label: 'GitHub Repositories', icon: 'github' },
];

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'Bootstrap', level: 85 },
      { name: 'CSS', level: 90 },
      { name: 'HTML', level: 92 },
      { name: 'JavaScript', level: 88 },
      { name: 'React', level: 90 },
      { name: 'Redux', level: 82 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Express', level: 84 },
      { name: 'Java', level: 88 },
      { name: 'Node.js', level: 85 },
      { name: 'Spring Boot', level: 82 },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    skills: [
      { name: 'MongoDB', level: 83 },
      { name: 'MySQL', level: 85 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Figma', level: 78 },
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 90 },
      { name: 'Postman', level: 86 },
      { name: 'VS Code', level: 95 },
    ],
  },
];

export const experience = [
  {
    id: 1,
    company: 'Freelance',
    role: 'Full Stack / Frontend Developer',
    duration: '2023 — Present',
    points: [
      'Delivered custom web applications for independent clients on 4–6 month engagements, covering everything from requirements to deployment.',
      'Built responsive, production-ready frontends in React paired with Node.js/Express and MongoDB-backed APIs.',
      'Collaborated directly with clients to translate business needs into functional, user-friendly digital products.',
      'Maintained clear communication and iterative delivery, adapting quickly across different project domains and tech requirements.',
    ],
  },
  {
    id: 3,
    company: 'Independent Practice',
    role: 'Open Source & Self-Directed Learning',
    duration: '2023 — Present',
    points: [
      'Built and shipped personal projects to explore new tools across the MERN stack and Java ecosystem.',
      'Practiced writing clean, reusable, well-documented code as a habit ahead of formal industry experience.',
    ],
  },
  {
    id: 2,
    company: 'Bharatiya Vidya Bhavan School & Sri Sathya Sai Baba PU College',
    role: 'Event Manager (Head of Events)',
    duration: '2021 — 2025',
    points: [
      'Led end-to-end planning and execution of school and college events, coordinating logistics, teams, and schedules.',
      'Managed cross-functional student teams, delegating responsibilities and ensuring smooth on-the-day execution.',
      'Developed strong organizational, leadership, and problem-solving skills later applied to managing freelance client projects.',
      'Handled last-minute changes and stakeholder coordination under time pressure, building a foundation for structured project delivery.',
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Eventify AI',
    description:
      'An AI-powered event management platform that helps users discover, organize, and manage events efficiently with intelligent recommendations.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'OpenAI'],
    image: '/projects/1Project1.jpg',
    demoLink: '#',
    githubLink: '#',
    category: 'Full Stack',
  },
  {
    id: 2,
    title: 'Personal AI Workout Builder',
    description:
      'A personalized fitness planner that generates workout routines using AI based on user goals and available equipment.',
    tech: ['React', 'JavaScript', 'CSS', 'AI'],
    image: '/projects/1Project2.jpg',
    demoLink: '#',
    githubLink: '#',
    category: 'React',
  },
  {
    id: 3,
    title: 'Campus Connect+',
    description:
      'A smart campus communication platform for students and faculty with clubs, announcements, and event management.',
    tech: ['React', 'Firebase', 'CSS', 'JavaScript'],
    image: '/projects/1Project3.jpg',
    demoLink: '#',
    githubLink: '#',
    category: 'Frontend',
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description:
      'A responsive personal portfolio website showcasing projects, skills, and achievements with modern animations.',
    tech: ['React', 'CSS', 'JavaScript'],
    image: '/projects/1Project4.jpg',
    demoLink: '#',
    githubLink: '#',
    category: 'UI/UX',
  },
  {
    id: 5,
    title: 'Task Manager API',
    description:
      'A RESTful backend API for task management featuring JWT authentication and MongoDB database integration.',
    tech: ['Node.js', 'Express', 'MongoDB'],
    image: '/projects/1Project5.jpg',
    demoLink: '#',
    githubLink: '#',
    category: 'API',
  },
  {
    id: 6,
    title: 'E-Commerce Store',
    description:
      'A complete online shopping application with product management, cart, payment integration, and an admin dashboard.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: '/projects/1Project6.jpg',
    demoLink: '#',
    githubLink: '#',
    category: 'Full Stack',
  },
];

export const projectFilters = [
  'All',
  'React',
  'Java',
  'JavaScript',
  'Frontend',
  'Backend',
  'Full Stack',
  'API',
  'UI/UX',
];

export const services = [
  {
    id: 1,
    title: 'Web Development',
    description:
      'End-to-end development of fast, reliable websites — from a single landing page to a fully dynamic, database-backed application.',
  },
  {
    id: 2,
    title: 'Full Stack Development',
    description:
      'Building complete products with React on the frontend and Java/Node.js APIs on the backend, connected to MySQL or MongoDB.',
  },
  {
    id: 3,
    title: 'Responsive Design',
    description:
      'Interfaces engineered to look and work great on any screen — mobile, tablet, laptop, or 4K — with no compromises on layout or usability.',
  },
  {
    id: 4,
    title: 'UI Development',
    description:
      'Translating designs into pixel-accurate, accessible, and interactive interfaces with smooth micro-interactions and clean component architecture.',
  },
  {
    id: 5,
    title: 'API Development',
    description:
      'Designing and building RESTful APIs with authentication, validation, and clean data models ready to power any frontend.',
  },
  {
    id: 6,
    title: 'Performance Optimization',
    description:
      'Auditing and tuning existing web apps for faster load times, smoother interactions, and better Lighthouse scores.',
  },
];

// Reverse-chronological order — newest first.
// NOTE: SSLC/PUC years and marks are placeholders — update with your real details.
export const education = [
  {
    id: 1,
    degree: 'B.Tech in Artificial Intelligence and Machine Learning',
    institution: 'Ramaiah University of Applied Sciences',
    duration: '2025 — 2029',
    achievements: [
      '1st Year CGPA: 9.01',
      '1st place — Design Thinking & Idea Lab Minor Project: Piezoelectric Energy Harvesting Tiles',
      'Top 10 team finish — Triathlon Competition',
    ],
  },
  {
    id: 2,
    degree: 'Pre-University Course (PUC) — Science',
    institution: 'Sri Sathya Sai Baba PU College',
    duration: '2023 — 2025',
    achievements: ['Completed PCMC/PCMB stream with a strong academic record'],
  },
  {
    id: 3,
    degree: 'SSLC (Secondary School)',
    institution: 'Bharatiya Vidya Bhavan School',
    duration: '2022 — 2023',
    achievements: ['Completed secondary schooling with distinction'],
  },
];

export const certifications = [
  {
    id: 1,
    name: 'React Developer Certification',
    organization: 'Meta (Coursera)',
    year: '2024',
    file: '/certificates/certificate1.pdf',
  },
  {
    id: 2,
    name: 'Java Programming Masterclass',
    organization: 'Udemy',
    year: '2023',
    file: '/certificates/certificate2.pdf',
  },
  {
    id: 3,
    name: 'Full Stack Web Development',
    organization: 'HackerRank',
    year: '2024',
    file: '/certificates/certificate3.pdf',
  },
  {
    id: 4,
    name: 'MongoDB for Developers',
    organization: 'MongoDB University',
    year: '2024',
    file: '/certificates/certificate4.pdf',
  },
  {
    id: 5,
    name: 'Introduction to Artificial Intelligence',
    organization: 'IBM SkillsBuild',
    year: '2025',
    file: '/certificates/certificate5.pdf',
  },
  {
    id: 6,
    name: 'Git & GitHub Essentials',
    organization: 'freeCodeCamp',
    year: '2023',
    file: '/certificates/certificate6.pdf',
  },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
