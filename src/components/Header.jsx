import { useEffect, useState } from 'react';

export function Header({ onPaper, theme, onToggleTheme, page = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className={`cab${onPaper ? ' en-papel' : ''}`}>
        <nav className="cab-lado cab-izq" aria-label="Navegación principal">
          <a href="#inicio">Manifiesto</a>
          <a href="#laboratorio">Laboratorio</a>
          <a href="#consultoria">Consultoría</a>
        </nav>

        <a className="cab-marca" href="#inicio" aria-label="Grupo Tensor IA, ir al inicio">
          <svg className="cab-emblema" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <polygon className="cab-rombo-ext" points="16,2 30,16 16,30 2,16" fill="none" stroke="currentColor" strokeWidth="2" />
            <polygon className="cab-rombo-int" points="16,9 23,16 16,23 9,16" fill="var(--brand-strong)" />
          </svg>
          <span>Grupo Tensor IA</span>
        </a>

        <nav className="cab-lado cab-der" aria-label="Navegación secundaria">
          <a href="#metodologia">Metodología</a>
          <a href="#/equipo" aria-current={page === 'equipo' ? 'page' : undefined}>
            Equipo
          </a>
          <a href="#contacto">Contacto</a>
          <button
            type="button"
            className="cab-tema"
            onClick={(e) => onToggleTheme(e)}
            aria-label={theme === 'papel' ? 'Cambiar a tema Noche' : 'Cambiar a tema Papel'}
          >
            <span className="cab-tema-punto" aria-hidden="true" />
            <span>{theme === 'papel' ? 'Noche' : 'Papel'}</span>
          </button>
          <button
            type="button"
            className="cab-menu"
            aria-expanded={menuOpen}
            aria-controls="menu-pag"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? 'Cerrar' : 'Índice'}</span>
          </button>
          <a className="boton" href="#contacto">
            <span className="boton-txt">Hablemos</span>
          </a>
        </nav>
      </header>

      <div
        className="menu-velo"
        data-open={menuOpen ? 'true' : 'false'}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      <nav
        className="menu-pag"
        id="menu-pag"
        aria-label="Índice móvil"
        data-open={menuOpen ? 'true' : 'false'}
        aria-hidden={!menuOpen}
      >
        <ol>
          <li style={{ '--mi': 0 }}>
            <a href="#inicio" tabIndex={menuOpen ? 0 : -1} onClick={handleLinkClick}>
              Manifiesto
            </a>
          </li>
          <li style={{ '--mi': 1 }}>
            <a href="#laboratorio" tabIndex={menuOpen ? 0 : -1} onClick={handleLinkClick}>
              Laboratorio
            </a>
          </li>
          <li style={{ '--mi': 2 }}>
            <a href="#consultoria" tabIndex={menuOpen ? 0 : -1} onClick={handleLinkClick}>
              Consultoría
            </a>
          </li>
          <li style={{ '--mi': 3 }}>
            <a href="#metodologia" tabIndex={menuOpen ? 0 : -1} onClick={handleLinkClick}>
              Metodología
            </a>
          </li>
        </ol>
        <ol>
          <li style={{ '--mi': 4 }}>
            <a
              href="#/equipo"
              aria-current={page === 'equipo' ? 'page' : undefined}
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              Equipo
            </a>
          </li>
          <li style={{ '--mi': 5 }}>
            <a href="#contacto" tabIndex={menuOpen ? 0 : -1} onClick={handleLinkClick}>
              Contacto
            </a>
          </li>
          <li style={{ '--mi': 6 }}>
            <button
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                onToggleTheme(e);
                setMenuOpen(false);
              }}
            >
              Tema: {theme === 'papel' ? 'Cambiar a Noche' : 'Cambiar a Papel'}
            </button>
          </li>
        </ol>
      </nav>
    </>
  );
}
