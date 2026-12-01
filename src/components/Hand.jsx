/**
 * Hand-drawn ink illustration of a hand pinching a bundle of strings.
 * Drawn in a local frame: wrist at (0, 0), pointing along +x, pinch point at PINCH.
 */
export const PINCH = { x: 191, y: -10 }

const ink = { fill: '#fbfaf6', stroke: '#111', strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' }
const line = { fill: 'none', stroke: '#111', strokeWidth: 1.5, strokeLinecap: 'round' }
const hatch = { fill: 'none', stroke: '#111', strokeWidth: 1.1, strokeLinecap: 'round', opacity: 0.75 }

export default function Hand() {
  return (
    <g className="hand">
      {/* sleeve */}
      <path d="M-260 -74 C-170 -70 -80 -66 4 -62 C12 -30 13 26 6 64 C-80 70 -170 76 -260 82 Z" fill="#141312" stroke="#111" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M-200 -40 C-150 -30 -110 -36 -60 -28 M-190 12 C-140 20 -96 8 -40 18 M-220 46 C-170 52 -120 44 -70 50" fill="none" stroke="#fbfaf6" strokeOpacity=".22" strokeWidth="1.4" strokeLinecap="round" />
      {/* cuff */}
      <path d="M2 -64 C12 -67 20 -64 26 -58 C33 -22 32 26 24 60 C16 66 8 66 3 64 C11 26 11 -26 2 -64 Z" {...ink} />
      <path d="M10 -40 C13 -14 13 14 10 40" {...line} strokeOpacity=".5" />
      {/* back of the hand + curled fingers */}
      <path d="M24 -54 C50 -62 82 -60 108 -48 C121 -42 129 -31 131 -19 C133 -5 129 9 119 18 C105 40 74 54 42 55 C33 55 27 53 22 51 C30 18 31 -22 24 -54 Z" {...ink} />
      <path d="M112 14 C131 13 138 34 121 41 C112 44 104 39 104 30" {...ink} />
      <path d="M99 32 C116 33 119 53 102 55 C93 56 87 50 88 42" {...ink} />
      <path d="M83 46 C96 49 95 65 80 64 C72 63 69 57 71 51" {...ink} />
      {/* index finger */}
      <path d="M104 -37 C131 -35 161 -27 186 -17 C197 -12 201 -4 195 2 C189 8 176 7 160 4 C144 1 132 -1 121 1" {...ink} />
      {/* thumb, meeting the index tip */}
      <path d="M57 -51 C77 -82 121 -86 151 -65 C169 -53 183 -37 191 -23 C195 -14 191 -7 182 -10 C170 -14 158 -28 140 -36 C120 -44 96 -47 77 -45" {...ink} />
      {/* nails, creases, shading */}
      <path d="M178 -29 C184 -25 188 -19 186 -14" {...line} />
      <path d="M187 -8 C191 -6 193 -2 191 1" {...line} />
      <path d="M121 -27 C125 -22 125 -16 122 -12" {...line} />
      <path d="M152 -22 C154 -17 154 -12 152 -8" {...line} />
      <path d="M96 -70 C104 -74 116 -74 126 -70" {...line} strokeOpacity=".55" />
      <path d="M40 38 l10 -9 M48 43 l10 -9 M57 47 l10 -9 M66 49 l9 -8" {...hatch} />
      <path d="M140 -6 l8 -7 M148 -3 l8 -7 M156 -1 l8 -6" {...hatch} />
      <path d="M120 -40 C114 -30 106 -24 94 -22" {...line} strokeOpacity=".45" />
      {/* highlight on the knuckles */}
      <path d="M62 -44 C78 -50 96 -50 110 -42" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".9" />
    </g>
  )
}
