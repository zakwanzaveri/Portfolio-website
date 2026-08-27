import { ExternalLink, GitBranch, ArrowUpRight } from 'lucide-react';
import { RevealWrapper } from '../RevealOnScroll';
import styles from './Projects.module.css';

export function ProjectCard({ project, index }) {
  return (
    <RevealWrapper animation="slideUp" delay={index * 100}>
      <article className={styles.card}>
        <div className={styles.thumbnail} style={{ background: `linear-gradient(135deg, var(--project-color-start), var(--project-color-end))` }} aria-hidden="true">
          <div className={styles.thumbnailOverlay}>
            <div className={styles.thumbnailLinks}>
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.thumbnailLink}
                  aria-label={`View live demo of ${project.title}`}
                >
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
              )}
              {project.links.code && (
                <a
                  href={project.links.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.thumbnailLink}
                  aria-label={`View source code of ${project.title}`}
                >
                  <GitBranch size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.meta}>
            <span className={styles.projectNumber}>{String(index + 1).padStart(2, '0')}</span>
          </div>

          <h3 className={styles.title}>{project.title}</h3>

          <p className={styles.description}>{project.description}</p>

          <p className={styles.outcome}>{project.outcome}</p>

          <ul className={styles.tags} role="list" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li key={tag}>
                <span className={styles.tag}>{tag}</span>
              </li>
            ))}
          </ul>

          <div className={styles.links}>
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Live Demo
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {project.links.code && (
              <a
                href={project.links.code}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Source Code
                <GitBranch size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    </RevealWrapper>
  );
}