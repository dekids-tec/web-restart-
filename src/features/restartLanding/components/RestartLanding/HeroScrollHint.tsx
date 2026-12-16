"use client";

import { useEffect, useState } from "react";
import styles from "./RestartLanding.module.css";

export function HeroScrollHint() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const update = () => setVisible(window.scrollY < 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button type="button" className={`${styles["scroll-hint"]} ${visible ? "" : styles["scroll-hint-hidden"]}`} aria-hidden={!visible} tabIndex={visible ? 0 : -1} onClick={() => {
      window.dispatchEvent(new Event("restart-hero-play"));
      window.scrollBy({ top: window.innerHeight * 0.55, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }}>
      <span>Desliza para descubrir</span>
      <svg className={styles["scroll-hint-arrow"]} aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 8 6 6 6-6" /><path d="m6 14 6 6 6-6" /></svg>
    </button>
  );
}
