export const CHAPTERS = [
  { id: 'inicio', label: 'Manifiesto', folio: 'α' },
  { id: 'laboratorio', label: 'Laboratorio', folio: 'β' },
  { id: 'consultoria', label: 'Consultoría', folio: 'γ' },
  { id: 'metodologia', label: 'Metodología', folio: 'δ' },
  { id: 'contacto', label: 'Contacto', folio: 'ε' },
];

export function ChapterRail({ activeId, sectionProgress = {} }) {
  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((ch) => ch.id === activeId)
  );

  return (
    <nav
      className="riel-pag"
      aria-label="Capítulos"
      style={{ '--riel-idx': activeIndex }}
    >
      <ol className="riel-lista">
        <span className="riel-fiel" aria-hidden="true" />
        {CHAPTERS.map((ch) => {
          const isCurrent = activeId === ch.id;
          const prog = sectionProgress[ch.id] ?? (isCurrent ? 0.35 : 0);
          return (
            <li key={ch.id}>
              <a
                href={`#${ch.id}`}
                data-rail-id={ch.id}
                aria-current={isCurrent ? 'true' : undefined}
                style={{ '--cap-prog': prog.toFixed(3) }}
              >
                <span>{ch.label}</span>
                <i aria-hidden="true" />
                <em aria-hidden="true">{ch.folio}</em>
              </a>
            </li>
          );
        })}
      </ol>

      <div className="riel-meta">
        <div>Grupo Tensor IA</div>
        <div>Laboratorio · Consultoría</div>
        <div>Ciudad de México y remoto</div>
        <div style={{ marginTop: 10 }}>
          <a className="riel-link-extra" href="#/equipo">
            Equipo →
          </a>
        </div>
      </div>
    </nav>
  );
}
