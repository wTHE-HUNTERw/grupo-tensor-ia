import { CalibreRuleArt } from './EngravingDefs';

const PILLARS = [
  {
    title: 'Investigación aplicada',
    desc: 'Estudiamos arquitecturas de agentes, evaluación determinista y modelos eficientes antes de llevarlos a producto.',
  },
  {
    title: 'Sistemas en producción',
    desc: 'Convertimos prototipos frágiles en software auditable con métricas claras, latencia controlada y costos previsibles.',
  },
  {
    title: 'Rigor experimental',
    desc: 'Cada hipótesis se valida con conjuntos de prueba reproducibles, nunca con demostraciones elegidas a mano.',
  },
  {
    title: 'Transferencia directa',
    desc: 'Todo lo que el Laboratorio descubre alimenta los despliegues de Consultoría para clientes reales.',
  },
];

const BRANCH_COMPARISON = [
  {
    aspect: 'Propósito central',
    lab: 'Experimentar, publicar y prototipar capacidades nuevas de IA.',
    consultoria: 'Diseñar e integrar IA confiable en operaciones empresariales.',
  },
  {
    aspect: 'Horizonte',
    lab: 'Ciclos cortos de investigación (4 a 8 semanas).',
    consultoria: 'Entregas por hitos con SLA y transferencia a equipo interno.',
  },
  {
    aspect: 'Entregables',
    lab: 'Benchmarks, librerías abiertas y prototipos de frontera.',
    consultoria: 'Arquitectura, código propietario del cliente y gobierno de modelos.',
  },
];

export function OverviewFrame() {
  return (
    <>
      <section className="hoja-abre" id="inicio" tabIndex={-1} aria-labelledby="t-pagina">
        <p className="folio" data-hero-step="0">
          Folio <span className="folio-griego">α</span> · Manifiesto
        </p>
        <h1 className="titular titular-mascara" id="t-pagina" data-hero-step="1">
          <span className="titular-linea">
            Grupo Tensor IA<span className="cursor" aria-hidden="true" />
          </span>
        </h1>
        <p className="estado" data-hero-step="2">
          <span className="vivo" aria-hidden="true" />
          En fundación · 2026
        </p>
        <p className="lectura" data-hero-step="3">
          Una casa de ingeniería e investigación en inteligencia artificial dividida en dos ramas
          complementarias: un Laboratorio para explorar lo que aún no existe y una Consultoría para
          construir lo que ya debe operar sin fallos.
        </p>
      </section>

      <div className="gt-frame" data-reveal>
        <span className="gt-c" aria-hidden="true" />
        <div className="gt-frame-in frame-pad">
          <div className="frame-split">
            <div className="frame-aside">
              <figure className="miniatura">
                <div className="miniatura-marco">
                  <img
                    src={`${import.meta.env.BASE_URL}arte/melencolia.jpg`}
                    alt="Grabado Melencolia I de Durero: un ángel pensativo rodeado de compás, balanza, cuadrado mágico y un poliedro."
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <em>Melencolia I</em>, Durero, 1514. Tiene compás, balanza y el famoso poliedro, y aun así no avanza.
                  Las herramientas solas no bastan; hace falta método.
                </figcaption>
              </figure>
              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '1rem', color: 'var(--ink-muted)' }}>Estructura dual</span>
                <span
                  className="gt-pix gt-cifra-ramas"
                  style={{
                    marginTop: 6,
                    fontSize: 'clamp(2.25rem, 3.4vw, 3rem)',
                    lineHeight: 0.9,
                    color: 'var(--brand-strong)',
                  }}
                >
                  2 RAMAS
                </span>
                <CalibreRuleArt />
                <span style={{ marginTop: 6, fontSize: '0.98rem', color: 'var(--ink)' }}>
                  Laboratorio &amp; Consultoría
                </span>
              </div>
            </div>

            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: '1.75rem',
                  lineHeight: 1.15,
                  fontWeight: 500,
                  letterSpacing: '-0.015em',
                  color: 'var(--ink)',
                }}
              >
                Por qué una misma firma reúne ambas disciplinas
              </h2>

              <ul className="pillar-grid">
                {PILLARS.map((item, i) => (
                  <li key={item.title} className="pillar-item" style={{ '--i': i }}>
                    <p className="pillar-title">{item.title}</p>
                    <p className="pillar-desc">{item.desc}</p>
                  </li>
                ))}
              </ul>

              <table className="gt-tabla">
                <caption>Comparativa operativa entre ramas</caption>
                <thead>
                  <tr>
                    <th scope="col">Dimensión</th>
                    <th scope="col">Laboratorio (I+D)</th>
                    <th scope="col">Consultoría</th>
                  </tr>
                </thead>
                <tbody>
                  {BRANCH_COMPARISON.map((row) => (
                    <tr key={row.aspect}>
                      <th scope="row">{row.aspect}</th>
                      <td data-label="Laboratorio (I+D)">{row.lab}</td>
                      <td data-label="Consultoría">{row.consultoria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
