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
    <div className={`${styles["scroll-hint"]} ${visible ? "" : styles["scroll-hint-hidden"]}`} aria-hidden={!visible}>
      <span>Desliza para descubrir</span>
      <span className={styles["scroll-hint-arrow"]} aria-hidden="true">↓</span>
    </div>
  );
}
