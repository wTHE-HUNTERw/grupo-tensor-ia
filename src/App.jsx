import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { EngravingDefs } from './components/EngravingDefs';
import { Header } from './components/Header';
import { ArtworkBanner } from './components/ArtworkBanner';
import { ChapterRail } from './components/ChapterRail';
import { OverviewFrame } from './components/OverviewFrame';
import { LaboratorioSection } from './components/LaboratorioSection';
import { ConsultoriaSection } from './components/ConsultoriaSection';
import { MetodologiaSection } from './components/MetodologiaSection';
import { EquipoPage } from './components/EquipoSection';
import { ContactoSection } from './components/ContactoSection';
import { Footer } from './components/Footer';

const SECTION_IDS = ['inicio', 'laboratorio', 'consultoria', 'metodologia', 'contacto'];

function resolvePageFromHash() {
  return window.location.hash.startsWith('#/equipo') ? 'equipo' : 'home';
}

export default function App() {
  const [page, setPage] = useState(resolvePageFromHash);
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('gt-theme');
      return saved === 'noche' || saved === 'papel' ? saved : 'papel';
    } catch {
      return 'papel';
    }
  });

  const [reducedMotion, setReducedMotion] = useState(() => {
    try {
      if (new URLSearchParams(window.location.search).get('calma') === '1') return true;
      return localStorage.getItem('gt-calma') === '1';
    } catch {
      return false;
    }
  });
  const [onPaper, setOnPaper] = useState(false);
  const [activeId, setActiveId] = useState('inicio');

  useEffect(() => {
    const onHashChange = () => {
      setPage(resolvePageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title =
      page === 'equipo'
        ? 'Equipo | Grupo Tensor IA'
        : 'Grupo Tensor IA | Laboratorio y Consultoría de IA';
  }, [page]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('gt-theme', theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('sin-movimiento', reducedMotion);
    try {
      localStorage.setItem('gt-calma', reducedMotion ? '1' : '0');
    } catch {
      // ignore storage failure
    }
  }, [reducedMotion]);

  // Revela marcos, láminas y encabezados cuando entran en pantalla y maneja scroll al cambiar de página o ancla
  useEffect(() => {
    if (page === 'equipo') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (window.location.hash && !window.location.hash.startsWith('#/')) {
      try {
        const target = document.querySelector(window.location.hash);
        if (target) target.scrollIntoView({ behavior: 'instant' });
      } catch {
        // ignore invalid selector
      }
    }

    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [page]);

  // Pausa cualquier bucle no esencial ([data-loop] y cabecera) cuando sale de vista o la pestaña se oculta
  useEffect(() => {
    const loopEls = document.querySelectorAll('[data-loop], .banda');
    if (!loopEls.length) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.toggleAttribute('data-active', entry.isIntersecting && !document.hidden);
        });
      },
      { threshold: 0.02 }
    );

    loopEls.forEach((el) => io.observe(el));

    const onVis = () => {
      document.documentElement.classList.toggle('pestana-oculta', document.hidden);
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [page]);

  // Controlador unificado de scroll: detección de papel, progreso del riel e interpolación suave de paralaje
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionOff = reducedMotion || mq.matches;

    const currentP = new Map();
    let currentSy = window.scrollY;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      let needsNextFrame = false;

      // 1. Estado de cabecera sobre papel
      const paperEl = document.querySelector('.papel-pagina');
      if (paperEl) {
        const paperTop = paperEl.getBoundingClientRect().top;
        setOnPaper((prev) => {
          const next = paperTop <= 72;
          return prev === next ? prev : next;
        });
      }

      // 2. Progreso continuo de lectura por capítulo en el riel lateral (en página principal)
      if (page === 'home') {
        SECTION_IDS.forEach((id) => {
          const sec = document.getElementById(id);
          const link = document.querySelector(`[data-rail-id="${id}"]`);
          if (!sec || !link) return;
          const r = sec.getBoundingClientRect();
          const anchor = vh * 0.34;
          const raw = (anchor - r.top) / Math.max(1, r.height);
          const clamped = Math.min(1, Math.max(0, raw));
          link.style.setProperty('--cap-prog', clamped.toFixed(3));
        });
      }

      if (motionOff) return;

      // 3. Paralaje de cabecera con interpolación suave
      const banda = document.querySelector('.banda');
      if (banda) {
        const targetSy = Math.min(window.scrollY, banda.offsetHeight);
        currentSy += (targetSy - currentSy) * 0.24;
        if (Math.abs(targetSy - currentSy) > 0.4) {
          needsNextFrame = true;
        } else {
          currentSy = targetSy;
        }
        banda.style.setProperty('--sy', currentSy.toFixed(1));
      }

      // 4. Paralaje suave en láminas y La creación de Adán
      document.querySelectorAll('[data-parallax]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -160 || r.top > vh + 160) return;
        const target = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        const prev = currentP.has(el) ? currentP.get(el) : target;
        const next = prev + (target - prev) * 0.2;
        if (Math.abs(target - next) > 0.0008) {
          currentP.set(el, next);
          needsNextFrame = true;
        } else {
          currentP.set(el, target);
        }
        el.style.setProperty('--p', (currentP.get(el) ?? target).toFixed(4));
      });

      if (needsNextFrame) {
        raf = requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion, page]);

  // Profundidad sutil de puntero en la pintura de cabecera
  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqFine = window.matchMedia('(pointer: fine)');
    if (reducedMotion || mqReduce.matches || !mqFine.matches) return undefined;

    const banda = document.querySelector('.banda');
    if (!banda) return undefined;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    const step = () => {
      raf = 0;
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      banda.style.setProperty('--mx', cx.toFixed(4));
      banda.style.setProperty('--my', cy.toFixed(4));
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        raf = requestAnimationFrame(step);
      }
    };

    const onMove = (e) => {
      if (window.scrollY > banda.offsetHeight) return;
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(step);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion, page]);

  // Seguimiento de capítulo activo
  useEffect(() => {
    if (page !== 'home') return undefined;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page]);

  // Cortina editorial de galería al alternar entre Papel y Noche (View Transitions API)
  const toggleTheme = (event) => {
    const nextTheme = theme === 'papel' ? 'noche' : 'papel';
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (
      reducedMotion ||
      mqReduce.matches ||
      typeof document.startViewTransition !== 'function'
    ) {
      setTheme(nextTheme);
      return;
    }

    let x = window.innerWidth / 2;
    let y = 32;
    if (event?.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      x = event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
      y = event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.style.setProperty('--vt-x', `${x.toFixed(1)}px`);
    root.style.setProperty('--vt-y', `${y.toFixed(1)}px`);
    root.style.setProperty('--vt-r', `${endRadius.toFixed(1)}px`);
    root.classList.add('en-transicion-tema');

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
      root.dataset.theme = nextTheme;
    });

    transition.finished.finally(() => {
      root.classList.remove('en-transicion-tema');
    });
  };

  return (
    <div className="lienzo">
      <EngravingDefs />
      <Header onPaper={onPaper} theme={theme} onToggleTheme={toggleTheme} page={page} />

      <main id="contenido">
        {page === 'equipo' ? (
          <EquipoPage />
        ) : (
          <>
            <ArtworkBanner />

            <div className="papel papel-pagina">
              <div className="papel-cuerpo">
                <ChapterRail activeId={activeId} />

                <div className="hojas">
                  <OverviewFrame />
                  <LaboratorioSection />
                  <ConsultoriaSection />
                  <MetodologiaSection />
                  <ContactoSection />
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      <Footer
        theme={theme}
        onToggleTheme={toggleTheme}
        reducedMotion={reducedMotion}
        onToggleMotion={() => setReducedMotion((prev) => !prev)}
        page={page}
      />
    </div>
  );
}
