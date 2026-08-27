import { RevealWrapper } from '../RevealOnScroll';
import { personal } from '../../data/personal';
import styles from './About.module.css';

export function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.imageWrapper}>
            <RevealWrapper animation="slideUp" delay={0}>
              <div className={styles.avatar} aria-hidden="true">
                <span>{personal.initials}</span>
              </div>
            </RevealWrapper>
          </div>

          <div className={styles.content}>
            <RevealWrapper animation="slideUp" delay={100}>
              <p className={styles.sectionLabel}>About</p>
              <h2 id="about-title" className={styles.title}>
                {personal.name} — {personal.role}
              </h2>
            </RevealWrapper>

            <RevealWrapper animation="slideUp" delay={200}>
              <p className={styles.bio}>{personal.bio}</p>
            </RevealWrapper>

            <RevealWrapper animation="slideUp" delay={300}>
              <ul className={styles.highlights} role="list">
                {personal.highlights.map((highlight, index) => (
                  <li key={index} className={styles.highlight}>
                    <span className={styles.bullet} aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </RevealWrapper>

            <RevealWrapper animation="slideUp" delay={500}>
              <a
                href="#contact"
                className={`${styles.cta} ${styles.ctaPrimary}`}
              >
                Get in touch
              </a>
            </RevealWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}