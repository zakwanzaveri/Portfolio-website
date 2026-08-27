import { RevealWrapper } from '../RevealOnScroll';
import { Mail, GitBranch, Users, X, Send, ArrowRight } from 'lucide-react';
import { personal } from '../../data/personal';
import styles from './Contact.module.css';

export function Contact() {
  const socialIcons = {
    github: GitBranch,
    linkedin: Users,
    twitter: X,
  };

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.container}>
        <RevealWrapper animation="slideUp" delay={0}>
          <header className={styles.header}>
            <p className={styles.sectionLabel}>Contact</p>
            <h2 id="contact-title" className={styles.title}>
              Let's work together
            </h2>
            <p className={styles.description}>
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your team.
            </p>
          </header>
        </RevealWrapper>

        <div className={styles.grid}>
          <RevealWrapper animation="slideUp" delay={100}>
            <div className={styles.primary}>
              <a
                href={`mailto:${personal.email}`}
                className={styles.emailLink}
              >
                <Mail size={24} aria-hidden="true" />
                <span>
                  <span className={styles.emailLabel}>Email me</span>
                  <span className={styles.emailAddress}>{personal.email}</span>
                </span>
                <ArrowRight size={20} aria-hidden="true" />
              </a>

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
                      aria-label={`${platform.charAt(0).toUpperCase() + platform.slice(1)} profile`}
                    >
                      {Icon && <Icon size={20} />}
                    </a>
                  );
                })}
              </div>
            </div>
          </RevealWrapper>

          <RevealWrapper animation="slideUp" delay={200}>
            <form className={styles.form} action="https://formspree.io/f/your-form-id" method="POST">
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={styles.input}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={styles.input}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className={styles.textarea}
                  placeholder="What's on your mind?"
                  rows={5}
                  required
                />
              </div>

              <button type="submit" className={`${styles.submit} ${styles.ctaPrimary}`}>
                <Send size={18} aria-hidden="true" />
                Send message
              </button>

              <p className={styles.formNote}>
                This is a demo form. Replace the form action with your Formspree/Netlify endpoint.
              </p>
            </form>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}