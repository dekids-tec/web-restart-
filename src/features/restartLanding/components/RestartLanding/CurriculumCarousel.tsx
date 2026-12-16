"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import modules from "./curriculum-data.json";
import styles from "./RestartLanding.module.css";

export function CurriculumCarousel() {
  const [active, setActive] = useState(0);
  const deckRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const wheelLock = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => { activeRef.current = active; }, [active]);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < Math.abs(event.deltaX) || event.deltaY === 0) return;
      const direction = event.deltaY > 0 ? 1 : -1;
      const next = activeRef.current + direction;
      if (next < 0 || next >= modules.length) return;
      event.preventDefault();
      const now = performance.now();
      if (now - wheelLock.current < 850) return;
      wheelLock.current = now;
      activeRef.current = next;
      setActive(next);
    };
    deck.addEventListener("wheel", onWheel, { passive: false });
    return () => deck.removeEventListener("wheel", onWheel);
  }, []);

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy)) return;
    setActive((current) => Math.max(0, Math.min(modules.length - 1, current + (dx < 0 ? 1 : -1))));
  }

  return (
    <div className={styles["curriculum-carousel"]} role="region" aria-label="Módulos del programa">
      <div className={styles["curriculum-navigation"]} aria-label="Seleccionar módulo">
        {modules.map((module, index) => (
          <button key={module.title} type="button" aria-label={`Módulo ${index + 1}: ${module.title}`} aria-current={index === active ? "step" : undefined} onClick={() => setActive(index)}>
            <span className={styles["curriculum-dot"]} />
          </button>
        ))}
      </div>
      <div className={styles["curriculum-copy"]} aria-live="polite" aria-atomic="true">
        <p className={styles["curriculum-number"]}>Módulo {active + 1}</p>
        <div className={styles["curriculum-stable-text"]}>
          {modules.map((module, index) => <h4 key={module.title} aria-hidden={index !== active} className={index === active ? styles["curriculum-text-active"] : undefined}>{module.title}</h4>)}
        </div>
        <div className={styles["curriculum-objective"]}><strong>Objetivo</strong><div className={styles["curriculum-stable-text"]}>{modules.map((module, index) => <p key={module.title} aria-hidden={index !== active} className={index === active ? styles["curriculum-text-active"] : undefined}>{module.objective}</p>)}</div></div>
        <div className={styles["curriculum-result"]}><strong>¿Qué voy a construir?</strong><div className={styles["curriculum-stable-text"]}>{modules.map((module, index) => <p key={module.title} aria-hidden={index !== active} className={index === active ? styles["curriculum-text-active"] : undefined}>{module.project}</p>)}</div></div>
        <div className={styles["curriculum-arrows"]}>
          <button type="button" onClick={() => setActive(active - 1)} disabled={active === 0} aria-label="Módulo anterior">←</button>
          <button type="button" onClick={() => setActive(active + 1)} disabled={active === modules.length - 1} aria-label="Módulo siguiente">→</button>
        </div>
      </div>
      <div ref={deckRef} className={styles["curriculum-deck"]} onTouchStart={(event) => { const touch = event.touches[0]; touchStart.current = { x: touch.clientX, y: touch.clientY }; }} onTouchEnd={handleTouchEnd} onTouchCancel={() => { touchStart.current = null; }}>
        <div className={styles["curriculum-card-stack"]}>
        {modules.map((module, index) => <div key={module.title} className={`${styles["curriculum-card"]} ${styles[index === active ? "curriculum-card-active" : index === active + 1 ? "curriculum-card-next" : index === active + 2 ? "curriculum-card-after" : index < active ? "curriculum-card-past" : "curriculum-card-later"]}`} aria-hidden={index !== active} inert={index !== active}>
          <p className={styles["curriculum-card-number"]}><span>Módulo </span>{index + 1}</p>
          <h4>Temas del módulo</h4>
          <div className={styles["curriculum-topics"]} tabIndex={index === active ? 0 : -1} role="region" aria-label={`Temas del módulo ${index + 1}`}>
            <ul>{module.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
          </div>
        </div>)}
        </div>
      </div>
      <div className={`${styles["curriculum-arrows"]} ${styles["curriculum-arrows-bottom"]}`}>
        <button type="button" onClick={() => setActive(active - 1)} disabled={active === 0} aria-label="Módulo anterior">←</button>
        <button type="button" onClick={() => setActive(active + 1)} disabled={active === modules.length - 1} aria-label="Módulo siguiente">→</button>
      </div>
    </div>
  );
}
