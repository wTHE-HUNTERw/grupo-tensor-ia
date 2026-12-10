import { ArtworkBanner } from './ArtworkBanner';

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
    name: 'Miguel Salvador Soriano García',
    role: 'Cofundador · Integrante',
  },
];

const TEAM_NOTES = [
  'Los tres integrantes participan directamente tanto en los experimentos del Laboratorio como en las entregas de Consultoría.',
  'Quien diseña y acuerda la arquitectura técnica con el cliente es quien la construye y la acompaña hasta producción, sin intermediarios.',
];

const HOME_CHAPTERS = [
  { href: '#inicio', label: 'Manifiesto', folio: 'α' },
  { href: '#laboratorio', label: 'Laboratorio', folio: 'β' },
  { href: '#consultoria', label: 'Consultoría', folio: 'γ' },
  { href: '#metodologia', label: 'Metodología', folio: 'δ' },
  { href: '#contacto', label: 'Contacto', folio: 'ε' },
];

export function EquipoPage() {
  return (
    <>
      <ArtworkBanner
        src={`${import.meta.env.BASE_URL}arte/sindicos.jpg`}
        width={1600}
        height={1082}
        objectPosition="50% 34%"
        autor="Rembrandt van Rijn"
        obra="Los síndicos de los pañeros"
        detalle=""
        anio="1662"
        mensaje="Maestros reunidos alrededor de un mismo libro, mirando de frente a quien entra a la sala. Detrás de cada arquitectura y cada experimento en Grupo Tensor IA hay nombres propios que responden por el resultado."
      />

      <div className="papel papel-pagina">
        <div className="papel-cuerpo">
          <nav className="riel-pag" aria-label="Navegación de Equipo" style={{ '--riel-idx': 0 }}>
            <ol className="riel-lista">
              <span className="riel-fiel" aria-hidden="true" />
              <li>
                <a href="#/equipo" aria-current="true" style={{ '--cap-prog': 1 }}>
                  <span>Equipo</span>
                  <i aria-hidden="true" />
                  <em aria-hidden="true">ζ</em>
                </a>
              </li>
              {HOME_CHAPTERS.map((ch) => (
                <li key={ch.href}>
                  <a href={ch.href} style={{ '--cap-prog': 0 }}>
                    <span>{ch.label}</span>
                    <i aria-hidden="true" />
                    <em aria-hidden="true">{ch.folio}</em>
                  </a>
                </li>
              ))}
            </ol>

            <div className="riel-meta">
              <div>Grupo Tensor IA</div>
              <div>
                <a className="riel-link-extra" href="#inicio">
                  ← Volver al inicio
                </a>
              </div>
            </div>
          </nav>

          <div className="hojas">
            <section className="hoja-abre" id="equipo-inicio" tabIndex={-1} aria-labelledby="t-equipo">
              <p className="folio" data-hero-step="0">
                Equipo · Integrantes
              </p>
              <h1 className="titular titular-mascara" id="t-equipo" data-hero-step="1">
                <span className="titular-linea">
                  Equipo<span className="cursor" aria-hidden="true" />
                </span>
              </h1>
              <p className="lectura" data-hero-step="3">
                Tres integrantes al frente del Laboratorio y la Consultoría: quienes diseñan el sistema también lo
                construyen.
              </p>
            </section>

            <div className="gt-frame" data-reveal>
              <span className="gt-c" aria-hidden="true" />
              <div className="gt-frame-in frame-pad">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '12px 24px',
                  }}
                >
                  <h2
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
                  </h2>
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

            <div className="equipo-acciones">
              <a className="boton boton-secundario" href="#inicio">
                <span className="boton-txt">← Volver al manifiesto</span>
              </a>
              <a className="boton" href="#contacto">
                <span className="boton-txt">Hablemos</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
