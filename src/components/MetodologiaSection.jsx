import { Lamina } from './Lamina';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Problema verificable',
    desc: 'Antes de escribir una línea de código definimos qué métrica operativa debe mejorar y cómo se medirá frente al proceso actual.',
  },
  {
    num: '02',
    title: 'Arquitectura sobria',
    desc: 'Preferimos sistemas deterministas cuando bastan y reservamos los modelos de lenguaje para los pasos donde aportan criterio real.',
  },
  {
    num: '03',
    title: 'Evaluación rigurosa',
    desc: 'Cada entrega incluye un conjunto de pruebas con casos reales y escenarios adversos antes de llegar a usuarios.',
  },
  {
    num: '04',
    title: 'Propiedad del cliente',
    desc: 'Los repositorios, prompts, evaluadores y pesos ajustados pertenecen a la organización que nos contrata, sin candados comerciales.',
  },
  {
    num: '05',
    title: 'Iteración en producción',
    desc: 'Instrumentamos latencia, costo por consulta y tasa de error desde el primer día para mejorar con evidencia y no con intuición.',
  },
];

const METHOD_NOTES = [
  'Trabajamos en equipos pequeños y directos: quienes diseñan la arquitectura también escriben el código.',
  'Documentamos decisiones técnicas y límites conocidos en español claro para el equipo receptor.',
  'Ningún proyecto pasa a producción sin presupuesto de tokens y respaldo operativo definidos.',
];

export function MetodologiaSection() {
  return (
    <section className="sec-bloque" id="metodologia" aria-labelledby="t-metodologia">
      <div className="sec-cabeza" data-reveal>
        <div>
          <span className="gt-orn" aria-hidden="true" />
          <h2 className="subtitular" id="t-metodologia">
            <span className="gt-ini">C</span>ómo trabajamos
          </h2>
        </div>
        <p className="sec-cabeza-desc">
          Cinco reglas que comparten tanto los experimentos del Laboratorio como los despliegues de Consultoría.
        </p>
      </div>

      <Lamina
        src={`${import.meta.env.BASE_URL}arte/planetario.jpg`}
        alt="Pintura a la luz de una lámpara: un filósofo explica un planetario mecánico a niños y adultos reunidos alrededor."
        foco="50% 48%"
        ratio="16 / 7"
        obra="Un filósofo da una lección sobre el planetario"
        autor="Joseph Wright of Derby"
        anio="1766"
        mensaje="Una lámpara ocupa el lugar del sol y todos en la mesa entienden cómo se mueve el sistema. Para nosotros, un modelo que nadie puede explicar todavía no está terminado."
      />

      <div className="gt-frame" data-reveal>
        <span className="gt-c" aria-hidden="true" />
        <div className="gt-frame-in" style={{ padding: '8px clamp(18px, 4vw, 44px)' }}>
          <ol className="criterios-lista">
            {PRINCIPLES.map((item, i) => (
              <li key={item.num} className="criterio-fila" style={{ '--i': i }}>
                <span className="criterio-num gt-pix">{item.num}</span>
                <p className="criterio-titulo">{item.title}</p>
                <p className="criterio-desc">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <ul className="gt-ticks" style={{ marginTop: 32 }}>
        {METHOD_NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
