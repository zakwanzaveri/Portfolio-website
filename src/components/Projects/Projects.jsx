import { RevealWrapper } from '../RevealOnScroll';
import { ProjectCard } from './ProjectCard';
import { projects } from '../../data/projects';
import styles from './Projects.module.css';

export function Projects() {
  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <div className={styles.container}>
        <RevealWrapper animation="slideUp" delay={0}>
          <header className={styles.header}>
            <p className={styles.sectionLabel}>Projects</p>
            <h2 id="projects-title" className={styles.title}>
              Selected Work
            </h2>
            <p className={styles.description}>
              A collection of projects showcasing frontend architecture, animation, and user experience.
            </p>
          </header>
        </RevealWrapper>

        <div className={styles.grid} role="list">
          {projects.map((project, index) => (
            <div key={project.id} className={styles.gridItem} role="listitem" style={{
              '--project-color-start': getGradientStart(project.color),
              '--project-color-end': getGradientEnd(project.color),
            }}>
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function getGradientStart(color) {
  const gradients = {
    'from-blue-500 to-cyan-500': '#3b82f6',
    'from-purple-500 to-pink-500': '#a855f7',
    'from-orange-500 to-red-500': '#f97316',
    'from-emerald-500 to-teal-500': '#10b981',
    'from-indigo-500 to-blue-500': '#6366f1',
    'from-rose-500 to-orange-500': '#f43f5e',
  };
  return gradients[color] || '#3b82f6';
}

function getGradientEnd(color) {
  const gradients = {
    'from-blue-500 to-cyan-500': '#06b6d4',
    'from-purple-500 to-pink-500': '#ec4899',
    'from-orange-500 to-red-500': '#ef4444',
    'from-emerald-500 to-teal-500': '#14b8a6',
    'from-indigo-500 to-blue-500': '#3b82f6',
    'from-rose-500 to-orange-500': '#f97316',
  };
  return gradients[color] || '#06b6d4';
}