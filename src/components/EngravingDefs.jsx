export function EngravingDefs() {
  return (
    <svg className="gt-art-defs" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="hd" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth="0.7" opacity="0.28" />
        </pattern>
        <pattern id="hd2" width="4" height="4" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" strokeWidth="0.8" opacity="0.42" />
        </pattern>
      </defs>
    </svg>
  );
}

/**
 * Engraved caliper rule under "2 RAMAS" — replaces decorative gradient text
 * with an authentic calibrated measuring bar.
 */
export function CalibreRuleArt() {
  return (
    <svg
      viewBox="0 0 140 16"
      className="gt-art gt-calibre"
      style={{ width: '136px', marginTop: '6px' }}
      aria-hidden="true"
      focusable="false"
    >
      <line className="ink hair gt-calibre-base" x1="8" y1="8" x2="132" y2="8" />
      <line className="ink thin" x1="8" y1="3" x2="8" y2="13" />
      <line className="ink thin" x1="132" y1="3" x2="132" y2="13" />
      <line className="ink hair" x1="39" y1="5" x2="39" y2="11" />
      <line className="ink hair" x1="101" y1="5" x2="101" y2="11" />
      <polygon className="acc-fill gt-calibre-fiel" points="70,3 75,8 70,13 65,8" />
    </svg>
  );
}

/**
 * Optical Prism & Vector Lattice — represents Laboratorio (I+D).
 * Incident ray draws into the prism, refracts internally, and splits into
 * two output tensor rays; dashed coordinate ring rotates only while in view.
 */
export function LabPrismArt() {
  return (
    <svg
      viewBox="0 0 120 112"
      className="gt-art gt-prisma"
      data-loop
      style={{ width: 'min(172px, 48%)' }}
      aria-hidden="true"
      focusable="false"
    >
      <g>
        {/* Coordinate rings */}
        <circle className="ink hair" cx="60" cy="54" r="42" />
        <circle className="ink thin gt-prisma-orbita" cx="60" cy="54" r="30" strokeDasharray="3 3" />
        {/* Primary prism */}
        <polygon className="pf" points="60,18 94,80 26,80" />
        <polygon className="hatch" points="60,18 94,80 60,80" />
        {/* Incident & refracted tensor rays */}
        <line className="acc-stroke gt-rayo gt-rayo-in" pathLength="1" x1="10" y1="48" x2="43" y2="48" />
        <line className="ink thin gt-rayo gt-rayo-mid" pathLength="1" x1="43" y1="48" x2="78" y2="54" />
        <line className="acc-stroke gt-rayo gt-rayo-out1" pathLength="1" x1="78" y1="54" x2="110" y2="41" />
        <line className="ink thin gt-rayo gt-rayo-out2" pathLength="1" x1="78" y1="54" x2="110" y2="67" />
        {/* Vertex & emission nodes */}
        <circle className="acc-fill gt-prisma-nodo" cx="60" cy="18" r="2.5" />
        <circle className="acc-fill gt-prisma-pulso" cx="110" cy="41" r="2" />
        <rect className="pf" x="34" y="88" width="52" height="10" />
        <line className="ink hair" x1="40" y1="93" x2="80" y2="93" />
      </g>
    </svg>
  );
}

/**
 * Architectural Compass & Calibrated Axis — represents Consultoría.
 * Physically recalibrates its opening angle (`angle` in degrees) when the
 * visitor filters practice areas.
 */
export function ConsultancyCompassArt({ angle = 18 }) {
  return (
    <svg
      viewBox="0 0 120 112"
      className="gt-art gt-compas"
      style={{ width: 'min(172px, 48%)', '--compas-ang': `${angle}deg` }}
      aria-hidden="true"
      focusable="false"
    >
      <g>
        {/* Base measurement square */}
        <rect className="pf" x="22" y="24" width="76" height="68" />
        <rect className="hatch" x="60" y="24" width="38" height="68" />
        {/* Diagonal divider */}
        <line className="ink thin" x1="22" y1="92" x2="98" y2="24" />
        {/* Measurement arc */}
        <path className="acc-stroke gt-compas-arco" pathLength="1" d="M36 62a28 28 0 0 0 48 0" />
        {/* Articulated compass legs pivoting around (60, 14) */}
        <g className="gt-compas-pierna-izq">
          <line className="ink" x1="60" y1="14" x2="60" y2="88" />
          <circle className="acc-fill" cx="60" cy="88" r="1.5" />
        </g>
        <g className="gt-compas-pierna-der">
          <line className="ink" x1="60" y1="14" x2="60" y2="88" />
          <circle className="acc-fill" cx="60" cy="88" r="1.5" />
        </g>
        {/* Pivot crown */}
        <circle className="pf" cx="60" cy="14" r="5" />
        <circle className="acc-fill" cx="60" cy="14" r="2" />
        {/* Calibrated ruler ticks */}
        <line className="ink hair" x1="28" y1="98" x2="92" y2="98" />
        <line className="ink hair" x1="40" y1="95" x2="40" y2="101" />
        <line className="ink hair" x1="60" y1="95" x2="60" y2="101" />
        <line className="ink hair" x1="80" y1="95" x2="80" y2="101" />
      </g>
    </svg>
  );
}
