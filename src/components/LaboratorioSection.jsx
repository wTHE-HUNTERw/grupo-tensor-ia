import { LabPrismArt } from './EngravingDefs';
import { Lamina } from './Lamina';

const RESEARCH_LINES = [
  {
    title: 'Agentes y Orquestación',
    desc: 'Flujos multi-agente con memoria estructurada, verificación paso a paso y tolerancia a fallos en herramientas externas.',
  },
  {
    title: 'Modelos Especializados',
    desc: 'Ajuste fino, destilación y cuantización para dominios técnicos donde los modelos genéricos resultan lentos o imprecisos.',
  },
  {
    title: 'Evaluación y Seguridad',
    desc: 'Baterías de prueba automatizadas, detección de regresiones, trazabilidad de citas y mitigación de inyección de instrucciones.',
  },
  {
    title: 'Software Abierto y Prototipos',
    desc: 'Librerías, utilidades CLI y experimentos reproducibles que publicamos para la comunidad técnica en español e inglés.',
  },
];

const LAB_NOTES = [
  'Cada experimento del Laboratorio nace con una hipótesis medible y una línea base reproducible.',
  'Publicamos notas técnicas y código abierto cuando un hallazgo mejora la práctica común de ingeniería.',
  'Colaboramos con equipos de producto y universidades en pruebas de concepto de frontera.',
];

export function LaboratorioSection() {
  return (
    <section className="sec-bloque" id="laboratorio" aria-labelledby="t-laboratorio">
      <div className="sec-cabeza" data-reveal>
        <div>
          <span className="gt-orn" aria-hidden="true" />
          <h2 className="subtitular" id="t-laboratorio">
            <span className="gt-ini">L</span>aboratorio
          </h2>
        </div>
        <p className="sec-cabeza-desc">
          El espacio experimental donde probamos arquitecturas nuevas antes de recomendarlas a un cliente.
        </p>
      </div>

      <Lamina
        src={`${import.meta.env.BASE_URL}arte/bomba-de-aire.jpg`}
        alt="Pintura nocturna: una familia observa a la luz de una vela cómo un científico extrae el aire de un frasco con un pájaro dentro."
        foco="50% 42%"
        ratio="16 / 7"
        obra="Un experimento con un pájaro en una bomba de aire"
        autor="Joseph Wright of Derby"
        anio="1768"
        mensaje="Unos miran con curiosidad y otros no se atreven a ver. El científico tiene la mano en la válvula y decide si el pájaro vive. Experimentar con IA trae esa misma responsabilidad."
      />

      <div className="gt-frame" data-reveal>
        <span className="gt-c" aria-hidden="true" />
        <div className="gt-frame-in frame-pad">
          <div className="frame-split">
            <div className="frame-aside">
              <LabPrismArt />
              <div style={{ marginTop: 18 }}>
                <span className="gt-tag is-accent">Rama 01 · I+D</span>
              </div>
              <p style={{ marginTop: 12, marginBottom: 0, fontSize: '0.94rem', color: 'var(--ink-muted)', maxWidth: '24ch' }}>
                Ciclos de 4 a 8 semanas con código reproducible y métricas abiertas.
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
                Cuatro líneas de investigación activa
              </h3>

              <ul className="pillar-grid">
                {RESEARCH_LINES.map((line, i) => (
                  <li key={line.title} className="pillar-item" style={{ '--i': i }}>
                    <p className="pillar-title">{line.title}</p>
                    <p className="pillar-desc">{line.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <ul className="gt-ticks" style={{ marginTop: 32 }}>
        {LAB_NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
