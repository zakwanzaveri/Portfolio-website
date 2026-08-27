import { useState, useEffect } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
import { personal } from '../../data/personal';
import styles from './Navbar.module.css';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // const [DropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
      role="banner"
    >
      <div className={styles.container}>
        <a
          href="#"
          className={styles.logo}
          aria-label={`${personal.name} - Home`}
        >
          <span className={styles.logoInitials}>{personal.initials}</span>
          <span className={styles.logoName}>{personal.name}</span>
        </a>

        <nav className={styles.navDesktop} aria-label="Main navigation">
          <ul className={styles.navList} role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={styles.navLink}
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className={`${styles.cta} ${styles.ctaPrimary}`}
            onClick={closeMobileMenu}
          >
            Let's talk
          </a>
        </nav>

        <div className={styles.mobileActions}>
          <a
            href="#contact"
            className={`${styles.cta} ${styles.ctaSecondary}`}
            onClick={closeMobileMenu}
          >
            Let's talk
          </a>
          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {/* {mobileOpen ? <X size={24} /> : <Menu size={24} />} */}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ''}`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <ul className={styles.mobileNavList} role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={styles.mobileNavLink}
                onClick={closeMobileMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className={`${styles.cta} ${styles.ctaPrimary} ${styles.mobileCta}`}
              onClick={closeMobileMenu}
            >
              Let's talk
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}