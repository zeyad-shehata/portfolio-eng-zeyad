import React from 'react';

/**
 * Hand-inked monochrome comic-style developer character illustrations
 * with signature bright yellow sneakers (#FACC15), glasses, oversized streetwear,
 * and swaying circular pendant charm.
 */

export const OfficeChairSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Ground soft shadow */}
    <ellipse cx="110" cy="244" rx="66" ry="10" fill="#111318" opacity="0.14" />

    {/* 5-star caster legs */}
    <path
      d="M110 212 L52 232 M110 212 L84 238 M110 212 L136 238 M110 212 L168 232"
      stroke="#14171F"
      strokeWidth="7"
      strokeLinecap="round"
    />
    {/* Caster wheels */}
    <circle cx="48" cy="237" r="7" fill="#111318" stroke="#FFFFFF" strokeWidth="1.5" />
    <circle cx="82" cy="243" r="6.5" fill="#111318" stroke="#FFFFFF" strokeWidth="1.5" />
    <circle cx="138" cy="243" r="6.5" fill="#111318" stroke="#FFFFFF" strokeWidth="1.5" />
    <circle cx="172" cy="237" r="7" fill="#111318" stroke="#FFFFFF" strokeWidth="1.5" />

    {/* Pneumatic cylinder */}
    <rect x="102" y="168" width="16" height="48" rx="4" fill="#1F242E" stroke="#111318" strokeWidth="2.5" />
    <line x1="107" y1="174" x2="107" y2="210" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.35" />

    {/* Height adjustment lever */}
    <path d="M118 176 L146 181" stroke="#111318" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="143" y="177" width="12" height="7" rx="3" fill="#111318" />

    {/* Chair high backrest */}
    <path
      d="M66 50 C66 30, 154 30, 154 50 L160 144 C160 156, 150 162, 138 162 L82 162 C70 162, 60 156, 60 144 Z"
      fill="#1A1D24"
      stroke="#111318"
      strokeWidth="3.5"
    />
    {/* Mesh rib highlights on backrest */}
    <path
      d="M78 66 Q110 60 142 66 M76 88 Q110 82 144 88 M75 110 Q110 104 145 110 M75 132 Q110 126 145 132"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.22"
    />
    {/* Headrest pillow */}
    <rect
      x="80"
      y="20"
      width="60"
      height="24"
      rx="11"
      fill="#14171F"
      stroke="#111318"
      strokeWidth="3"
    />
    <path d="M92 28 Q110 25 128 28" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />

    {/* Seat cushion */}
    <path
      d="M52 154 C52 144, 168 144, 168 154 L164 170 C162 175, 58 175, 56 170 Z"
      fill="#111318"
      stroke="#111318"
      strokeWidth="3"
    />
    <path d="M64 156 Q110 150 156 156" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.25" />

    {/* Armrests */}
    <path
      d="M58 156 L46 156 C40 156, 38 150, 38 144 L38 118 L66 118"
      stroke="#111318"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M162 156 L174 156 C180 156, 182 150, 182 144 L182 118 L154 118"
      stroke="#111318"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <rect x="31" y="112" width="38" height="10" rx="5" fill="#1F242E" stroke="#111318" strokeWidth="2.5" />
    <rect x="151" y="112" width="38" height="10" rx="5" fill="#1F242E" stroke="#111318" strokeWidth="2.5" />
  </svg>
);

export const CharacterSeatedSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Illustrated developer seated in office chair"
  >
    {/* Oversized streetwear hoodie torso */}
    <path
      d="M74 96 C66 104, 62 134, 66 158 L154 158 C158 134, 154 104, 146 96 C135 88, 85 88, 74 96 Z"
      fill="#14161D"
      stroke="#111318"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Crisp ink folds on hoodie */}
    <path
      d="M90 108 C94 124, 92 140, 88 152 M130 108 C126 124, 128 140, 132 152 M96 138 Q110 144 124 138"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.32"
    />
    {/* Hoodie hood collar + white drawstrings */}
    <path
      d="M88 92 Q110 106 132 92"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      opacity="0.5"
    />
    <path d="M102 100 L100 124 M118 100 L120 122" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />

    {/* Left relaxed arm resting on armrest */}
    <path
      d="M76 102 C56 112, 46 126, 52 140 C58 148, 72 146, 80 140"
      fill="#14161D"
      stroke="#111318"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Left hand */}
    <circle cx="52" cy="138" r="8" fill="#F8FAFC" stroke="#111318" strokeWidth="2.8" />

    {/* Right arm raised slightly holding dangling charm */}
    <path
      d="M144 102 C164 110, 174 122, 168 134 C164 142, 152 140, 144 134"
      fill="#14161D"
      stroke="#111318"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="171" cy="130" r="8" fill="#F8FAFC" stroke="#111318" strokeWidth="2.8" />

    {/* Swaying circular pendant / charm */}
    <g className="animate-charm-sway" style={{ transformOrigin: '172px 134px' }}>
      <path d="M172 134 Q175 154 172 174" stroke="#111318" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="172" cy="182" r="9" fill="#FFFFFF" stroke="#111318" strokeWidth="2.8" />
      <circle cx="172" cy="182" r="3.5" fill="#FACC15" stroke="#111318" strokeWidth="1.5" />
    </g>

    {/* Baggy black cargo pants (seated legs bent forward) */}
    {/* Left leg */}
    <path
      d="M72 152 C68 168, 74 182, 82 204 L104 202 C102 184, 102 168, 106 156 Z"
      fill="#191D26"
      stroke="#111318"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Right leg (casually crossed/angled) */}
    <path
      d="M112 154 C122 170, 134 184, 140 202 L118 206 C112 186, 106 172, 104 158 Z"
      fill="#14161D"
      stroke="#111318"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* White pants crease highlights */}
    <path d="M84 166 L90 194 M122 166 L130 192" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.28" strokeLinecap="round" />

    {/* Signature Bright Yellow Sneakers! */}
    {/* Left sneaker */}
    <g>
      <path
        d="M78 202 L105 200 L110 216 C110 220, 104 222, 92 222 L72 222 C66 222, 66 214, 72 209 Z"
        fill="#FACC15"
        stroke="#111318"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M68 218 L109 218" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M68 221 L109 221" stroke="#111318" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M84 208 L92 207 M82 212 L90 211" stroke="#111318" strokeWidth="1.8" strokeLinecap="round" />
    </g>
    {/* Right sneaker */}
    <g>
      <path
        d="M118 203 L144 199 L154 214 C156 218, 150 222, 138 222 L119 222 C114 222, 114 214, 118 203 Z"
        fill="#FACC15"
        stroke="#111318"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M116 218 L153 218" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M116 221 L153 221" stroke="#111318" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M128 207 L137 206 M130 211 L139 210" stroke="#111318" strokeWidth="1.8" strokeLinecap="round" />
    </g>

    {/* Neck & Head */}
    <rect x="103" y="80" width="14" height="15" rx="4" fill="#F8FAFC" stroke="#111318" strokeWidth="2.8" />
    <ellipse cx="110" cy="64" rx="22" ry="24" fill="#F8FAFC" stroke="#111318" strokeWidth="3.2" />

    {/* Stylish Messy Dark Comic Hair */}
    <path
      d="M86 60 C84 36, 102 28, 118 32 C132 34, 138 46, 134 62 C130 52, 122 46, 114 50 C106 44, 96 48, 86 60 Z"
      fill="#111318"
      stroke="#111318"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path d="M96 42 Q108 35 122 40" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
    {/* Stray hair tuft */}
    <path d="M108 32 C112 24, 120 26, 118 33" stroke="#111318" strokeWidth="3" strokeLinecap="round" />

    {/* Iconic Rectangular Glasses */}
    <rect x="92" y="59" width="15" height="11" rx="3" fill="#FFFFFF" stroke="#111318" strokeWidth="2.6" />
    <rect x="113" y="59" width="15" height="11" rx="3" fill="#FFFFFF" stroke="#111318" strokeWidth="2.6" />
    <line x1="107" y1="64" x2="113" y2="64" stroke="#111318" strokeWidth="2.5" />
    {/* Eyes behind glasses */}
    <circle cx="100" cy="64.5" r="2.2" fill="#111318" />
    <circle cx="120" cy="64.5" r="2.2" fill="#111318" />
    {/* Glasses sheen */}
    <line x1="95" y1="62" x2="98" y2="65" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    <line x1="116" y1="62" x2="119" y2="65" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

    {/* Confident subtle smirk */}
    <path d="M104 76 Q110 80 116 75" stroke="#111318" strokeWidth="2.3" strokeLinecap="round" />
  </svg>
);

export const CharacterFreefallSvg: React.FC<{ className?: string; speedIntensity?: number }> = ({
  className = '',
  speedIntensity = 0.4,
}) => (
  <svg
    viewBox="0 0 220 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Developer free-falling through the sky"
  >
    {/* Dynamic anime wind streaks */}
    <g opacity={Math.min(1, 0.35 + speedIntensity * 0.65)} stroke="#111318" strokeLinecap="round">
      <line x1="36" y1="22" x2="36" y2="74" strokeWidth="2" opacity="0.35" />
      <line x1="186" y1="30" x2="186" y2="88" strokeWidth="2" opacity="0.35" />
      <line x1="56" y1="150" x2="56" y2="196" strokeWidth="1.6" opacity="0.25" />
      <line x1="176" y1="138" x2="176" y2="180" strokeWidth="1.6" opacity="0.25" />
    </g>

    {/* Dangling charm streaming upward in the wind! */}
    <g>
      <path d="M168 88 C178 68, 174 48, 182 32" stroke="#111318" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="184" cy="26" r="8.5" fill="#FFFFFF" stroke="#111318" strokeWidth="2.6" />
      <circle cx="184" cy="26" r="3.2" fill="#FACC15" stroke="#111318" strokeWidth="1.4" />
    </g>

    {/* Left arm flung upward for balance */}
    <path
      d="M84 112 C62 94, 48 80, 42 64 C48 56, 58 60, 66 72 C74 84, 82 94, 92 102"
      fill="#14161D"
      stroke="#111318"
      strokeWidth="3.4"
      strokeLinejoin="round"
    />
    <circle cx="44" cy="60" r="8" fill="#F8FAFC" stroke="#111318" strokeWidth="2.8" />

    {/* Right arm flung out holding charm */}
    <path
      d="M136 112 C156 102, 168 96, 172 86 C168 78, 158 80, 148 88 L132 100"
      fill="#14161D"
      stroke="#111318"
      strokeWidth="3.4"
      strokeLinejoin="round"
    />
    <circle cx="172" cy="86" r="8" fill="#F8FAFC" stroke="#111318" strokeWidth="2.8" />

    {/* Billowing oversized hoodie torso (flared up from wind) */}
    <path
      d="M78 100 C70 116, 62 138, 60 156 C82 148, 138 148, 160 156 C158 136, 150 114, 142 100 C130 92, 90 92, 78 100 Z"
      fill="#14161D"
      stroke="#111318"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Hoodie wind creases */}
    <path
      d="M84 114 C80 130, 76 140, 72 148 M136 114 C140 130, 144 140, 148 148 M96 106 L94 128 M124 106 L126 126"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.35"
    />

    {/* Floating drawstrings blowing up */}
    <path d="M102 98 C96 86, 94 78, 90 72 M118 98 C126 88, 130 80, 134 74" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

    {/* Baggy pants dangling mid-air */}
    {/* Left leg kicked slightly forward */}
    <path
      d="M80 150 C74 174, 68 194, 76 214 L98 210 C96 190, 100 172, 106 154 Z"
      fill="#191D26"
      stroke="#111318"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Right leg bent slightly behind */}
    <path
      d="M114 152 C126 172, 142 184, 138 206 L116 204 C118 186, 110 172, 106 154 Z"
      fill="#14161D"
      stroke="#111318"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path d="M84 166 L82 198 M122 168 L128 194" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.28" strokeLinecap="round" />

    {/* Bright Yellow Sneakers dangling dynamically */}
    {/* Left sneaker */}
    <g transform="rotate(14 86 218)">
      <path
        d="M74 210 L101 208 L108 224 C108 228, 102 230, 90 230 L70 230 C64 230, 64 222, 70 217 Z"
        fill="#FACC15"
        stroke="#111318"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M67 226 L106 226" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M67 229 L106 229" stroke="#111318" strokeWidth="2.4" strokeLinecap="round" />
    </g>
    {/* Right sneaker */}
    <g transform="rotate(-18 130 212)">
      <path
        d="M116 204 L142 200 L150 216 C152 220, 146 223, 134 223 L116 223 C111 223, 111 215, 116 204 Z"
        fill="#FACC15"
        stroke="#111318"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M113 219 L149 219" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M113 222 L149 222" stroke="#111318" strokeWidth="2.4" strokeLinecap="round" />
    </g>

    {/* Head with wind-swept hair */}
    <rect x="103" y="84" width="14" height="14" rx="4" fill="#F8FAFC" stroke="#111318" strokeWidth="2.8" />
    <ellipse cx="110" cy="68" rx="22" ry="23" fill="#F8FAFC" stroke="#111318" strokeWidth="3.2" />

    {/* Windblown comic hair spiking upward */}
    <path
      d="M86 62 C82 38, 96 24, 112 24 C128 24, 140 38, 134 62 C128 50, 120 46, 112 49 C104 44, 94 49, 86 62 Z"
      fill="#111318"
      stroke="#111318"
      strokeWidth="2.5"
    />
    <path d="M98 28 C94 18, 102 14, 106 24 M114 24 C118 14, 126 16, 122 28" stroke="#111318" strokeWidth="3" strokeLinecap="round" />
    <path d="M96 42 Q110 34 124 40" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />

    {/* Glasses */}
    <rect x="92" y="63" width="15" height="11" rx="3" fill="#FFFFFF" stroke="#111318" strokeWidth="2.6" />
    <rect x="113" y="63" width="15" height="11" rx="3" fill="#FFFFFF" stroke="#111318" strokeWidth="2.6" />
    <line x1="107" y1="68" x2="113" y2="68" stroke="#111318" strokeWidth="2.5" />
    <circle cx="100" cy="69" r="2.3" fill="#111318" />
    <circle cx="120" cy="69" r="2.3" fill="#111318" />
    {/* Surprised/chill "O" or grin while falling */}
    <path d="M105 80 Q110 83 115 79" stroke="#111318" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const CharacterTumbleSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Developer tumbling upside-down mid-air"
  >
    {/* Curved motion arcs */}
    <path d="M32 96 C26 124, 34 156, 52 174" stroke="#111318" strokeWidth="2" strokeDasharray="5 5" opacity="0.3" strokeLinecap="round" />
    <path d="M188 76 C196 106, 188 142, 170 162" stroke="#111318" strokeWidth="2" strokeDasharray="5 5" opacity="0.3" strokeLinecap="round" />

    {/* Upside-down acrobatic pose */}
    <g transform="rotate(155 110 130)">
      {/* Charm trailing */}
      <path d="M166 90 C178 72, 182 54, 174 36" stroke="#111318" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="172" cy="30" r="8" fill="#FFFFFF" stroke="#111318" strokeWidth="2.5" />
      <circle cx="172" cy="30" r="3" fill="#FACC15" stroke="#111318" strokeWidth="1.4" />

      {/* Arms out */}
      <path d="M84 110 C60 98, 44 88, 38 74 C44 66, 56 70, 68 82 L90 100" fill="#14161D" stroke="#111318" strokeWidth="3.4" strokeLinejoin="round" />
      <circle cx="40" cy="70" r="8" fill="#F8FAFC" stroke="#111318" strokeWidth="2.8" />

      <path d="M136 112 C158 102, 170 96, 172 86 C166 78, 154 82, 144 90 L130 102" fill="#14161D" stroke="#111318" strokeWidth="3.4" strokeLinejoin="round" />
      <circle cx="172" cy="86" r="8" fill="#F8FAFC" stroke="#111318" strokeWidth="2.8" />

      {/* Hoodie */}
      <path d="M78 100 C70 116, 66 138, 66 156 L154 156 C154 138, 150 116, 142 100 C130 92, 90 92, 78 100 Z" fill="#14161D" stroke="#111318" strokeWidth="3.5" />
      <path d="M90 112 L86 146 M130 112 L134 146" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.32" strokeLinecap="round" />

      {/* Tucked acrobatic legs */}
      <path d="M80 152 C70 176, 76 196, 94 206 L108 194 C98 182, 98 168, 104 154 Z" fill="#191D26" stroke="#111318" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M114 152 C130 170, 146 186, 134 212 L114 206 C122 188, 114 174, 106 154 Z" fill="#14161D" stroke="#111318" strokeWidth="3.5" strokeLinejoin="round" />

      {/* Bright Yellow Sneakers */}
      <g transform="rotate(-24 100 206)">
        <path d="M84 198 L112 196 L118 212 C118 216, 112 218, 100 218 L80 218 C75 218, 75 210, 84 198 Z" fill="#FACC15" stroke="#111318" strokeWidth="3" />
        <path d="M78 214 L116 214" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <g transform="rotate(18 128 216)">
        <path d="M112 208 L138 204 L146 220 C148 224, 142 226, 130 226 L112 226 C107 226, 107 218, 112 208 Z" fill="#FACC15" stroke="#111318" strokeWidth="3" />
        <path d="M110 222 L145 222" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* Head */}
      <rect x="103" y="84" width="14" height="14" rx="4" fill="#F8FAFC" stroke="#111318" strokeWidth="2.8" />
      <ellipse cx="110" cy="68" rx="22" ry="23" fill="#F8FAFC" stroke="#111318" strokeWidth="3.2" />
      <path d="M86 62 C82 38, 98 26, 114 26 C130 26, 140 40, 134 62 C128 50, 120 46, 112 49 C104 44, 94 49, 86 62 Z" fill="#111318" stroke="#111318" strokeWidth="2.5" />
      <rect x="92" y="63" width="15" height="11" rx="3" fill="#FFFFFF" stroke="#111318" strokeWidth="2.6" />
      <rect x="113" y="63" width="15" height="11" rx="3" fill="#FFFFFF" stroke="#111318" strokeWidth="2.6" />
      <line x1="107" y1="68" x2="113" y2="68" stroke="#111318" strokeWidth="2.5" />
      <circle cx="100" cy="68.5" r="2.2" fill="#111318" />
      <circle cx="120" cy="68.5" r="2.2" fill="#111318" />
      <path d="M104 79 Q110 84 116 79" stroke="#111318" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  </svg>
);

export const CharacterLandedSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 230"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Developer crouched on red landing pad in superhero landing pose"
  >
    {/* Subtle red glow beneath landing pad */}
    <ellipse cx="140" cy="204" rx="112" ry="18" fill="#DC2626" opacity="0.28" />

    {/* Crimson-Red Landing Pad / Board */}
    <path
      d="M36 196 L244 196 C250 196, 252 204, 244 206 L36 206 C28 206, 30 196, 36 196 Z"
      fill="#DC2626"
      stroke="#7F1D1D"
      strokeWidth="2.5"
    />
    <line x1="56" y1="199" x2="224" y2="199" stroke="#FCA5A5" strokeWidth="2" opacity="0.55" strokeLinecap="round" />

    {/* Impact dust puffs */}
    <path
      d="M52 192 C44 184, 54 176, 62 184 M226 192 C234 184, 224 176, 216 184"
      stroke="#CBD5E1"
      strokeWidth="2.2"
      strokeLinecap="round"
      opacity="0.55"
    />

    {/* Back leg stretched out to the left */}
    <path
      d="M124 142 C100 154, 80 170, 72 186 L92 190 C104 176, 120 166, 138 158 Z"
      fill="#14171F"
      stroke="#0B0D12"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Front bent knee planted right */}
    <path
      d="M150 132 C178 134, 198 152, 194 184 L170 184 C172 166, 162 156, 142 152 Z"
      fill="#1B202B"
      stroke="#0B0D12"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Crisp white ink highlights on crouched pants (visible against dark sky!) */}
    <path d="M90 176 L124 154 M168 144 C180 152, 184 166, 182 178" stroke="#FFFFFF" strokeWidth="2" opacity="0.45" strokeLinecap="round" />

    {/* Bright Yellow Sneakers firmly planted on crimson pad */}
    {/* Back left sneaker */}
    <g>
      <path
        d="M66 178 L94 180 L98 193 C98 196, 92 197, 78 197 L60 197 C55 197, 56 188, 66 178 Z"
        fill="#FACC15"
        stroke="#0B0D12"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M58 194 L96 194" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
    </g>
    {/* Front right sneaker */}
    <g>
      <path
        d="M168 178 L196 178 L208 191 C210 195, 204 197, 190 197 L168 197 C163 197, 163 188, 168 178 Z"
        fill="#FACC15"
        stroke="#0B0D12"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M166 194 L206 194" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
    </g>

    {/* Torso crouched forward dynamically */}
    <path
      d="M114 96 C128 84, 160 88, 174 108 C182 120, 176 140, 162 146 L118 146 C106 138, 102 110, 114 96 Z"
      fill="#111318"
      stroke="#FFFFFF"
      strokeWidth="1.6"
      strokeOpacity="0.32"
    />
    <path
      d="M114 96 C128 84, 160 88, 174 108 C182 120, 176 140, 162 146 L118 146 C106 138, 102 110, 114 96 Z"
      fill="none"
      stroke="#0B0D12"
      strokeWidth="3.2"
    />
    {/* Crisp white ink folds */}
    <path d="M126 106 C138 116, 152 126, 162 134 M120 124 L148 134" stroke="#FFFFFF" strokeWidth="2" opacity="0.4" strokeLinecap="round" />

    {/* Grounded superhero hand planted straight onto the pad! */}
    <path
      d="M148 118 L142 186 L128 186 L132 118 Z"
      fill="#14171F"
      stroke="#0B0D12"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path d="M124 188 C124 182, 146 182, 146 188 L146 195 L124 195 Z" fill="#F8FAFC" stroke="#0B0D12" strokeWidth="2.8" />

    {/* Left arm angled out behind holding swaying charm */}
    <path
      d="M116 104 C98 110, 84 120, 78 132 L90 138 C98 128, 108 122, 120 118"
      fill="#14171F"
      stroke="#0B0D12"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <circle cx="80" cy="134" r="7.5" fill="#F8FAFC" stroke="#0B0D12" strokeWidth="2.6" />
    {/* Dangling charm gently swaying */}
    <g className="animate-charm-sway" style={{ transformOrigin: '78px 138px' }}>
      <path d="M78 138 L76 164" stroke="#E2E8F0" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="76" cy="171" r="7.5" fill="#FFFFFF" stroke="#0B0D12" strokeWidth="2.4" />
      <circle cx="76" cy="171" r="3" fill="#FACC15" />
    </g>

    {/* Head looking forward with cool confidence */}
    <ellipse cx="148" cy="78" rx="21" ry="22" fill="#F8FAFC" stroke="#0B0D12" strokeWidth="3.2" />
    {/* Messy dark hair with crisp rim-light for dark night sky */}
    <path
      d="M126 74 C124 50, 140 40, 156 42 C170 44, 176 58, 170 76 C164 64, 156 58, 148 62 C140 56, 132 62, 126 74 Z"
      fill="#0F1218"
      stroke="#FFFFFF"
      strokeWidth="1.4"
      strokeOpacity="0.45"
    />
    <path d="M138 52 Q150 46 164 52" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.5" strokeLinecap="round" />

    {/* Iconic glasses */}
    <rect x="131" y="74" width="14" height="10" rx="2.5" fill="#FFFFFF" stroke="#0B0D12" strokeWidth="2.5" />
    <rect x="151" y="74" width="14" height="10" rx="2.5" fill="#FFFFFF" stroke="#0B0D12" strokeWidth="2.5" />
    <line x1="145" y1="79" x2="151" y2="79" stroke="#0B0D12" strokeWidth="2.4" />
    <circle cx="139" cy="79" r="2.1" fill="#0B0D12" />
    <circle cx="159" cy="79" r="2.1" fill="#0B0D12" />
    <path d="M143 90 Q149 93 155 89" stroke="#0B0D12" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

/** Tiny white illustrated pigeon perched on the night-sky footer divider line */
export const PigeonSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Tiny legs perched on line */}
    <path d="M28 44 L26 53 M35 44 L36 53 M23 53 L30 53 M33 53 L40 53" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
    {/* White body */}
    <path
      d="M16 34 C14 22, 26 16, 36 22 C44 16, 48 12, 46 22 C48 30, 42 44, 28 45 C18 46, 12 40, 10 35 Z"
      fill="#FFFFFF"
      stroke="#0F172A"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Head */}
    <circle cx="43" cy="17" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
    {/* Eye & beak */}
    <circle cx="45.5" cy="15.5" r="1.5" fill="#0F172A" />
    <path d="M50 17 L56 18.5 L50 20.5 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.2" strokeLinejoin="round" />
    {/* Wing detail */}
    <path d="M22 32 C28 28, 35 29, 38 35 C33 38, 25 38, 22 32 Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.5" />
    {/* Tail */}
    <path d="M12 36 L4 41 L8 31 Z" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

/** Floating hand-drawn microchip sketch (About section left) */
export const MicrochipSketchSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <g stroke="#111318" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Pins */}
      <path d="M32 14 V24 M48 14 V24 M64 14 V24" />
      <path d="M32 72 V82 M48 72 V82 M64 72 V82" />
      <path d="M14 32 H24 M14 48 H24 M14 64 H24" />
      <path d="M72 32 H82 M72 48 H82 M72 64 H82" />
      {/* Outer chip */}
      <rect x="24" y="24" width="48" height="48" rx="9" fill="#FFFFFF" />
      {/* Inner core */}
      <rect x="35" y="35" width="26" height="26" rx="4" fill="#FACC15" fillOpacity="0.28" />
      <circle cx="48" cy="48" r="4" fill="#111318" />
    </g>
  </svg>
);

/** Floating retro code window sketch (About section right) */
export const RetroWindowSketchSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 112 88" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <rect x="8" y="10" width="96" height="68" rx="10" fill="#FFFFFF" stroke="#111318" strokeWidth="2.5" />
    <line x1="8" y1="28" x2="104" y2="28" stroke="#111318" strokeWidth="2.2" />
    <circle cx="20" cy="19" r="3" fill="#EF4444" />
    <circle cx="31" cy="19" r="3" fill="#FACC15" />
    <circle cx="42" cy="19" r="3" fill="#22C55E" />
    <path d="M22 42 L32 49 L22 56" stroke="#111318" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="40" y1="49" x2="72" y2="49" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="22" y1="64" x2="58" y2="64" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

/** Paper airplane traveling along the Experience S-curve */
export const PaperAirplaneSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path
      d="M6 23 L42 8 L29 41 L21 29 L6 23 Z"
      fill="#FFFFFF"
      stroke="#111318"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path d="M42 8 L21 29 L23 38 L28 32" stroke="#111318" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

/** Clean crisp WhatsApp SVG icon */
export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42ZM12.07 21.8h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.47-4.44 9.88-9.91 9.88Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);
