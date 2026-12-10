export function Footer({ theme, onToggleTheme, reducedMotion, onToggleMotion, page = 'home' }) {
  return (
    <footer className="pie-pag">
      <div className="pie-pag-in">
        <a className="pie-marca" href="#inicio">
          <b>Grupo Tensor IA</b> — Laboratorio e ingeniería de inteligencia artificial.
        </a>

        <nav className="pie-nav" aria-label="Pie de página">
          <a href="#inicio">Manifiesto</a>
          <a href="#laboratorio">Laboratorio</a>
          <a href="#consultoria">Consultoría</a>
          <a href="#metodologia">Metodología</a>
          <a href="#/equipo" aria-current={page === 'equipo' ? 'page' : undefined}>
            Equipo
          </a>
          <a href="#contacto">Contacto</a>
          <button type="button" onClick={(e) => onToggleTheme(e)}>
            {theme === 'papel' ? 'Cambiar a Noche' : 'Cambiar a Papel'}
          </button>
          <button type="button" onClick={onToggleMotion}>
            {reducedMotion ? 'Reanudar movimiento' : 'Pausar movimiento'}
          </button>
        </nav>

        <p className="pie-nota">
          Ciudad de México y operación remota en América Latina. Dos ramas bajo un mismo rigor técnico.
        </p>
        <p className="pie-nota">
          Obras de dominio público, vía Wikimedia Commons: Rafael, <em>La escuela de Atenas</em>; Durero,{' '}
          <em>Melencolia I</em>; Joseph Wright of Derby, <em>Un experimento con un pájaro en una bomba de aire</em> y{' '}
          <em>Un filósofo da una lección sobre el planetario</em>; Vermeer, <em>El geógrafo</em>; Rembrandt van Rijn,{' '}
          <em>Los síndicos de los pañeros</em>; Miguel Ángel, <em>La creación de Adán</em>.
        </p>
      </div>
    </footer>
  );
}
