import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ConsultancyCompassArt } from './EngravingDefs';
import { Lamina } from './Lamina';

const CATEGORIES = ['Todos', 'Estrategia', 'Ingeniería', 'Gobierno'];

const COMPASS_ANGLES = {
  Todos: 20,
  Estrategia: 11,
  Ingeniería: 28,
  Gobierno: 15,
};

const SERVICES = [
  {
    category: 'Estrategia',
    title: 'Diagnóstico y Hoja de Ruta',
    desc: 'Auditoría de procesos, datos y viabilidad técnica para priorizar dónde la IA genera retorno medible y dónde no conviene usarla.',
  },
  {
    category: 'Ingeniería',
    title: 'Sistemas RAG y Búsqueda Crítica',
    desc: 'Pipelines de recuperación híbrida sobre documentos internos con trazabilidad exacta a fuente y control de permisos.',
  },
  {
    category: 'Ingeniería',
    title: 'Automatización con Agentes',
    desc: 'Agentes conectados a ERP, CRM o bases de datos con aprobaciones humanas, registros de auditoría y límites de costo.',
  },
  {
    category: 'Gobierno',
    title: 'Evaluación Continua y Observabilidad',
    desc: 'Tableros de calidad en producción, pruebas automáticas ante cambios de modelo y cumplimiento normativo de datos.',
  },
];

const DELIVERY_MODES = [
  {
    mode: 'Diagnóstico Ejecutivo',
    duration: '2 semanas',
    deliverable: 'Mapa de casos de uso, arquitectura objetivo y presupuesto',
  },
  {
    mode: 'Piloto en Producción',
    duration: '6 semanas',
    deliverable: 'Sistema desplegado con usuarios reales y suite de evaluación',
  },
  {
    mode: 'Acompañamiento Técnico',
    duration: 'Trimestral',
    deliverable: 'Evolución continua, optimización de costos y formación al equipo',
  },
];

export function ConsultoriaSection() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [enteringTitles, setEnteringTitles] = useState(() => new Set());
  const barRef = useRef(null);
  const [clipVars, setClipVars] = useState({ left: 0, rightInset: 100, ready: false });

  const visibleServices =
    selectedCategory === 'Todos'
      ? SERVICES
      : SERVICES.filter((item) => item.category === selectedCategory);

  const measureButton = (btn) => {
    const bar = barRef.current;
    if (!bar || !btn) return;
    const barRect = bar.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    if (barRect.width <= 0) return;
    const leftPx = Math.max(0, btnRect.left - barRect.left);
    const rightInsetPx = Math.max(0, barRect.width - (leftPx + btnRect.width));
    setClipVars({
      left: leftPx,
      rightInset: rightInsetPx,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const activeBtn = bar.querySelector('[aria-pressed="true"]');
    if (activeBtn) measureButton(activeBtn);
  }, [selectedCategory]);

  useEffect(() => {
    const sync = () => {
      const bar = barRef.current;
      if (!bar) return;
      const activeBtn = bar.querySelector('[aria-pressed="true"]');
      if (activeBtn) measureButton(activeBtn);
    };
    window.addEventListener('resize', sync);
    if (document.fonts?.ready) {
      document.fonts.ready.then(sync).catch(() => {});
    }
    return () => window.removeEventListener('resize', sync);
  }, []);

  const handleSelectCategory = (cat, btnEl) => {
    if (cat === selectedCategory) return;
    const currentTitles = new Set(visibleServices.map((s) => s.title));
    const nextList = cat === 'Todos' ? SERVICES : SERVICES.filter((s) => s.category === cat);
    const newlyAdded = new Set(
      nextList.filter((s) => !currentTitles.has(s.title)).map((s) => s.title)
    );
    measureButton(btnEl);
    setEnteringTitles(newlyAdded);
    setSelectedCategory(cat);
  };

  const compassAngle = COMPASS_ANGLES[selectedCategory] ?? 20;

  return (
    <section className="sec-bloque" id="consultoria" aria-labelledby="t-consultoria">
      <div className="sec-cabeza" data-reveal>
        <div>
          <span className="gt-orn" aria-hidden="true" />
          <h2 className="subtitular" id="t-consultoria">
            <span className="gt-ini">C</span>onsultoría
          </h2>
        </div>
        <p className="sec-cabeza-desc">
          Ingeniería a la medida para organizaciones que necesitan sistemas de IA confiables, auditables y bajo su control.
        </p>
      </div>

      <Lamina
        variante="retrato"
        src={`${import.meta.env.BASE_URL}arte/geografo.jpg`}
        alt="Pintura de Vermeer: un geógrafo con un compás en la mano se inclina sobre un mapa y mira por la ventana."
        foco="40% 45%"
        ratio="5 / 6"
        cita="Primero el territorio, después el mapa."
        obra="El geógrafo"
        autor="Johannes Vermeer"
        anio="1669"
        mensaje="Tiene el compás en la mano y el mapa sobre la mesa, pero mira por la ventana. Antes de trazarle la ruta a un cliente hay que entender lo que pasa afuera: su operación, su gente, sus datos."
      />

      <div className="gt-frame" id="consultoria-marco" data-reveal>
        <span className="gt-c" aria-hidden="true" />
        <div className="gt-frame-in frame-pad">
          <div className="frame-split frame-split-top">
            <div className="frame-aside frame-aside-anclado">
              <ConsultancyCompassArt angle={compassAngle} />
              <div style={{ marginTop: 18 }}>
                <span className="gt-tag is-accent">Rama 02 · Empresas</span>
              </div>
              <p className="gt-compas-lectura" aria-hidden="true">
                Enfoque: {selectedCategory} · {compassAngle * 2}°
              </p>
              <p style={{ marginTop: 8, marginBottom: 0, fontSize: '0.94rem', color: 'var(--ink-muted)', maxWidth: '24ch' }}>
                Código propietario del cliente, sin dependencias opacas.
              </p>
            </div>

            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: '1.65rem',
                  lineHeight: 1.15,
                  fontWeight: 500,
                  letterSpacing: '-0.015em',
                  color: 'var(--ink)',
                }}
              >
                Práctica profesional y formatos de entrega
              </h3>

              <div
                className={`filtros-bar${clipVars.ready ? ' is-ready' : ''}`}
                ref={barRef}
                role="group"
                aria-label="Filtrar servicios de consultoría"
                style={{
                  '--pill-l': `${clipVars.left.toFixed(2)}px`,
                  '--pill-r': `${clipVars.rightInset.toFixed(2)}px`,
                }}
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className="filtro-btn"
                    aria-pressed={selectedCategory === cat}
                    onClick={(e) => handleSelectCategory(cat, e.currentTarget)}
                  >
                    <span>{cat}</span>
                  </button>
                ))}

                {/* Capa superpuesta recortada con clip-path: garantiza contraste exacto en cada letra durante el deslizamiento */}
                <div className="filtros-capa-activa" aria-hidden="true">
                  {CATEGORIES.map((cat) => (
                    <span key={cat} className="filtro-btn-espejo">
                      <span>{cat}</span>
                    </span>
                  ))}
                </div>
              </div>

              <ul className="pillar-grid pillar-grid-estable">
                {visibleServices.map((srv, i) => {
                  const isNew = enteringTitles.has(srv.title);
                  return (
                    <li
                      key={srv.title}
                      className={`pillar-item${isNew ? ' entra-nuevo' : ''}`}
                      style={{ '--i': i }}
                    >
                      <p className="pillar-title">{srv.title}</p>
                      <p className="pillar-desc">{srv.desc}</p>
                    </li>
                  );
                })}
              </ul>

              <table className="gt-tabla">
                <caption>Modalidades de colaboración</caption>
                <thead>
                  <tr>
                    <th scope="col">Modalidad</th>
                    <th scope="col">Entregable principal</th>
                    <th scope="col" className="col-num">Duración</th>
                  </tr>
                </thead>
                <tbody>
                  {DELIVERY_MODES.map((row) => (
                    <tr key={row.mode}>
                      <th scope="row">{row.mode}</th>
                      <td data-label="Entregable principal">{row.deliverable}</td>
                      <td data-label="Duración" className="col-num">
                        {row.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
