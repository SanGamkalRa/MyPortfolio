/* Cartoon developer at a laptop. Pure SVG, animated with CSS classes in globals.css. */
export default function DevIllustration() {
  return (
    <svg
      className="art"
      viewBox="0 0 260 250"
      role="img"
      aria-label="Cartoon of a developer wearing headphones and typing on a laptop"
    >
      <circle cx="130" cy="125" r="108" fill="#111b30" />
      <circle
        className="art-orbit"
        cx="130"
        cy="125"
        r="118"
        fill="none"
        stroke="#2a3857"
        strokeWidth="1.5"
        strokeDasharray="3 7"
      />

      <g className="art-tw" stroke="#5eead4" strokeWidth="2" strokeLinecap="round">
        <path d="M44 36v10M39 41h10" />
      </g>
      <g
        className="art-tw"
        style={{ animationDelay: "-1.3s" }}
        stroke="#5eead4"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M222 96v10M217 101h10" />
      </g>

      <rect x="92" y="172" width="76" height="70" rx="26" fill="#0f766e" />
      <rect x="122" y="146" width="16" height="14" fill="#e0ad6b" />
      <circle cx="98" cy="126" r="6" fill="#f1c27d" />
      <circle cx="162" cy="126" r="6" fill="#f1c27d" />
      <circle cx="130" cy="122" r="32" fill="#f1c27d" />
      <path
        d="M98 118 Q98 84 130 84 Q162 84 162 118 Q150 100 130 100 Q108 100 98 118Z"
        fill="#1f2937"
      />
      <path
        d="M96 120 Q96 80 130 80 Q164 80 164 120"
        fill="none"
        stroke="#5eead4"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="88" y="116" width="12" height="22" rx="6" fill="#5eead4" />
      <rect x="160" y="116" width="12" height="22" rx="6" fill="#5eead4" />

      <g className="art-blink">
        <ellipse cx="118" cy="124" rx="2.5" ry="3.5" fill="#0b1220" />
        <ellipse cx="142" cy="124" rx="2.5" ry="3.5" fill="#0b1220" />
      </g>
      <circle cx="118" cy="124" r="9" fill="none" stroke="#0b1220" strokeWidth="2" />
      <circle cx="142" cy="124" r="9" fill="none" stroke="#0b1220" strokeWidth="2" />
      <line x1="127" y1="124" x2="133" y2="124" stroke="#0b1220" strokeWidth="2" />
      <path
        d="M120 140 Q130 148 140 140"
        fill="none"
        stroke="#7c3a1d"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <rect x="30" y="212" width="200" height="12" rx="5" fill="#1e293b" />
      <rect x="88" y="170" width="84" height="44" rx="6" fill="#cbd5e1" />
      <circle cx="130" cy="192" r="6" fill="#5eead4" />
      <rect x="80" y="210" width="100" height="5" rx="2.5" fill="#94a3b8" />
      <circle className="art-type" cx="92" cy="207" r="7" fill="#f1c27d" />
      <circle className="art-type art-type2" cx="168" cy="207" r="7" fill="#f1c27d" />

      <rect x="194" y="190" width="20" height="22" rx="4" fill="#f1f5f9" />
      <path d="M214 195q9 2 0 12" fill="none" stroke="#f1f5f9" strokeWidth="3" />
      <path className="art-steam" d="M200 184q-3-5 0-9" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <path className="art-steam art-steam2" d="M208 184q-3-5 0-9" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

      <rect x="40" y="194" width="18" height="18" rx="3" fill="#c0583a" />
      <g className="art-sway">
        <ellipse cx="49" cy="184" rx="5" ry="12" fill="#3d9a5a" />
        <ellipse cx="41" cy="188" rx="4" ry="10" fill="#3d9a5a" transform="rotate(-30 41 188)" />
        <ellipse cx="57" cy="188" rx="4" ry="10" fill="#3d9a5a" transform="rotate(30 57 188)" />
      </g>

      <g transform="translate(14,56)">
        <g className="art-float">
          <rect width="52" height="22" rx="11" fill="#61dafb" />
          <text x="26" y="15" textAnchor="middle" fontSize="11" fontWeight="500" fill="#0a2f3a">React</text>
        </g>
      </g>
      <g transform="translate(196,40)">
        <g className="art-float" style={{ animationDelay: "-1.4s" }}>
          <rect width="38" height="22" rx="11" fill="#3178c6" />
          <text x="19" y="15" textAnchor="middle" fontSize="11" fontWeight="500" fill="#ffffff">TS</text>
        </g>
      </g>
      <g transform="translate(200,150)">
        <g className="art-float" style={{ animationDelay: "-2.6s" }}>
          <rect width="48" height="22" rx="11" fill="#6cc24a" />
          <text x="24" y="15" textAnchor="middle" fontSize="11" fontWeight="500" fill="#12320a">Node</text>
        </g>
      </g>
    </svg>
  );
}
