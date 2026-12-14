/**
 * Lotling's mark: the mascot's helmet with its sprout, as on the app icon. A copy of the app's
 * src/components/brand-mark.tsx drawn with plain SVG; keep the two in step.
 */
const OUTLINE = '#15151A';
const VISOR = { top: '#11503A', bottom: '#03150E', glow: '#7DFFC0', reflect: '#3DFFA0' };

/**
 * `id` keeps the gradients apart when the mark appears more than once on a page. The sprout fills the
 * top quarter of the box, so the helmet sits below its middle: next to a word, move it up with
 * `className` (see the header and footer) so the helmet, not the box, lines up with the letters.
 */
export function HelmetMark({ size = 32, id = 'mark', className }: { size?: number; id?: string; className?: string }) {
  return (
    <svg width={(size * 79) / 93.5} height={size} viewBox="20.5 -10 79 93.5" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`${id}-helmet`} cx="38%" cy="26%" r="78%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#EEF0F6" />
          <stop offset="1" stopColor="#BFC2CF" />
        </radialGradient>
        <linearGradient id={`${id}-visor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={VISOR.top} />
          <stop offset="1" stopColor={VISOR.bottom} />
        </linearGradient>
        <radialGradient id={`${id}-eye`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={VISOR.glow} stopOpacity={0.55} />
          <stop offset="1" stopColor={VISOR.glow} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}-leaf`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1FAF66" />
          <stop offset="1" stopColor="#8BF5BF" />
        </linearGradient>
      </defs>

      <rect x={22} y={14} width={76} height={68} rx={33} fill={`url(#${id}-helmet)`} stroke={OUTLINE} strokeWidth={2.8} />
      <path d="M29.5 44 Q29.5 22 51 18.5" stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round" fill="none" />
      <circle cx={24.5} cy={50} r={2.6} fill="#D7D9E3" stroke={OUTLINE} strokeWidth={1.2} />
      <circle cx={95.5} cy={50} r={2.6} fill="#C9CBD6" stroke={OUTLINE} strokeWidth={1.2} />
      <rect x={31} y={26} width={58} height={44} rx={19} fill={`url(#${id}-visor)`} stroke="#0B0B0F" strokeWidth={1.8} />
      <path d="M72 66.3 Q81.5 64.5 84.5 56" stroke={VISOR.reflect} strokeOpacity={0.6} strokeWidth={2} strokeLinecap="round" fill="none" />
      <path d="M37.5 44 Q37.5 32 49 30" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={4} strokeLinecap="round" fill="none" />
      <circle cx={37.8} cy={49.5} r={1.9} fill="#FFFFFF" fillOpacity={0.42} />
      <path d="M76 30.5 L81.5 31.5" stroke="#FFFFFF" strokeOpacity={0.22} strokeWidth={2.4} strokeLinecap="round" />

      <ellipse cx={46.5} cy={49.5} rx={12} ry={11} fill={`url(#${id}-eye)`} />
      <ellipse cx={73.5} cy={49.5} rx={12} ry={11} fill={`url(#${id}-eye)`} />
      <rect x={43} y={43.5} width={7} height={12} rx={3.5} fill="#FFFFFF" />
      <rect x={70} y={43.5} width={7} height={12} rx={3.5} fill="#FFFFFF" />
      <circle cx={45} cy={45.5} r={1.3} fill="#121215" fillOpacity={0.55} />
      <circle cx={72} cy={45.5} r={1.3} fill="#121215" fillOpacity={0.55} />

      <g transform="translate(60 15) scale(1.3) translate(-60 -15)">
        <path d="M60 15 Q61 10 60 5" stroke={OUTLINE} strokeWidth={3.6} fill="none" strokeLinecap="round" />
        <path d="M60 15 Q61 10 60 5" stroke="#2DB872" strokeWidth={1.6} fill="none" strokeLinecap="round" />
        <Leaf id={id} x={60} y={7} length={11} angle={-158} />
        <Leaf id={id} x={60} y={6} length={14} angle={-24} />
      </g>
    </svg>
  );
}

function Leaf({ id, x, y, length, angle }: { id: string; x: number; y: number; length: number; angle: number }) {
  const w = length * 0.42;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path
        d={`M0 0 Q${length * 0.5} ${-w} ${length} 0 Q${length * 0.5} ${w} 0 0 Z`}
        fill={`url(#${id}-leaf)`}
        stroke={OUTLINE}
        strokeWidth={1.9}
        strokeLinejoin="round"
      />
      <path d={`M${length * 0.18} 0 L${length * 0.72} 0`} stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}
