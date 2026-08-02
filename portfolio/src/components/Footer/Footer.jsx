import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData.js';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="footer-logo" aria-label={`${personalInfo.name} — home`}>
          <span className="footer-logo-badge">{personalInfo.logoInitials}</span>
        </a>

        <div className="footer-social">
          <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub size={17} />
          </a>
          <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin size={17} />
          </a>
          <a href={personalInfo.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FiInstagram size={17} />
          </a>
        </div>

        <blockquote className="footer-quote">&ldquo;{personalInfo.footerQuote}&rdquo;</blockquote>
        <p className="footer-attribution">{personalInfo.footerAttribution}</p>

        <div className="footer-divider" role="separator" />

        <p className="footer-copyright">&copy; {year} {personalInfo.name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
