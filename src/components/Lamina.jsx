/**
 * Lámina: obra de arte montada como en un museo, con cédula que explica
 * por qué está en esta sección. Se descubre con una cortina al entrar en
 * pantalla, responde con una luz suave de galería bajo el cursor sin mover
 * el contenedor exterior y se desplaza levemente con el scroll.
 */
function handleLoupeMove(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 100;
  const y = ((e.clientY - r.top) / r.height) * 100;
  el.style.setProperty('--lx', `${x.toFixed(1)}%`);
  el.style.setProperty('--ly', `${y.toFixed(1)}%`);
}

export function Lamina({
  src,
  alt,
  foco = '50% 50%',
  ratio = '16 / 7',
  obra,
  autor,
  anio,
  mensaje,
  cita,
  variante = 'ancha',
}) {
  if (variante === 'retrato') {
    return (
      <figure className="lamina lamina-retrato" data-reveal data-parallax>
        <div className="lamina-marco" style={{ aspectRatio: ratio }} onPointerMove={handleLoupeMove}>
          <div className="lamina-zoom">
            <img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: foco }} />
            <span className="lamina-luz" aria-hidden="true" />
          </div>
        </div>
        <figcaption className="lamina-texto">
          {cita && <p className="lamina-cita">{cita}</p>}
          <p className="lamina-ficha">
            <em>{obra}</em>, {autor}, {anio}
          </p>
          <p className="lamina-mensaje">{mensaje}</p>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="lamina" data-reveal data-parallax>
      <div className="lamina-marco" style={{ aspectRatio: ratio }} onPointerMove={handleLoupeMove}>
        <div className="lamina-zoom">
          <img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: foco }} />
          <span className="lamina-luz" aria-hidden="true" />
        </div>
      </div>
      <figcaption className="lamina-pie">
        <p className="lamina-ficha">
          <em>{obra}</em>, {autor}, {anio}
        </p>
        <p className="lamina-mensaje">{mensaje}</p>
      </figcaption>
    </figure>
  );
}

/**
 * La creación de Adán con convergencia de estuco difuminado: las manos se
 * acercan suavemente con el scroll sin dejar corte recto en el fresco, y un
 * puente geométrico tensorial enciende la chispa exacta entre ambos índices
 * (x ≈ 49.85%, y ≈ 62.6%).
 */
export function Chispa() {
  return (
    <figure className="lamina chispa-fig" data-reveal data-parallax>
      <div
        className="chispa"
        role="img"
        aria-label="Detalle de La creación de Adán: las manos de Adán y de Dios acercándose hasta encender un vínculo geométrico."
      >
        {/* Fondo base del fresco para evitar cualquier costura al separar las mitades */}
        <img className="chispa-base" src={`${import.meta.env.BASE_URL}arte/creacion-manos.jpg`} alt="" aria-hidden="true" loading="lazy" />
        <img className="chispa-mitad chispa-izq" src={`${import.meta.env.BASE_URL}arte/creacion-manos.jpg`} alt="" aria-hidden="true" loading="lazy" />
        <img className="chispa-mitad chispa-der" src={`${import.meta.env.BASE_URL}arte/creacion-manos.jpg`} alt="" aria-hidden="true" loading="lazy" />

        {/* Puente vectorial y chispa en las coordenadas exactas de las yemas (49.85%, 62.6%) */}
        <svg className="chispa-vector" viewBox="0 0 1014 409" preserveAspectRatio="none" aria-hidden="true">
          <circle className="chispa-anillo" cx="505.5" cy="256" r="24" />
          <circle className="chispa-anillo chispa-anillo-ext" cx="505.5" cy="256" r="42" />
          <line className="chispa-eje" x1="468" y1="258" x2="544" y2="254" />
          <polygon className="chispa-nodo" points="505.5,249 512.5,256 505.5,263 498.5,256" />
        </svg>
        <span className="chispa-luz" aria-hidden="true" />
      </div>
      <figcaption className="lamina-pie">
        <p className="lamina-ficha">
          <em>La creación de Adán</em> (detalle), Miguel Ángel, c. 1512
        </p>
        <p className="lamina-mensaje">
          Los dedos casi se tocan, pero no. En ese espacio empieza cada proyecto: alguien trae una idea y alguien sabe
          darle vida.
        </p>
      </figcaption>
    </figure>
  );
}
