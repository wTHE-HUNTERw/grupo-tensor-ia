export function ArtworkBanner({
  src = `${import.meta.env.BASE_URL}arte/atenas.jpg`,
  width = 1920,
  height = 876,
  objectPosition = '50% 74%',
  autor = 'Rafael',
  obra = 'La escuela de Atenas',
  detalle = ' (detalle)',
  anio = '1509–1511',
  mensaje = 'Platón señala hacia arriba, a las ideas; Aristóteles extiende la mano hacia el mundo. Caminan juntos, como nuestras dos ramas.',
}) {
  return (
    <>
      <div className="banda">
        <div className="banda-capa">
          <img
            src={src}
            alt=""
            width={width}
            height={height}
            style={{ objectPosition }}
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </div>

      {/* Borde de papel rasgado que se funde con var(--bg) en ambos temas */}
      <div className="borde" aria-hidden="true">
        <svg viewBox="0 0 1600 56" preserveAspectRatio="none">
          <path
            className="fibra-sombra"
            d="M0 32 L38 28 L76 34 L120 26 L168 29 L212 21 L260 15 L306 19 L355 24 L402 33 L448 39 L492 36 L544 31 L596 20 L645 14 L694 22 L742 26 L792 31 L844 25 L896 34 L946 30 L998 33 L1046 21 L1096 15 L1148 22 L1200 29 L1254 36 L1306 31 L1360 24 L1412 18 L1466 25 L1520 30 L1564 26 L1600 29"
          />
          <path
            className="papel-relleno"
            d="M0 32 L38 28 L76 34 L120 26 L168 29 L212 21 L260 15 L306 19 L355 24 L402 33 L448 39 L492 36 L544 31 L596 20 L645 14 L694 22 L742 26 L792 31 L844 25 L896 34 L946 30 L998 33 L1046 21 L1096 15 L1148 22 L1200 29 L1254 36 L1306 31 L1360 24 L1412 18 L1466 25 L1520 30 L1564 26 L1600 29 L1600 56 L0 56 Z"
          />
        </svg>
      </div>

      <p className="cedula">
        {autor}, <em>{obra}</em>
        {detalle}, {anio}. <span className="cedula-mensaje">{mensaje}</span>
      </p>
    </>
  );
}
