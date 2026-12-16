"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "./RestartLanding.module.css";

export function HeroTitle() {
  const lineRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const line = lineRef.current;
    const screen = line?.closest<HTMLElement>("[data-hero-screen]");
    if (!line || !screen) return;

    function measureOrigin() {
      if (!line || !screen) return;
      // Measure the opening-sized line in its natural position, independent of scroll.
      line.style.animation = "none";
      line.style.fontSize = "var(--line-opening-size)";
      line.style.transform = "none";
      const screenBounds = screen.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(line);
      const textWidth = range.getBoundingClientRect().width;
      const openingSize = parseFloat(getComputedStyle(line).fontSize);
      const fittedSize = openingSize * Math.min(1, Math.max(0, screenBounds.width - 36) / textWidth);
      line.style.setProperty("--line-opening-fitted", `${fittedSize}px`);
      line.style.fontSize = `${fittedSize}px`;
      const bounds = range.getBoundingClientRect();
      line.style.setProperty("--opening-x", `${screenBounds.left + screenBounds.width / 2 - (bounds.left + bounds.width / 2)}px`);
      line.style.setProperty("--opening-y", `${screenBounds.top + screenBounds.height / 2 - (bounds.top + bounds.height / 2)}px`);
      line.style.removeProperty("animation");
      line.style.removeProperty("font-size");
      line.style.removeProperty("transform");
    }

    measureOrigin();
    window.addEventListener("resize", measureOrigin);
    void document.fonts.ready.then(measureOrigin);
    return () => window.removeEventListener("resize", measureOrigin);
  }, []);

  return (
    <h1 id="pregunta">
      <span ref={lineRef} className={styles["hero-line"]}>Ya has recorrido un gran camino.</span>
      <span className={styles["hero-question"]}>¿Hacia dónde quieres ir ahora?</span>
    </h1>
  );
}
