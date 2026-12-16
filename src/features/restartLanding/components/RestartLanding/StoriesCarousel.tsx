"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import styles from "./RestartLanding.module.css";

const stories = [
  { name: "Jorge", image: "/assets/ejecutivo-moreno-oficina.jpg", alt: "Un hombre hace una pausa en su oficina.", text: "Tengo un trabajo estable, pero siento que llevo años haciendo y aprendiendo lo mismo." },
  { name: "Mariana", image: "/assets/abogada-rubia-notaria.jpg", alt: "Una abogada consulta una tableta en una notaría.", text: "Tengo mucha experiencia, pero quiero entender mejor el mundo que está surgiendo." },
  { name: "Diego", image: "/assets/chef-rizado-cocina.jpg", alt: "Un chef anota una idea en su cuaderno en la cocina de un restaurante.", text: "Siempre he tenido ideas que me gustaría realizar, pero nunca he encontrado el momento para hacerlo." },
  { name: "Elena", image: "/assets/jubilada-con-lentes.jpg", alt: "Una mujer escribe en su diario en la sala de su casa.", text: "He dedicado muchos años a mis responsabilidades. Ahora quiero dedicar tiempo a descubrir qué más puedo hacer." },
];

export function StoriesCarousel() {
  const [active, setActive] = useState(0);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  function move(direction: number) {
    setActive((current) => (current + direction + stories.length) % stories.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }

  return (
    <div className={styles["stories-carousel"]} role="region" aria-roledescription="carrusel" aria-label="Historias para identificarte" onKeyDown={handleKeyDown}>
      <div className={styles["stories-viewport"]} onPointerDown={(event) => { pointerStart.current = { x: event.clientX, y: event.clientY }; }} onPointerUp={handlePointerUp} onPointerCancel={() => { pointerStart.current = null; }}>
        <div className={styles["stories-background"]} aria-hidden="true">
          {stories.map((story, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={story.image} className={index === active ? styles["story-bg-active"] : undefined} src={story.image} alt="" width="960" height="640" loading="lazy" draggable={false} />
          ))}
        </div>
        <div className={styles["stories-content"]}>
          <h2 id="frases">¿Te identificas con alguna de estas historias? <em>Esto es para ti.</em></h2>
          <div className={styles["story-copy"]} aria-live="polite" aria-atomic="true">
            <div key={stories[active].name} className={styles["story-copy-inner"]}>
              <p className={styles["story-quote"]}>“{stories[active].text}”</p>
              <p className={styles["story-name"]}>{stories[active].name}</p>
            </div>
          </div>
          <div className={styles["stories-previews"]} aria-label="Seleccionar historia">
            {stories.map((story, index) => (
              <button key={story.name} type="button" className={`${styles["story-preview"]} ${styles[`story-slot-${(index - active + stories.length) % stories.length}`]}`} aria-label={`Ver historia de ${story.name}`} aria-current={index === active ? "true" : undefined} onClick={() => setActive(index)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={story.image} width="960" height="640" loading="lazy" alt="" draggable={false} />
                <span>{story.name}</span>
              </button>
            ))}
          </div>
          <div className={styles["stories-controls"]}>
            <button type="button" className={styles["stories-arrow"]} onClick={() => move(-1)} aria-label="Historia anterior">←</button>
            <span className={styles["stories-count"]}>0{active + 1} <span>/</span> 0{stories.length}</span>
            <button type="button" className={styles["stories-arrow"]} onClick={() => move(1)} aria-label="Historia siguiente">→</button>
          </div>
        </div>
      </div>
    </div>
  );
}
