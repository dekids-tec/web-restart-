/* eslint-disable @next/next/no-img-element */
import styles from "./RestartLanding.module.css";

export function RestartLanding() {
  return (
    <>

  <a className={styles["skip"]} href="#contenido">Saltar al contenido</a>
  <header className={styles["header"]} id="inicio">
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
    <section className={styles["hero"]} aria-labelledby="pregunta">
      <div className={styles["shell"] + " " + styles["hero-inner"]}>
        <div className={styles["hero-copy"]}>
          <h1 id="pregunta">Ya has recorrido un gran camino. <span>¿Hacia dónde quieres ir ahora?</span></h1>
          <a className={styles["button"] + " " + styles["button-red"]} href="#identificate">Sigue explorando</a>
        </div>
        <div className={styles["hero-art"]}>
          <img src="/assets/portada-nuevas-oportunidades.jpg" alt="Un hombre y una mujer abren dos puertas rojas hacia un espacio de trabajo." width="1024" height="1536" fetchPriority="high" />
        </div>
      </div>
    </section>

    <section className={styles["reflection"]} id="identificate" aria-labelledby="frases">
      <div className={styles["shell"]}>
        <h2 id="frases">Si te identificas con una o más de estas frases, <em>¡tenemos algo para ti!</em></h2>
        <ul className={styles["cards"]} role="list">
          <li>
            <img src="/assets/ejecutivo-moreno-oficina.jpg" width="960" height="640" loading="lazy" alt="Un hombre de 45 años, de piel morena, con barba y lentes, hace una pausa en su oficina vestido de traje." />
            <div className={styles["card-copy"]}><p>Tengo un trabajo estable, pero siento que llevo años haciendo y aprendiendo lo mismo.</p></div>
          </li>
          <li>
            <img src="/assets/abogada-rubia-notaria.jpg" width="960" height="640" loading="lazy" alt="Una abogada de 55 años, de cabello rubio y corto, consulta una tableta en una notaría." />
            <div className={styles["card-copy"]}><p>Tengo mucha experiencia, pero quiero entender mejor el mundo que está surgiendo.</p></div>
          </li>
          <li>
            <img src="/assets/chef-rizado-cocina.jpg" width="960" height="640" loading="lazy" alt="Un chef de 35 años, de tez clara y cabello castaño rizado, anota una idea en su cuaderno en la cocina de un restaurante." />
            <div className={styles["card-copy"]}><p>Siempre he tenido ideas que me gustaría realizar, pero nunca he encontrado el momento para hacerlo.</p></div>
          </li>
          <li>
            <img src="/assets/jubilada-con-lentes.jpg" width="960" height="640" loading="lazy" alt="Una mujer jubilada, de cabello canoso y lentes redondos, escribe en su diario en la sala de su casa." />
            <div className={styles["card-copy"]}><p>He dedicado muchos años a mis responsabilidades. Ahora quiero dedicar tiempo a descubrir qué más puedo hacer.</p></div>
          </li>
        </ul>
      </div>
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
            <p className={styles["program-description"]}>Una experiencia de reinvención personal, intelectual y profesional para la era de la IA.</p>
          </div>
          <img className={styles["program-photo"]} src="/assets/restart-adultos-ia.jpg" alt="Cuatro adultos sonríen mientras colaboran con una computadora y una tableta en un taller de inteligencia artificial." width="1200" height="800" loading="lazy" />
        </div>
        <dl className={styles["details"]}>
          <div><dt>Modalidad</dt><dd>Híbrida</dd></div>
          <div><dt>Inicia</dt><dd><time dateTime="2027-01-16">16 de enero de 2027</time></dd></div>
          <div><dt>Finaliza</dt><dd><time dateTime="2027-06-19">19 de junio de 2027</time></dd></div>
          <div><dt>Duración</dt><dd>40 sesiones</dd></div>
        </dl>
        <section className={styles["schedule"]} id="horarios" aria-labelledby="titulo-horarios">
          <h3 id="titulo-horarios">Calendario de sesiones</h3>
          <div className={styles["schedule-grid"]}>
            <div>
              <h4>3 sesiones presenciales</h4>
              <p>De <time dateTime="10:00">10 a. m.</time> a <time dateTime="14:00">2 p. m.</time></p>
              <ul>
                <li><time dateTime="2027-01-16">Sábado 16 de enero</time></li>
                <li><time dateTime="2027-03-13">Sábado 13 de marzo</time></li>
                <li><time dateTime="2027-06-19">Sábado 19 de junio</time></li>
              </ul>
            </div>
            <div>
              <h4>37 sesiones virtuales</h4>
              <p>Todos los lunes y miércoles, de 7 a 9 p. m., excepto días festivos.</p>
            </div>
          </div>
          <a className={styles["button"] + " " + styles["button-red"] + " " + styles["schedule-link"]} href="/assets/restart-calendario-sesiones-2027.pdf?v=d2c10a968628" target="_blank" rel="noopener noreferrer">Ver calendario completo (PDF)</a>
        </section>
        <section className={styles["pillars"]} aria-labelledby="pilares">
          <h3 id="pilares">PILARES</h3>
          <ul>
            <li><img src="/assets/pilar-chef-emprendimiento.jpg" width="960" height="640" loading="lazy" alt="El chef etiqueta frascos de su propia salsa para venderlos." /><span>Emprendimiento</span></li>
            <li><img src="/assets/pilar-ejecutivo-tecnologia.jpg" width="960" height="640" loading="lazy" alt="El ejecutivo presenta gráficas en una pantalla táctil." /><span>Tecnología</span></li>
            <li><img src="/assets/pilar-abogada-ia.jpg" width="960" height="640" loading="lazy" alt="La abogada compara un documento con el resumen de un asistente de inteligencia artificial." /><span>Inteligencia artificial</span></li>
          </ul>
        </section>

        <section className={styles["curriculum"]} id="experiencia" aria-labelledby="titulo-temario">
          <h3 id="titulo-temario" className={styles["section-title"]}>PROGRAMA</h3>
          <p className={styles["curriculum-subtitle"]}>Temario y qué vas a construir</p>
          <details className={styles["disclosure"] + " " + styles["module"]}>
            <summary>
              <span className={styles["module-index"]}>Módulo 1</span>
              <span className={styles["module-title"]}>¿Qué sigue para mí?</span>
              <span className={styles["module-project"]}><span>¿Qué voy a construir?</span> <strong>Mi mapa de reinvención personal.</strong></span>
            </summary>
            <div className={styles["module-content"]}>
              <div>
                <p><strong>Objetivo</strong> Reconocer el potencial de mi experiencia e identificar nuevas posibilidades de desarrollo personal y profesional.</p>
              </div>
              <div>
                <h4>Temas del módulo</h4>
                <ul>
                  <li>Barreras mentales y la creatividad en la edad adulta.</li>
                  <li>El mundo que conocíamos vs. el mundo que está surgiendo.</li>
                  <li>Habilidades necesarias para la era de la IA.</li>
                  <li>Inventario de conocimientos, experiencias y talentos.</li>
                  <li>Identificación de intereses y proyectos pendientes.</li>
                  <li>Mentalidad de aprendizaje continuo.</li>
                  <li>Introducción a las herramientas de inteligencia artificial.</li>
                  <li>Cierre: Mi mapa de reinvención personal.</li>
                </ul>
              </div>
            </div>
          </details>
          <details className={styles["disclosure"] + " " + styles["module"]}>
            <summary>
              <span className={styles["module-index"]}>Módulo 2</span>
              <span className={styles["module-title"]}>La inteligencia artificial es mi aliada</span>
              <span className={styles["module-project"]}><span>¿Qué voy a construir?</span> <strong>Mi propio asistente de inteligencia artificial.</strong></span>
            </summary>
            <div className={styles["module-content"]}>
              <div>
                <p><strong>Objetivo</strong> Comprender la inteligencia artificial y aprender a utilizarla como una aliada para pensar, aprender, crear y resolver problemas.</p>
              </div>
              <div>
                <h4>Temas del módulo</h4>
                <ul>
                  <li>¿Qué es la inteligencia artificial y cómo funciona?</li>
                  <li>Principales herramientas de IA generativa.</li>
                  <li>Cómo comunicarnos con la IA: diseño de prompts.</li>
                  <li>Investigación y aprendizaje personalizado.</li>
                  <li>Generación de imágenes, audio, video y presentaciones.</li>
                  <li>Análisis de información y documentos.</li>
                  <li>Pensamiento crítico, privacidad y verificación de información.</li>
                  <li>Creación de asistentes personalizados con IA.</li>
                  <li>Cierre: Mi propio asistente de inteligencia artificial.</li>
                </ul>
              </div>
            </div>
          </details>
          <details className={styles["disclosure"] + " " + styles["module"]}>
            <summary>
              <span className={styles["module-index"]}>Módulo 3</span>
              <span className={styles["module-title"]}>De mi experiencia a una oportunidad</span>
              <span className={styles["module-project"]}><span>¿Qué voy a construir?</span> <strong>Mi proyecto.</strong></span>
            </summary>
            <div className={styles["module-content"]}>
              <div>
                <p><strong>Objetivo</strong> Descubrir cómo transformar los conocimientos, intereses y experiencias acumulados durante años en nuevas oportunidades.</p>
              </div>
              <div>
                <h4>Temas del módulo</h4>
                <ul>
                  <li>Emprender es más que poner un negocio.</li>
                  <li>Tendencias globales y nuevas oportunidades.</li>
                  <li>Identificación de problemas y necesidades reales.</li>
                  <li>Design Thinking.</li>
                  <li>Técnicas de creatividad e ideación.</li>
                  <li>Investigación de mercado con IA y definición del público objetivo.</li>
                  <li>Diseño de una propuesta de valor.</li>
                  <li>Modelos de negocio y monetización.</li>
                  <li>Cierre: Mi proyecto.</li>
                </ul>
              </div>
            </div>
          </details>
          <details className={styles["disclosure"] + " " + styles["module"]}>
            <summary>
              <span className={styles["module-index"]}>Módulo 4</span>
              <span className={styles["module-title"]}>De una idea a una realidad digital</span>
              <span className={styles["module-project"]}><span>¿Qué voy a construir?</span> <strong>Mi primer producto digital.</strong></span>
            </summary>
            <div className={styles["module-content"]}>
              <div>
                <p><strong>Objetivo</strong> Desarrollar la autonomía tecnológica necesaria para convertir una idea en un producto o proyecto digital.</p>
              </div>
              <div>
                <h4>Temas del módulo</h4>
                <ul>
                  <li>Herramientas digitales para crear sin saber programar.</li>
                  <li>Introducción al desarrollo web con IA.</li>
                  <li>Creación de una identidad visual y diseño de experiencias digitales.</li>
                  <li>Creación de páginas web y landing pages.</li>
                  <li>Publicación de un proyecto en internet.</li>
                  <li>Seguridad y privacidad digital.</li>
                  <li>Cierre: Mi primer producto digital.</li>
                </ul>
              </div>
            </div>
          </details>
          <details className={styles["disclosure"] + " " + styles["module"]}>
            <summary>
              <span className={styles["module-index"]}>Módulo 5</span>
              <span className={styles["module-title"]}>Tecnología para potenciar mis capacidades</span>
              <span className={styles["module-project"]}><span>¿Qué voy a construir?</span> <strong>Mi propio ecosistema digital.</strong></span>
            </summary>
            <div className={styles["module-content"]}>
              <div>
                <p><strong>Objetivo</strong> Integrar la tecnología y la IA en mi vida cotidiana para ser más autónomo, productivo y creativo.</p>
              </div>
              <div>
                <h4>Temas del módulo</h4>
                <ul>
                  <li>Radiografía de mis actividades cotidianas.</li>
                  <li>Herramientas de productividad.</li>
                  <li>Introducción a la automatización y flujos de trabajo con inteligencia artificial.</li>
                  <li>Creación de contenido digital.</li>
                  <li>Cierre: Mi propio ecosistema digital.</li>
                </ul>
              </div>
            </div>
          </details>
          <details className={styles["disclosure"] + " " + styles["module"]}>
            <summary>
              <span className={styles["module-index"]}>Módulo 6</span>
              <span className={styles["module-title"]}>Mi siguiente capítulo</span>
              <span className={styles["module-project"]}><span>¿Qué voy a construir?</span> <strong>Mi proyecto de reinvención.</strong></span>
            </summary>
            <div className={styles["module-content"]}>
              <div>
                <p><strong>Objetivo</strong> Integrar todo lo aprendido, presentar un proyecto propio y definir los siguientes pasos para que continúe desarrollándose.</p>
              </div>
              <div>
                <h4>Temas del módulo</h4>
                <ul>
                  <li>Storytelling.</li>
                  <li>Comunicación efectiva. Cómo presentar una idea.</li>
                  <li>Diseño de un pitch.</li>
                  <li>Plan de acción para los próximos 90 días.</li>
                  <li>Cierre: Mi proyecto de reinvención.</li>
                </ul>
              </div>
            </div>
          </details>
        </section>
      </div>
    </section>

    <section className={styles["investment"]} id="inversion" aria-labelledby="titulo-inversion">
      <div className={styles["shell"]}>
        <div className={styles["investment-intro"]}>
          <h2 id="titulo-inversion">INVERSIÓN</h2>
          <div className={styles["investment-prices"]}>
            <p className={styles["investment-monthly"]}><strong>$10,000</strong> al mes</p>
            <p className={styles["investment-total"]}>Inversión total: <strong>$60,000</strong></p>
          </div>
        </div>

        <p className={styles["investment-includes"]}><strong>Acompañamiento psicológico</strong> incluido a lo largo del programa. (1 sesión de 30 minutos por semana).</p>

        <div className={styles["investment-offers"]}>
          <article className={styles["investment-offer"]}>
            <h3>Inscripción antes del <time dateTime="2026-12-22">22 de diciembre</time></h3>
            <ul className={styles["investment-discounts"]} role="list">
              <li>
                <div className={styles["offer-plan"]}><strong>Plan con descuento</strong><span>30% de descuento</span></div>
                <div className={styles["offer-amount"]}>
                  <p className={styles["offer-monthly"]}><strong>$7,000</strong> al mes</p>
                  <p className={styles["offer-total"]}>Inversión total: <strong>$42,000</strong></p>
                </div>
              </li>
              <li>
                <div className={styles["offer-plan"]}><strong>Pago de contado + 12 meses sin intereses</strong><span>15% de descuento</span></div>
                <div className={styles["offer-amount"]}>
                  <p className={styles["offer-monthly"]}><strong>$4,250</strong> al mes</p>
                  <p className={styles["offer-total"]}>Inversión total: <strong>$51,000</strong></p>
                </div>
              </li>
              <li>
                <div className={styles["offer-plan"]}><strong>Pago mensual</strong><span>10% de descuento</span></div>
                <div className={styles["offer-amount"]}>
                  <p className={styles["offer-monthly"]}><strong>$9,000</strong> al mes</p>
                  <p className={styles["offer-total"]}>Inversión total: <strong>$54,000</strong></p>
                </div>
              </li>
            </ul>
          </article>
          <article className={styles["investment-offer"]}>
            <h3>Inscripción antes del <time dateTime="2027-01-11">11 de enero</time></h3>
            <ul className={styles["investment-discounts"]} role="list">
              <li>
                <div className={styles["offer-plan"]}><strong>Plan con descuento</strong><span>15% de descuento</span></div>
                <div className={styles["offer-amount"]}>
                  <p className={styles["offer-monthly"]}><strong>$8,500</strong> al mes</p>
                  <p className={styles["offer-total"]}>Inversión total: <strong>$51,000</strong></p>
                </div>
              </li>
              <li>
                <div className={styles["offer-plan"]}><strong>Pago de contado + 12 meses sin intereses</strong><span>10% de descuento</span></div>
                <div className={styles["offer-amount"]}>
                  <p className={styles["offer-monthly"]}><strong>$4,500</strong> al mes</p>
                  <p className={styles["offer-total"]}>Inversión total: <strong>$54,000</strong></p>
                </div>
              </li>
              <li>
                <div className={styles["offer-plan"]}><strong>Pago mensual</strong><span>5% de descuento</span></div>
                <div className={styles["offer-amount"]}>
                  <p className={styles["offer-monthly"]}><strong>$9,500</strong> al mes</p>
                  <p className={styles["offer-total"]}>Inversión total: <strong>$57,000</strong></p>
                </div>
              </li>
            </ul>
          </article>
        </div>

        <section className={styles["intro-session"]} id="conocenos" aria-labelledby="titulo-conocenos">
          <div className={styles["intro-session-info"]}>
            <h3 id="titulo-conocenos">¡Conócenos!</h3>
            <p className={styles["intro-session-name"]}>Sesión Bases de la IA</p>
            <p className={styles["intro-session-context"]}>Descubre qué es la inteligencia artificial y cómo puedes usarla en tu vida cotidiana y en el trabajo. Esta sesión introductoria te permitirá explorar aplicaciones concretas y conocer el enfoque de RESTART+ antes de inscribirte al programa.</p>
            <p className={styles["intro-session-mode"]}>En línea</p>
            <p><time dateTime="2026-12-21">Lunes 21 de diciembre</time> · 7 a 9 p. m.</p>
            <a className={styles["button"] + " " + styles["button-red"]} href="https://wa.me/525635641413?text=Hola%2C%20equipo%20Dekids.%20Me%20interesa%20la%20sesi%C3%B3n%20Bases%20de%20la%20IA%20de%20RESTART%2B.%20%C2%BFMe%20pueden%20compartir%20m%C3%A1s%20informaci%C3%B3n%20y%20decirme%20c%C3%B3mo%20inscribirme%3F" target="_blank" rel="noopener noreferrer">Inscríbete a la sesión</a>
          </div>
          <dl className={styles["intro-session-prices"]}>
            <div><dt>Inversión antes del 14 de diciembre</dt><dd>$599</dd></div>
            <div><dt>Del 15 al 20 de diciembre</dt><dd>$799</dd></div>
            <div><dt>El mismo día</dt><dd>$999</dd></div>
          </dl>
          <p className={styles["intro-session-credit"]}>Este costo se abona a tu programa de RESTART+ si decides tomarlo.</p>
        </section>
      </div>
    </section>

    <section className={styles["faq"]} id="preguntas-frecuentes" aria-labelledby="titulo-faq">
      <div className={styles["shell"]}>
        <h2 id="titulo-faq" className={styles["section-title"]}>Preguntas frecuentes</h2>
        <details className={styles["disclosure"] + " " + styles["faq-item"]}>
          <summary>¿Cuándo inicia y cuánto dura el programa?</summary>
          <p>Inicia el 16 de enero de 2027 y finaliza el 19 de junio de 2027. El programa consta de 40 sesiones en modalidad híbrida: 3 presenciales y 37 virtuales. Consulta el <a href="#horarios">calendario de sesiones</a>.</p>
        </details>
        <details className={styles["disclosure"] + " " + styles["faq-item"]}>
          <summary>¿Cuál es el calendario del programa?</summary>
          <p><a href="/assets/restart-calendario-sesiones-2027.pdf?v=d2c10a968628" target="_blank" rel="noopener noreferrer">Consulta el calendario completo del programa en PDF</a>.</p>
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
          <p>El precio regular es de $10,000 mensuales. Consulta los descuentos por fecha de inscripción y forma de pago en <a href="#inversion">Inversión</a>.</p>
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
        <a className={styles["button"] + " " + styles["button-dark"]} href="https://wa.me/525635641413?text=Hola%2C%20equipo%20Dekids.%20Me%20interesa%20RESTART%2B%20y%20quisiera%20recibir%20informes%20sobre%20la%20generaci%C3%B3n%20de%20enero%20de%202027." target="_blank" rel="noopener noreferrer">Pide informes por WhatsApp</a>
      </div>
    </section>
  </main>

  <footer>
    <div className={styles["shell"] + " " + styles["footer-inner"]}>
      <span>RESTART+ by Dekids</span>
      <a href="#inicio">Volver al inicio</a>
    </div>
  </footer>

    </>
  );
}
