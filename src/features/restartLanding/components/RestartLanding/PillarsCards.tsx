"use client";

import { useState } from "react";
import styles from "./RestartLanding.module.css";

const pillars = [
  { title: "Emprendimiento", image: "/assets/pilar-chef-emprendimiento.jpg", description: "Transforma tu experiencia e ideas en nuevas oportunidades." },
  { title: "Tecnología", image: "/assets/pilar-ejecutivo-tecnologia.jpg", description: "Desarrolla autonomía digital para crear y llevar tus ideas a la realidad." },
  { title: "Inteligencia artificial", image: "/assets/pilar-abogada-ia.jpg", description: "Utiliza la IA como aliada para aprender, crear y resolver problemas." },
];

export function PillarsCards() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <ul>
      {pillars.map((pillar, index) => (
        <li key={pillar.title}>
          <button type="button" className={styles["pillar-card"]} aria-expanded={active === index} onClick={() => setActive(active === index ? null : index)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pillar.image} width="960" height="640" loading="lazy" alt="" />
            <span className={styles["pillar-content"]}>
              <span className={styles["pillar-title"]}>{pillar.title}</span>
              <span className={styles["pillar-description"]}>{pillar.description}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
