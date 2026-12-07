import styles from './CirclesComposition.module.css';

export default function CirclesComposition() {
  return (
    <div className={styles.frame} aria-hidden="true">
      <span className={`${styles.circle} ${styles.olive}`} />
      <span className={`${styles.circle} ${styles.orange}`} />
      <span className={`${styles.circle} ${styles.dark}`} />
    </div>
  );
}
