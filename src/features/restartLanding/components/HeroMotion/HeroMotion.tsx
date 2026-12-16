import styles from "./HeroMotion.module.css";

export function HeroMotion() {
  return (
    <div className={styles.motion} aria-hidden="true">
      <svg className={styles.pathway} viewBox="0 0 1200 600" preserveAspectRatio="none">
        <path className={styles.trail} d="M0 120 H900" pathLength="1" />
      </svg>
    </div>
  );
}
