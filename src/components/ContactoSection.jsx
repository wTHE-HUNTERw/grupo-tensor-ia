import { useState } from 'react';
import { Chispa } from './Lamina';

const WEB3FORMS_ACCESS_KEY = '3223ff74-83ad-4413-b86f-38d7e3dc06c1';

const BRANCH_OPTIONS = [
  {
    id: 'consultoria',
    title: 'Consultoría · Proyectos Empresariales',
    desc: 'Diagnósticos, RAG, automatización con agentes o gobierno de IA en producción.',
    badge: 'Mesa de Ingeniería · Respuesta en 24 h',
    placeholder: 'Ej. Necesitamos conectar nuestro repositorio documental a un buscador RAG con trazabilidad y control de accesos...',
  },
  {
    id: 'laboratorio',
    title: 'Laboratorio · I+D y Alianzas',
    desc: 'Investigación conjunta, benchmarks sectoriales, prototipos de frontera o talento.',
    badge: 'Mesa de Investigación · Ciclos experimentales',
    placeholder: 'Ej. Buscamos evaluar agentes verificables sobre datos clínicos o colaborar en un benchmark abierto...',
  },
  {
    id: 'general',
    title: 'Conversación General',
    desc: 'Exploración inicial para definir qué rama se adapta mejor a tu iniciativa.',
    badge: 'Orientación Técnica Directa',
    placeholder: 'Describe brevemente tu contexto actual y qué decisión tecnológica estás evaluando...',
  },
];

export function ContactoSection() {
  const [branch, setBranch] = useState('consultoria');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [organizacion, setOrganizacion] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const activeBranch = BRANCH_OPTIONS.find((b) => b.id === branch) ?? BRANCH_OPTIONS[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (botcheck) return;

    if (!nombre.trim() || !correo.trim() || !mensaje.trim()) {
      setError('Por favor completa tu nombre, correo electrónico y una breve descripción.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      setError('Ingresa un correo electrónico válido para poder responderte.');
      return;
    }

    setError('');
    setSending(true);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nueva solicitud (${activeBranch.title}) — ${nombre.trim()}`,
          from_name: 'Grupo Tensor IA · Sitio Web',
          replyto: correo.trim(),
          rama: activeBranch.title,
          nombre: nombre.trim(),
          correo: correo.trim(),
          organizacion: organizacion.trim() || 'No especificada',
          mensaje: mensaje.trim(),
          botcheck: false,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setError('No pudimos enviar tu solicitud en este momento. Intenta nuevamente en unos segundos.');
        return;
      }

      setSubmitted({
        branch: activeBranch.title,
        nombre: nombre.trim(),
        correo: correo.trim(),
      });
      setMensaje('');
    } catch {
      setError('No pudimos conectar con el servicio de envío. Verifica tu conexión e intenta de nuevo.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="sec-bloque" id="contacto" aria-labelledby="t-contacto">
      <div className="sec-cabeza" data-reveal>
        <div>
          <span className="gt-orn" aria-hidden="true" />
          <h2 className="subtitular" id="t-contacto">
            <span className="gt-ini">H</span>ablemos
          </h2>
        </div>
        <p className="sec-cabeza-desc">
          Cuéntanos qué estás construyendo o investigando y te respondemos con una propuesta concreta de primer paso.
        </p>
      </div>

      <Chispa />

      <div className="gt-frame" id="contacto-marco" data-reveal>
        <span className="gt-c" aria-hidden="true" />
        <div className="gt-frame-in frame-pad">
          <div className="contacto-grid">
            <div>
              <span className="gt-tag is-accent">Primer contacto</span>
              <h3
                style={{
                  margin: '16px 0 0',
                  fontSize: '1.55rem',
                  lineHeight: 1.15,
                  fontWeight: 500,
                  color: 'var(--ink)',
                }}
              >
                Elige la rama indicada
              </h3>
              <p style={{ margin: '10px 0 0', color: 'var(--ink-muted)', fontSize: '0.96rem' }}>
                Canalizamos cada mensaje directamente al equipo técnico correspondiente.
              </p>

              <div className="rama-selector" role="group" aria-label="Rama de interés">
                {BRANCH_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="rama-opcion"
                    aria-pressed={branch === opt.id}
                    onClick={() => setBranch(opt.id)}
                  >
                    <span className="rama-opcion-in">
                      <span className="rama-fiel" aria-hidden="true" />
                      <strong>{opt.title}</strong>
                      <span>{opt.desc}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              {submitted ? (
                <div className="gt-confirmacion" role="status" aria-live="polite">
                  <span className="gt-tag is-accent">Solicitud enviada</span>
                  <h4 style={{ margin: '14px 0 6px', fontSize: '1.4rem', fontWeight: 500, color: 'var(--ink)' }}>
                    Gracias, {submitted.nombre}
                  </h4>
                  <p style={{ margin: 0, color: 'var(--ink-muted)' }}>
                    Recibimos tu solicitud para <strong>{submitted.branch}</strong>. Nuestro equipo te responderá al correo{' '}
                    <strong>{submitted.correo}</strong> con una propuesta de primer paso.
                  </p>
                  <button
                    type="button"
                    className="boton boton-secundario"
                    style={{ marginTop: 18 }}
                    onClick={() => {
                      setSubmitted(null);
                    }}
                  >
                    <span className="boton-txt">Enviar otra consulta</span>
                  </button>
                </div>
              ) : (
                <form className="gt-form" onSubmit={handleSubmit} noValidate>
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ display: 'none' }}
                  />
                  <div className="gt-mesa-destino">
                    <span className="gt-mesa-punto" aria-hidden="true" />
                    <span>{activeBranch.badge}</span>
                  </div>

                  <div className="gt-campo">
                    <label htmlFor="gt-nombre">Nombre completo</label>
                    <input
                      id="gt-nombre"
                      type="text"
                      placeholder="Dra. Sofía Ramírez"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      required
                    />
                  </div>

                  <div className="gt-campo">
                    <label htmlFor="gt-correo">Correo electrónico</label>
                    <input
                      id="gt-correo"
                      type="email"
                      placeholder="sofia@empresa.mx"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      required
                    />
                  </div>

                  <div className="gt-campo">
                    <label htmlFor="gt-org">Organización o proyecto (opcional)</label>
                    <input
                      id="gt-org"
                      type="text"
                      placeholder="Nombre de tu empresa, instituto o startup"
                      value={organizacion}
                      onChange={(e) => setOrganizacion(e.target.value)}
                    />
                  </div>

                  <div className="gt-campo">
                    <label htmlFor="gt-mensaje">Objetivo o reto técnico</label>
                    <textarea
                      id="gt-mensaje"
                      rows={4}
                      placeholder={activeBranch.placeholder}
                      value={mensaje}
                      onChange={(e) => setMensaje(e.target.value)}
                      required
                    />
                  </div>

                  {error && (
                    <p className="gt-error" role="alert">
                      {error}
                    </p>
                  )}

                  <div>
                    <button type="submit" className="boton" disabled={sending}>
                      <span className="boton-txt">{sending ? 'Enviando solicitud…' : 'Enviar consulta'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
