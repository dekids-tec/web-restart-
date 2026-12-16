/* eslint-disable @next/next/no-img-element */
import styles from "./RestartLanding.module.css";
import { PortfolioSection } from "../PortfolioSection";
import { HeroBackground } from "../HeroBackground";
import { HeroTitle } from "./HeroTitle";
import { HeroScrollHint } from "./HeroScrollHint";
import { StoriesCarousel } from "./StoriesCarousel";
import { CurriculumCarousel } from "./CurriculumCarousel";
import { InvestmentOffers } from "./InvestmentOffers";
import { PillarsCards } from "./PillarsCards";

export function RestartLanding() {
  return (
    <>

  <a className={styles["skip"]} href="#contenido">Saltar al contenido</a>
  <div className={styles["video-stage"]} id="inicio">
  <header className={styles["header"]}>
    <div className={styles["shell"] + " " + styles["header-inner"]}>
      <a className={styles["brand"]} href="#inicio" aria-label="RESTART+ by Dekids, Es momento de reinventarse. Inicio">
        <span className={styles["brand-emblem"]}>
          <span className={styles["wordmark"]}>
            <span className={styles["wordmark-art"]}>
              <img src="/assets/restart-wordmark-rojo.svg" alt="" width="830" height="126" />
            </span>
            <span aria-hidden="true">+</span>
          </span>
          <span className={styles["brand-tagline"]}>Es momento de reinventarse</span>
        </span>
        <span className={styles["brand-attribution"]}>by Dekids</span>
      </a>
      <nav aria-label="Navegación principal">
        <a className={styles["nav-question"]} href="#identificate">¿Te identificas?</a>
        <a className={styles["nav-button"]} href="#programa">Conoce el programa</a>
      </nav>
    </div>
  </header>

  <main id="contenido">
    <div className={styles["hero-experience"]}>
    <div className={styles["hero-screen"]} data-hero-screen>
      <HeroBackground />
      <HeroScrollHint />
    <section className={styles["hero"]} aria-labelledby="pregunta">
      <div className={styles["shell"] + " " + styles["hero-inner"]}>
        <div className={styles["hero-copy"]}>
          <HeroTitle />
          <p className={styles["hero-eyebrow"]}>REINVENCIÓN PERSONAL · TECNOLOGÍA · IA</p>
          <div className={styles["hero-actions"]}>
            <a className={styles["button"] + " " + styles["button-red"] + " " + styles["hero-enroll"]} href="#inversion">Inscríbete ahora</a>
            <a className={styles["hero-whatsapp"]} href="https://wa.me/525635641413?text=Hola%2C%20equipo%20Dekids.%20Me%20interesa%20RESTART%2B%20y%20quisiera%20recibir%20informes%20sobre%20la%20generaci%C3%B3n%20de%20enero%20de%202027." target="_blank" rel="noopener noreferrer">Contactar por WhatsApp</a>
          </div>
        </div>
        <div className={styles["hero-brand-mark"]}>
          <span className={styles["hero-wordmark"]} aria-label="RESTART+">
            <img src="/assets/restart-wordmark-rojo.svg" alt="" width="830" height="126" />
            <span aria-hidden="true">+</span>
          </span>
        </div>
      </div>
    </section>
    </div>
    </div>

    <div className={styles["page-content"]}>
    <PortfolioSection />

    <section className={styles["reflection"]} id="identificate" aria-labelledby="frases">
      <StoriesCarousel />
    </section>

    <section className={styles["program"]} id="programa" aria-labelledby="nombre-programa">
      <div className={styles["shell"]}>
        <div className={styles["program-intro"]}>
          <div className={styles["program-copy"]}>
            <h2 id="nombre-programa" className={styles["program-brand"]} aria-label="RESTART+ by Dekids">
              <span className={styles["wordmark"]}>
                <span className={styles["wordmark-art"]}>
                  <img src="/assets/restart-wordmark-rojo.svg" alt="" width="830" height="126" loading="lazy" />
                </span>
                <span aria-hidden="true">+</span>
              </span>
              <span className={styles["program-attribution"]}>by Dekids</span>
            </h2>
            <p className={styles["program-tagline"]}>Es momento de reinventarse</p>
          </div>
          <p className={styles["program-description"]}>Una experiencia de reinvención personal, intelectual y profesional para la era de la IA.</p>
        </div>
        <dl className={styles["details"]}>
          <div><dt>Modalidad</dt><dd>Híbrida</dd></div>
          <div><dt>Inicia</dt><dd><time dateTime="2027-01-23">23 de enero de 2027</time></dd></div>
          <div><dt>Finaliza</dt><dd><time dateTime="2027-06-26">26 de junio de 2027</time></dd></div>
        </dl>
        <section className={styles["schedule"]} id="horarios" aria-labelledby="titulo-horarios">
          <div className={styles["schedule-layout"]}>
          <div>
          <h3 id="titulo-horarios">40 sesiones</h3>
          <div className={styles["schedule-grid"]}>
            <div>
              <h4>3 sesiones presenciales</h4>
              <p>De <time dateTime="10:00">10 a. m.</time> a <time dateTime="14:00">2 p. m.</time></p>
              <ul>
                <li><time dateTime="2027-01-23">Sábado 23 de enero</time></li>
                <li><time dateTime="2027-03-13">Sábado 13 de marzo</time></li>
                <li><time dateTime="2027-06-26">Sábado 26 de junio</time></li>
              </ul>
            </div>
            <div>
              <h4>37 sesiones virtuales</h4>
              <p>Todos los lunes y miércoles, de 7 a 9 p. m., excepto días festivos.</p>
            </div>
          </div>
          <a className={styles["button"] + " " + styles["button-red"] + " " + styles["schedule-link"]} href="/assets/restart-calendario-sesiones-2027-actualizado.pdf" target="_blank" rel="noopener noreferrer">Ver calendario completo (PDF)</a>
          </div>
          <img className={styles["program-photo"]} src="/assets/restart-adultos-ia.jpg" alt="Cuatro adultos sonríen mientras colaboran con una computadora y una tableta en un taller de inteligencia artificial." width="1200" height="800" loading="lazy" />
          </div>
        </section>
        <section className={styles["pillars"]} aria-labelledby="pilares">
          <h3 id="pilares">PILARES</h3>
          <PillarsCards />
        </section>

        <section className={styles["curriculum"]} id="experiencia" aria-labelledby="titulo-temario">
          <h3 id="titulo-temario" className={styles["curriculum-subtitle"]}>Temario y qué vas a construir</h3>
          <CurriculumCarousel />
        </section>
      </div>
    </section>

    <section className={styles["investment"]} id="inversion" aria-labelledby="titulo-inversion">
      <div className={styles["shell"]}>
        <div className={styles["investment-intro"]}>
          <h2 id="titulo-inversion">INVERSIÓN</h2>
        </div>

        <p className={styles["investment-includes"]}><strong>Acompañamiento psicológico</strong> incluido durante el programa. 1 sesión semanal.</p>

        <InvestmentOffers />

        <section className={styles["intro-session"]} id="conocenos" aria-labelledby="titulo-conocenos">
          <div className={styles["intro-session-info"]}>
            <p className={styles["intro-session-greeting"]}>¡Conócenos!</p>
            <h3 id="titulo-conocenos">Sesión Bases de la IA</h3>
            <p className={styles["intro-session-context"]}>Descubre qué es la inteligencia artificial y cómo puedes usarla en tu vida cotidiana y en el trabajo. Esta sesión introductoria te permitirá explorar aplicaciones concretas y conocer el enfoque de RESTART+ antes de inscribirte al programa.</p>
            <div className={styles["intro-session-details"]}>
              <p><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="1.5" /><path d="M1.5 20h21M8 20l.8-3h6.4l.8 3" /></svg><span>En línea</span></p>
              <p><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01M16 17h.01" /></svg><span><time dateTime="2026-12-21">Lunes 21 de diciembre</time> · 7 a 9 p. m.</span></p>
            </div>
          </div>
          <div className={styles["intro-session-action"]}>
            <dl className={styles["intro-session-prices"]}>
              <div><dt>Del 15 al 20 de diciembre</dt><dd>$799</dd></div>
              <div><dt>El mismo día</dt><dd>$999</dd></div>
            </dl>
            <p className={styles["intro-session-credit"]}>Este costo se abona a tu programa de RESTART+ si decides tomarlo.</p>
            <a className={styles["button"] + " " + styles["button-red"]} href="https://wa.me/525635641413?text=Hola%2C%20equipo%20Dekids.%20Me%20interesa%20la%20sesi%C3%B3n%20Bases%20de%20la%20IA%20de%20RESTART%2B.%20%C2%BFMe%20pueden%20compartir%20m%C3%A1s%20informaci%C3%B3n%20y%20decirme%20c%C3%B3mo%20inscribirme%3F" target="_blank" rel="noopener noreferrer">Inscríbete a la sesión</a>
          </div>
        </section>
      </div>
    </section>

    <section className={styles["faq"]} id="preguntas-frecuentes" aria-labelledby="titulo-faq">
      <div className={styles["shell"]}>
        <h2 id="titulo-faq" className={styles["section-title"]}>Preguntas frecuentes</h2>
        <details className={styles["disclosure"] + " " + styles["faq-item"]}>
          <summary>¿Cuándo inicia y cuánto dura el programa?</summary>
          <p>Inicia el 23 de enero de 2027 y finaliza el 26 de junio de 2027. El programa consta de 40 sesiones en modalidad híbrida: 3 presenciales y 37 virtuales. Consulta el <a href="#horarios">calendario de sesiones</a>.</p>
        </details>
        <details className={styles["disclosure"] + " " + styles["faq-item"]}>
          <summary>¿Cuál es el calendario del programa?</summary>
          <p><a href="/assets/restart-calendario-sesiones-2027-actualizado.pdf" target="_blank" rel="noopener noreferrer">Consulta el calendario completo del programa en PDF</a>.</p>
        </details>
        <details className={styles["disclosure"] + " " + styles["faq-item"]}>
          <summary>¿Necesito saber programar para crear mi producto digital?</summary>
          <p>En el módulo 4 explorarás herramientas para crear sin saber programar y aprenderás a desarrollar un producto digital con apoyo de IA.</p>
        </details>
        <details className={styles["disclosure"] + " " + styles["faq-item"]}>
          <summary>¿Qué voy a presentar al terminar?</summary>
          <p>Presentarás un proyecto de reinvención personal o profesional que integre emprendimiento, tecnología e inteligencia artificial. Lo acompañarás con un producto digital, un pitch y un plan de implementación.</p>
        </details>
        <details className={styles["disclosure"] + " " + styles["faq-item"]}>
          <summary>¿Qué incluye el programa?</summary>
          <p>Sesiones de emprendimiento, tecnología y uso de inteligencia artificial, acompañamiento psicológico y atención personalizada.</p>
        </details>
        <details className={styles["disclosure"] + " " + styles["faq-item"]}>
          <summary>¿Cuánto cuesta y qué descuentos hay?</summary>
          <p>El precio especial hasta el 22 de diciembre es de $4,999 al mes en 12 pagos. Consulta las opciones y próximos precios en <a href="#inversion">Inversión</a>.</p>
        </details>
        <details className={styles["disclosure"] + " " + styles["faq-item"]}>
          <summary>¿Puedo conocer el programa antes de inscribirme?</summary>
          <p>Sí. Puedes asistir en línea a la sesión <a href="#conocenos">Bases de la IA</a> el lunes 21 de diciembre, de 7 a 9 p. m. Si decides tomar RESTART+, el costo de la sesión se abona al programa.</p>
        </details>
      </div>
    </section>

    <section className={styles["closing"]} aria-labelledby="invitacion">
      <div className={styles["shell"] + " " + styles["closing-inner"]}>
        <h2 id="invitacion">¡Sé parte de la primera generación!</h2>
        <p>Tu experiencia no caduca.<br />Tus posibilidades tampoco.</p>
        <div className={styles["closing-actions"]}>
          <a className={styles["button"] + " " + styles["closing-enroll"]} href="#inversion">Inscríbete ahora</a>
          <a className={styles["button"] + " " + styles["button-dark"]} href="https://wa.me/525635641413?text=Hola%2C%20equipo%20Dekids.%20Me%20interesa%20RESTART%2B%20y%20quisiera%20recibir%20informes%20sobre%20la%20generaci%C3%B3n%20de%20enero%20de%202027." target="_blank" rel="noopener noreferrer">Pide informes por WhatsApp</a>
        </div>
      </div>
    </section>
    </div>
  </main>

  <footer>
    <div className={styles["shell"] + " " + styles["footer-inner"]}>
      <span>RESTART+ by Dekids</span>
      <a href="#inicio">Volver al inicio</a>
    </div>
  </footer>
  </div>

    </>
  );
}
