import { GitBranch, Users, X, Heart, Code2 } from 'lucide-react';
import { personal } from '../../data/personal';
import styles from './Footer.module.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialIcons = {
    github: GitBranch,
    linkedin: Users,
    twitter: X,
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo} aria-label={`${personal.name} - Home`}>
              <span className={styles.logoInitials}>{personal.initials}</span>
              <span className={styles.logoName}>{personal.name}</span>
            </a>
            <p className={styles.tagline}>{personal.tagline}</p>
          </div>

          <nav className={styles.nav} aria-label="Footer navigation">
            <ul className={styles.navList} role="list">
              <li><a href="#about" className={styles.navLink}>About</a></li>
              <li><a href="#skills" className={styles.navLink}>Skills</a></li>
              <li><a href="#projects" className={styles.navLink}>Projects</a></li>
              <li><a href="#contact" className={styles.navLink}>Contact</a></li>
            </ul>
          </nav>

          <div className={styles.social} role="list" aria-label="Social links">
            {Object.entries(personal.social).map(([platform, url]) => {
              const Icon = socialIcons[platform];
              return (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={`${platform.charAt(0).toUpperCase() + platform.slice(1)}`}
                >
                  {Icon && <Icon size={18} />}
                </a>
              );
            })}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {currentYear} {personal.name}. Built with
            <Code2 size={14} aria-hidden="true" className={styles.codeIcon} />
            and
            <Heart size={14} aria-hidden="true" className={styles.heartIcon} />
          </p>
        </div>
      </div>
    </footer>
  );
}