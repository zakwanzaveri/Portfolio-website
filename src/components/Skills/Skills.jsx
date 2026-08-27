import { RevealWrapper } from '../RevealOnScroll';
import { skills } from '../../data/skills';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <div className={styles.container}>
        <RevealWrapper animation="slideUp" delay={0}>
          <header className={styles.header}>
            <p className={styles.sectionLabel}>Skills</p>
            <h2 id="skills-title" className={styles.title}>
              Technologies & Tools
            </h2>
            <p className={styles.description}>
              A curated set of tools I use to build performant, accessible, and delightful products.
            </p>
          </header>
        </RevealWrapper>

        <div className={styles.categories}>
          {skills.map((category, catIndex) => (
            <RevealWrapper key={category.category} animation="slideUp" delay={100 + catIndex * 100}>
              <article className={styles.category}>
                <header className={styles.categoryHeader}>
                  <span className={styles.categoryIcon} aria-hidden="true">
                    <category.icon size={20} />
                  </span>
                  <h3 className={styles.categoryTitle}>{category.category}</h3>
                </header>
                <ul className={styles.skillsList} role="list">
                  {category.items.map((skill, skillIndex) => (
                    <li key={skill.name} style={{ transitionDelay: `${skillIndex * 30}ms` }}>
                      <button
                        className={styles.skillBadge}
                        type="button"
                        aria-label={`${skill.name} - ${category.category}`}
                      >
                        <span className={styles.skillIcon} aria-hidden="true">
                          <skill.icon size={14} />
                        </span>
                        <span className={styles.skillName}>{skill.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}