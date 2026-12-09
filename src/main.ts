import './style.css'

const wa = 'https://wa.me/5491138573181'
const consulta = (tema: string) =>
  `${wa}?text=${encodeURIComponent('Hola Cecilia, quisiera realizar una consulta sobre ' + tema + '.')}`

const areas = [
  {
    n: '01',
    label: 'SEGURIDAD SOCIAL',
    title: 'Derecho previsional',
    image: '/images/seguridad-social.jpg',
    alt: 'Personas mayores compartiendo una conversación',
    intro: 'Cada etapa de la vida merece que tus derechos previsionales sean reconocidos y correctamente analizados.',
    impact: '¿Trabajaste toda tu vida y no sabés si podés jubilarte?',
    detail: 'Asesoramiento en planificación y trámites jubilatorios, análisis de aportes y evaluación de alternativas previsionales de acuerdo con la normativa aplicable a cada situación.',
    services: ['Jubilaciones y trámites ante ANSES', 'Análisis de historia laboral y aportes', 'Reconocimiento de servicios', 'Autónomos y monotributistas', 'Regularización de aportes según régimen vigente', 'Jubilación por edad avanzada']
  },
  {
    n: '02',
    label: 'HABERES PREVISIONALES',
    title: 'Reajuste de jubilaciones',
    image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=1100&q=85',
    alt: 'Documentación y análisis sobre un escritorio',
    intro: 'Un haber jubilatorio debe ser liquidado conforme a las normas que correspondan a cada beneficio.',
    impact: '¿Sentís que tu jubilación no refleja lo que te corresponde?',
    detail: 'Estudio de la liquidación del haber inicial, movilidad y componentes del beneficio. Evaluación de posibles errores y de las vías administrativas o judiciales que pudieran corresponder.',
    services: ['Análisis del haber inicial', 'Revisión de liquidaciones', 'Movilidad jubilatoria', 'Diferencias y retroactivos', 'Reclamos administrativos', 'Evaluación de acciones judiciales']
  },
  {
    n: '03',
    label: 'DERECHO PREVISIONAL',
    title: 'Pensiones',
    image: '/images/abuelos.jpg',
    alt: 'Familia reunida en un momento cotidiano',
    intro: 'Orientación legal para quienes necesitan tramitar o revisar una prestación por fallecimiento.',
    impact: '¿Falleció un familiar y no sabés si te corresponde una pensión?',
    detail: 'Análisis de los vínculos y requisitos legales, preparación de documentación y asesoramiento ante solicitudes, observaciones o denegatorias.',
    services: ['Pensión por fallecimiento de trabajador', 'Pensión derivada de jubilado', 'Análisis de derechohabientes', 'Documentación y acreditación de vínculos', 'Seguimiento de trámites', 'Revisión de denegatorias']
  },
  {
    n: '04',
    label: 'PROTECCIÓN SOCIAL',
    title: 'Pensiones por discapacidad',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1100&q=85',
    alt: 'Profesional brindando orientación personalizada',
    intro: 'Acompañamiento y orientación para evaluar el acceso a prestaciones de protección social.',
    impact: '¿Una discapacidad afecta tu posibilidad de trabajar?',
    detail: 'Análisis individual de la situación, orientación sobre documentación médica y administrativa, y seguimiento de solicitudes y posibles vías de revisión conforme al régimen vigente.',
    services: ['Evaluación inicial del caso', 'Orientación sobre requisitos vigentes', 'Documentación médica y respaldatoria', 'Tramitación y seguimiento', 'Reconsideraciones', 'Revisión de decisiones administrativas']
  },
  {
    n: '05',
    label: 'DERECHO PATRIMONIAL',
    title: 'Sucesiones',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1100&q=85',
    alt: 'Documentos y papeles sobre una mesa de trabajo',
    intro: 'Un proceso sucesorio ordenado permite encaminar legalmente la transmisión del patrimonio.',
    impact: '¿Falleció un familiar y necesitás poner sus bienes en orden?',
    detail: 'Asesoramiento durante las distintas etapas del proceso sucesorio, desde el inicio del expediente hasta la inscripción y adjudicación de los bienes.',
    services: ['Sucesiones intestadas y testamentarias', 'Inicio del proceso sucesorio', 'Declaratoria de herederos', 'Denuncia de bienes', 'Inmuebles y automotores', 'Inscripción, adjudicación y división']
  },
  {
    n: '06',
    label: 'DERECHO DE FAMILIA',
    title: 'Familia',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1100&q=85',
    alt: 'Familia compartiendo un momento en conjunto',
    intro: 'Los conflictos familiares requieren escucha, claridad y un abordaje jurídico responsable.',
    impact: '¿Sabías que los abuelos pueden solicitar un régimen de comunicación con sus nietos?',
    detail: 'Orientación en cuestiones familiares y evaluación de alternativas legales, priorizando el respeto por las personas involucradas y el interés superior de niñas, niños y adolescentes cuando corresponda.',
    services: ['Divorcios', 'Cuota alimentaria', 'Régimen de comunicación', 'Cuidado personal', 'Responsabilidad parental', 'Compensación económica y uniones convivenciales']
  },
  {
    n: '07',
    label: 'DERECHO DEL TRABAJO',
    title: 'Laboral',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85',
    alt: 'Personas trabajando en un entorno profesional',
    intro: 'Conocer tus derechos laborales es fundamental para evaluar cómo actuar ante un conflicto.',
    impact: '¿Te despidieron, no te pagan correctamente o trabajás sin registrar?',
    detail: 'Asesoramiento sobre relaciones laborales, finalización del vínculo de trabajo y posibles reclamos, con análisis de las circunstancias y documentación de cada caso.',
    services: ['Despidos e indemnizaciones', 'Trabajo no registrado', 'Registración laboral deficiente', 'Diferencias salariales', 'Liquidaciones finales', 'Accidentes y enfermedades laborales']
  }
]

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="top" id="inicio">
    <a class="brand-image" href="#inicio" aria-label="Inicio">
      <img src="/images/logo-cecilia-cioffi.jpg" alt="Cecilia González Cioffi - Abogada">
    </a>
    <nav class="nav" id="main-nav">
      <a href="#inicio">INICIO</a>
      <a href="#estudio">EL ESTUDIO</a>
      <a href="#actualidad">ACTUALIDAD</a>
      <a href="#areas">ESPECIALIDADES</a>
      <a href="#profesional">PERFIL</a>
      <a href="#preguntas">PREGUNTAS</a>
      <a href="#contacto">CONTACTO</a>
    </nav>
  </header>

  <main>
    <section class="hero">
      <div class="hero-image"></div>
      <div class="hero-shade"></div>
      <div class="hero-content">
        <span class="eyebrow">ESTUDIO JURÍDICO · CABA Y GRAN BUENOS AIRES</span>
        <div class="gold-line"></div>
        <h1>La orientación correcta.<br><em>La tranquilidad</em> de estar acompañado.</h1>
        <p>Asesoramiento jurídico personalizado en derecho previsional, sucesiones, familia y laboral. Cada situación merece ser escuchada y analizada con responsabilidad profesional.</p>
        <div class="hero-actions">
          <a class="btn-gold" href="${consulta('asesoramiento jurídico')}" target="_blank" rel="noopener">SOLICITAR ASESORAMIENTO <span>↗</span></a>
          <a class="btn-outline" href="#areas">EXPLORAR ESPECIALIDADES</a>
        </div>
        <div class="hero-signature">
          <span>CECILIA GONZÁLEZ CIOFFI</span>
          <small>ABOGADA · UNIVERSIDAD DE BUENOS AIRES</small>
        </div>
      </div>
      <div class="hero-seal"><span>CGC</span><small>ESTUDIO JURÍDICO</small></div>
      <div class="hero-bottom">ATENCIÓN PERSONALIZADA <span>◆</span> CABA Y GBA <span>◆</span> PRESENCIAL Y VIRTUAL</div>
    </section>

    <section class="trust-strip">
      <div><span>01</span><p>ANÁLISIS<br>PERSONALIZADO</p></div>
      <div><span>02</span><p>INFORMACIÓN<br>CLARA</p></div>
      <div><span>03</span><p>RESPONSABILIDAD<br>PROFESIONAL</p></div>
      <div><span>04</span><p>ATENCIÓN<br>EN CABA Y GBA</p></div>
    </section>

    <section class="intro section" id="estudio">
      <div class="section-tag">01 — EL ESTUDIO</div>
      <div class="intro-grid">
        <div class="intro-heading">
          <span class="mini-label">ASESORAMIENTO JURÍDICO</span>
          <h2>Tu situación merece una mirada <em>profesional.</em></h2>
          <div class="gold-line"></div>
          <p class="intro-note">Escuchar. Analizar. Orientar.</p>
        </div>
        <div class="intro-text">
          <p class="lead">Detrás de cada consulta hay una persona, una historia y derechos que merecen atención.</p>
          <p>El estudio brinda asesoramiento jurídico en distintas áreas del derecho, con atención personalizada y un enfoque centrado en comprender las circunstancias particulares de cada consulta.</p>
          <p>El primer paso es conocer tu situación, revisar la documentación disponible y analizar las alternativas legales que puedan corresponder. Cada caso requiere una evaluación propia.</p>
          <a class="text-link" href="${consulta('una entrevista con el estudio')}">CONVERSAR SOBRE MI CASO <span>→</span></a>
        </div>
      </div>
    </section>


    <section class="actualidad section" id="actualidad">
      <div class="section-tag">ACTUALIDAD — DERECHO PREVISIONAL</div>

      <div class="actualidad-grid">
        <div class="actualidad-heading">
          <span class="mini-label">MOVILIDAD JUBILATORIA</span>
          <h2>Fallo Aguirre: un antecedente sobre <em>movilidad previsional.</em></h2>
          <div class="gold-line"></div>
          <p class="actualidad-bajada">Un pronunciamiento relevante para el análisis de los haberes previsionales y su evolución frente a la inflación.</p>
        </div>

        <div class="actualidad-text">
          <p>La Sala III de la Cámara Federal de la Seguridad Social declaró la inconstitucionalidad del artículo 32 de la Ley 24.241, según la modificación introducida por el artículo 1 de la Ley 27.609.</p>

          <p>Consideró que la fórmula de movilidad había provocado una pérdida del poder adquisitivo de los haberes previsionales.</p>

          <h3>Comparación con el IPC</h3>
          <p>Ordenó que, en la etapa de ejecución, se compare la movilidad efectivamente otorgada con la variación del Índice de Precios al Consumidor (IPC), desde octubre de 2023 hasta el 1 de julio de 2024, fecha de plena vigencia del nuevo régimen establecido por el Decreto 274/2024.</p>

          <h3>Diferencias e intereses</h3>
          <p>También dispuso que las diferencias que resulten de dicha comparación se abonen con intereses.</p>

          <div class="actualidad-relevancia">
            <span>IMPORTANCIA DEL FALLO</span>
            <p>Es un antecedente relevante en materia de reajuste previsional, porque reconoce el deterioro producido por la fórmula de movilidad de la Ley 27.609 y permite plantear la comparación con la evolución del IPC para determinar las diferencias correspondientes.</p>
          </div>

          <div class="actualidad-aviso">
            Este antecedente no implica un reajuste automático para todas las personas jubiladas. La posible aplicación debe evaluarse individualmente, considerando las circunstancias y antecedentes de cada beneficio.
          </div>

          <a class="btn-gold actualidad-btn" href="${consulta('el Fallo Aguirre y movilidad previsional')}" target="_blank" rel="noopener">CONSULTAR MI SITUACIÓN PREVISIONAL ↗</a>
        </div>
      </div>
    </section>

    <section class="areas section" id="areas">
      <div class="section-tag">02 — ÁREAS DE PRÁCTICA</div>
      <div class="section-heading">
        <span class="mini-label">ORIENTACIÓN JURÍDICA</span>
        <h2>Áreas de <em>especialización.</em></h2>
        <p>Conocé los principales asuntos en los que podés solicitar asesoramiento. Cada consulta se analiza de manera individual, considerando los antecedentes y la normativa aplicable.</p>
      </div>

      <div class="areas-grid">
        ${areas.map((a, i) => `
          <article class="area-card ${i === 0 ? 'area-featured' : ''}">
            <div class="area-photo">
              <img src="${a.image}" alt="${a.alt}" loading="lazy">
              <span class="area-number">${a.n}</span>
              <span class="photo-caption">${a.label}</span>
            </div>
            <div class="area-content">
              <span class="area-label">${a.label}</span>
              <h3>${a.title}</h3>
              <p class="area-impact">${a.impact}</p>
              <p class="area-intro">${a.intro}</p>
              <p class="area-detail">${a.detail}</p>
              <div class="service-list">
                ${a.services.map(s => `<span>${s}</span>`).join('')}
              </div>
              <a class="area-link" href="${consulta(a.title.toLowerCase())}" target="_blank" rel="noopener">CONSULTAR SOBRE ESTA ÁREA <span>↗</span></a>
            </div>
          </article>
        `).join('')}
      </div>
      <p class="areas-note">Los servicios y las vías de actuación dependen de las circunstancias de cada caso y de la normativa vigente. La consulta permite evaluar qué alternativas podrían corresponder.</p>
    </section>

    <section class="previsional-feature">
      <div class="previsional-photo">
        <img src="/images/derecho.jpg" alt="Personas mayores compartiendo una conversación" loading="lazy">
      </div>
      <div class="previsional-copy">
        <span class="eyebrow">DERECHOS PREVISIONALES</span>
        <h2>Una etapa de la vida que merece <em>respaldo.</em></h2>
        <p>Si estás por iniciar tu jubilación, necesitás revisar tus aportes o querés comprender una resolución de ANSES, es importante analizar tu historia laboral y tu situación particular.</p>
        <p>Un estudio previo puede ayudar a identificar documentación necesaria, períodos de aportes y cuestiones que requieren atención antes de iniciar o continuar un trámite.</p>
        <a class="btn-gold" href="${consulta('jubilación y derecho previsional')}">CONSULTAR POR MI JUBILACIÓN ↗</a>
      </div>
    </section>

    <section class="documents section">
      <div class="section-tag">03 — PREPARACIÓN DE TU CONSULTA</div>
      <div class="section-heading">
        <span class="mini-label">ORIENTACIÓN INICIAL</span>
        <h2>¿Qué documentación puede ser <em>útil?</em></h2>
        <p>La documentación necesaria depende del asunto. Esta guía es orientativa: no necesitás reunir todo antes de realizar una primera consulta.</p>
      </div>
      <div class="document-grid">
        <article><span>01</span><h3>Previsional y jubilaciones</h3><p>DNI, constancias de aportes, historia laboral, recibos de haberes y resoluciones o notificaciones de ANSES, si los tenés.</p></article>
        <article><span>02</span><h3>Pensiones</h3><p>DNI, partidas y documentación que permita acreditar vínculos, constancias del beneficio y antecedentes del trámite.</p></article>
        <article><span>03</span><h3>Sucesiones</h3><p>Partida de defunción, documentación de identidad, partidas que acrediten vínculos y datos disponibles de los bienes.</p></article>
        <article><span>04</span><h3>Familia</h3><p>DNI, partidas pertinentes, acuerdos existentes, resoluciones judiciales y documentación relacionada con la situación consultada.</p></article>
        <article><span>05</span><h3>Laboral</h3><p>Recibos de sueldo, datos del empleador, comunicaciones laborales, fecha de ingreso y egreso y demás antecedentes disponibles.</p></article>
        <article><span>06</span><h3>Discapacidad</h3><p>Documentación personal, antecedentes médicos, certificados y constancias administrativas disponibles, según la prestación solicitada.</p></article>
      </div>
      <div class="document-warning">Importante: no envíes documentación sensible ni datos médicos por canales públicos. Coordiná previamente el medio adecuado para compartirlos.</div>
    </section>

    <section class="professional section" id="profesional">
      <div class="professional-image">
        <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1100&q=85" alt="Biblioteca y libros de derecho" loading="lazy">
        <div class="professional-image-caption">FORMACIÓN UNIVERSITARIA</div>
      </div>
      <div class="professional-copy">
        <div class="section-tag">04 — PERFIL PROFESIONAL</div>
        <span class="mini-label">CECILIA GONZÁLEZ CIOFFI</span>
        <h2>Formación y compromiso con el <em>derecho.</em></h2>
        <p class="professional-degree">Abogada · Universidad de Buenos Aires (UBA)</p>
        <p>La formación jurídica constituye la base para abordar cada consulta con criterio profesional, analizar la normativa aplicable y evaluar las alternativas legales disponibles.</p>
        <p>El trabajo comienza por comprender cada situación particular y brindar información clara sobre los posibles pasos a seguir.</p>
        <div class="professional-values">
          <span>Atención personalizada</span>
          <span>Confidencialidad</span>
          <span>Responsabilidad profesional</span>
        </div>
      </div>
    </section>

    <section class="method section">
      <div class="section-tag">05 — CÓMO TRABAJAMOS</div>
      <div class="section-heading">
        <h2>Un proceso claro desde el <em>comienzo.</em></h2>
        <p>Un primer contacto permite conocer el motivo de consulta y evaluar cómo continuar.</p>
      </div>
      <div class="method-grid">
        <article><span>01</span><h3>Primer contacto</h3><p>Nos contás brevemente cuál es tu consulta y qué necesitás resolver.</p></article>
        <article><span>02</span><h3>Análisis del caso</h3><p>Se revisan los antecedentes y la documentación relevante para comprender la situación.</p></article>
        <article><span>03</span><h3>Orientación legal</h3><p>Se explican las alternativas posibles, sus alcances y los pasos que podrían corresponder.</p></article>
        <article><span>04</span><h3>Seguimiento</h3><p>Si se acuerda avanzar, se coordina el trabajo profesional y las actuaciones necesarias.</p></article>
      </div>
    </section>

    <section class="consultation section" id="consultas-aranceladas">
      <div class="consultation-inner">
        <span class="mini-label">TRANSPARENCIA PROFESIONAL</span>
        <h2>Tu consulta, con <em>claridad desde el comienzo.</em></h2>
        <p>La consulta profesional es arancelada. El valor se informa previamente al momento de coordinar el turno.</p>
        <div class="consultation-highlight">
          <span>UNA CONSIDERACIÓN IMPORTANTE</span>
          <strong>Si luego contratás los servicios jurídicos del estudio, el importe abonado por la consulta se descontará de los honorarios profesionales acordados.</strong>
        </div>
        <a class="btn-gold" href="${consulta('consultar el valor de una entrevista')}">CONSULTAR VALOR Y COORDINAR TURNO ↗</a>
      </div>
    </section>

    <section class="faq section" id="preguntas">
      <div class="section-tag">06 — PREGUNTAS FRECUENTES</div>
      <div class="faq-grid">
        <div>
          <span class="mini-label">INFORMACIÓN PARA TU CONSULTA</span>
          <h2>Respuestas para empezar con <em>claridad.</em></h2>
          <p>Estas respuestas son generales. La solución jurídica depende de los hechos, la documentación y las normas aplicables a cada caso.</p>
          <a class="text-link" href="${consulta('una consulta para recibir orientación')}">HACER OTRA CONSULTA <span>→</span></a>
        </div>
        <div class="faq-list">
          <details><summary>¿Puedo hacer una consulta de manera virtual?</summary><p>Sí. El estudio brinda atención presencial y virtual en CABA y GBA. La modalidad se coordina al momento de establecer el contacto.</p></details>
          <details><summary>¿Tengo que llevar toda la documentación?</summary><p>No necesariamente. Podés realizar un primer contacto y recibir orientación sobre qué documentación será útil para evaluar tu situación.</p></details>
          <details><summary>¿Puedo consultar si ANSES rechazó mi trámite?</summary><p>Sí. Es posible solicitar una evaluación de la resolución, los antecedentes y los plazos aplicables para analizar las alternativas disponibles.</p></details>
          <details><summary>¿Se puede revisar una jubilación ya otorgada?</summary><p>Puede analizarse la liquidación y los antecedentes del beneficio para determinar si existen cuestiones que justifiquen una revisión.</p></details>
          <details><summary>¿Cuánto demora una sucesión?</summary><p>Los tiempos dependen de las características del expediente, la documentación, los bienes involucrados y la actividad del tribunal interviniente.</p></details>
          <details><summary>¿La primera consulta garantiza un resultado?</summary><p>No. La evaluación profesional permite conocer el caso y sus alternativas, pero ningún resultado judicial o administrativo puede garantizarse de antemano.</p></details>
        </div>
      </div>
    </section>

    <section class="contact section" id="contacto">
      <div class="contact-decoration">CGC</div>
      <div class="section-tag">07 — CONTACTO</div>
      <span class="eyebrow">CECILIA GONZÁLEZ CIOFFI · ABOGADA</span>
      <h2>Empezá por una <em>consulta.</em></h2>
      <p>Atención presencial y virtual en CABA y GBA. La consulta es arancelada; su valor se informa antes de coordinar el turno y se descuenta de los honorarios si contratás los servicios del estudio.</p>
      <a class="btn-gold contact-btn" href="${consulta('una consulta jurídica')}">CONTACTAR POR WHATSAPP ↗</a>
      <div class="contact-details">
        <a href="https://wa.me/5491138573181" target="_blank" rel="noopener"><span>WHATSAPP</span>11 3857-3181</a>
        <a href="tel:+5491138573181"><span>LLAMADAS</span>11 3857-3181</a>
        <a href="mailto:ceciliagonzalezcioffi@gmail.com"><span>CORREO ELECTRÓNICO</span>ceciliagonzalezcioffi@gmail.com</a>
        <a href="https://www.instagram.com/abogadaceciliag.cioffi" target="_blank" rel="noopener"><span>INSTAGRAM</span>@abogadaceciliag.cioffi</a>
      </div>
      <div class="contact-mode">ATENCIÓN EN CABA Y GBA <span>◆</span> MODALIDAD PRESENCIAL Y VIRTUAL</div>
    </section>
  </main>

  <footer>
    <div class="footer-brand">CGC <span>ESTUDIO JURÍDICO</span></div>
    <p>CECILIA GONZÁLEZ CIOFFI · ABOGADA · UNIVERSIDAD DE BUENOS AIRES</p>
    <div class="footer-links"><a href="#inicio">INICIO</a><a href="#areas">ESPECIALIDADES</a><a href="#contacto">CONTACTO</a></div>
    <small>© 2026 · Todos los derechos reservados.</small>
    <small class="disclaimer">La información de este sitio es de carácter general y no constituye asesoramiento jurídico particular. El contenido no reemplaza la evaluación profesional de cada caso. Los requisitos y procedimientos pueden variar según la normativa vigente.</small>

    <div class="dc-digital-credit">
      <span class="dc-credit-label">DISEÑO Y DESARROLLO WEB</span>
      <a class="dc-credit-brand" href="https://dcdigital.pages.dev/" target="_blank" rel="noopener">DC DIGITAL</a>
      <span class="dc-credit-slogan">TU NEGOCIO. EN OTRA DIMENSIÓN.</span>
      <span class="dc-credit-note">Sitio web desarrollado por DC Digital</span>
      <div class="dc-credit-links">
        <a href="https://www.instagram.com/ddelacruzdigital/" target="_blank" rel="noopener">INSTAGRAM @DDELACRUZDIGITAL</a>
        <a href="https://dcdigital.pages.dev/" target="_blank" rel="noopener">DCDIGITAL.PAGES.DEV</a>
      </div>
    </div>
    <a href="#inicio" class="back-top">VOLVER ARRIBA ↑</a>
  </footer>

  <a class="whatsapp-float" href="${consulta('una consulta')}" target="_blank" rel="noopener" aria-label="Contactar por WhatsApp">
    <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a12.9 12.9 0 0 0-11 19.7L3 29l6.5-1.7A13 13 0 1 0 16 3Zm0 23.5a10.5 10.5 0 0 1-5.4-1.5l-.4-.2-3.8 1 1-3.7-.3-.4A10.5 10.5 0 1 1 16 26.5Zm5.8-7.9c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.3.2-.6.1a8.6 8.6 0 0 1-2.5-1.5 9.5 9.5 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4 2.4 3.7 5.9 5.1c.8.3 1.4.5 1.9.6.8.2 1.5.2 2 .1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.3-.3-.6-.4Z"/></svg>
  </a>
`

const nav = document.querySelector('.nav')
nav?.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) nav.classList.remove('open')
})
