import { Lamina } from './Lamina';

const MEMBERS = [
  {
    num: '01',
    name: 'Erick Campa Velázquez',
    role: 'Cofundador · Integrante',
  },
  {
    num: '02',
    name: 'Sergio Bernardo Robles Delgado',
    role: 'Cofundador · Integrante',
  },
  {
    num: '03',
    name: 'Miguel Soriano Salvador',
    role: 'Cofundador · Integrante',
  },
];

const TEAM_NOTES = [
  'Los tres integrantes participan directamente tanto en los experimentos del Laboratorio como en las entregas de Consultoría.',
  'Quien diseña y acuerda la arquitectura técnica con el cliente es quien la construye y la acompaña hasta producción, sin intermediarios.',
];

export function EquipoSection() {
  return (
    <section className="sec-bloque" id="equipo" aria-labelledby="t-equipo">
      <div className="sec-cabeza" data-reveal>
        <div>
          <span className="gt-orn" aria-hidden="true" />
          <h2 className="subtitular" id="t-equipo">
            <span className="gt-ini">E</span>quipo
          </h2>
        </div>
        <p className="sec-cabeza-desc">
          Tres integrantes al frente del Laboratorio y la Consultoría: quienes diseñan el sistema también lo construyen.
        </p>
      </div>

      <Lamina
        src={`${import.meta.env.BASE_URL}arte/sindicos.jpg`}
        alt="Pintura de Rembrandt: cinco síndicos reunidos alrededor de una mesa con un libro abierto miran de frente al espectador."
        foco="50% 40%"
        ratio="16 / 7"
        obra="Los síndicos de los pañeros"
        autor="Rembrandt van Rijn"
        anio="1662"
        mensaje="Maestros reunidos alrededor de un mismo libro, mirando de frente a quien entra a la sala. Detrás de cada arquitectura y cada experimento en Grupo Tensor IA hay nombres propios que responden por el resultado."
      />

      <div className="gt-frame" data-reveal>
        <span className="gt-c" aria-hidden="true" />
        <div className="gt-frame-in frame-pad">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px 24px' }}>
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
              Integrantes de Grupo Tensor IA
            </h3>
            <span className="gt-tag is-accent">3 Cofundadores</span>
          </div>

          <ol className="equipo-grid">
            {MEMBERS.map((member, i) => (
              <li key={member.name} className="equipo-miembro" style={{ '--i': i }}>
                <span className="equipo-num gt-pix">{member.num}</span>
                <p className="equipo-nombre">{member.name}</p>
                <p className="equipo-rol">{member.role}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <ul className="gt-ticks" style={{ marginTop: 32 }}>
        {TEAM_NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
