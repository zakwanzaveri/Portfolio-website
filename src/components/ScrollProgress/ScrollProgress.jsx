import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './ScrollProgress.module.css';

export function ScrollProgress() {
  const progress = useScrollProgress();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <div className={styles.progress} role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Page scroll progress">
      <div
        className={styles.bar}
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}