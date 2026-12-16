import styles from "./PortfolioSection.module.css";

export function PortfolioSection() {
  return (
    <section className={styles.portfolio} aria-labelledby="titulo-portafolio">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 id="titulo-portafolio">Cada paso se convierte en <span>algo que puedes usar.</span></h2>
        </div>
        <div className={styles.card}>
          <p className={styles.cardLabel}>TU PORTAFOLIO RESTART+</p>
          <ol className={styles.list}>
            <li><span>01</span> Tu mapa de reinvención personal</li>
            <li><span>02</span> Tu propio asistente de inteligencia artificial</li>
            <li><span>03</span> Tu proyecto y primer producto digital</li>
            <li><span>04</span> Tu ecosistema digital y plan de acción</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
