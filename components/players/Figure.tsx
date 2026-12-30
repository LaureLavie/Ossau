import type { Visual } from '@/lib/types';

const INK = 'var(--color-ardoise)';

export function ClockFace() {
  return (
    <>
      <circle cx="100" cy="100" r="94" fill="white" stroke={INK} strokeWidth="3" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = ((i + 1) * Math.PI) / 6;
        return (
          <text key={i} x={100 + 76 * Math.sin(a)} y={100 - 76 * Math.cos(a)} textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="700" fill={INK}>
            {i + 1}
          </text>
        );
      })}
    </>
  );
}

export function Hands({ hour, minute }: { hour: number; minute: number }) {
  return (
    <>
      <line x1="100" y1="100" x2="100" y2="58" stroke="var(--color-terracotta)" strokeWidth="8" strokeLinecap="round" transform={`rotate(${(hour % 12) * 30 + minute / 2} 100 100)`} />
      <line x1="100" y1="100" x2="100" y2="36" stroke="var(--color-glacier)" strokeWidth="5" strokeLinecap="round" transform={`rotate(${minute * 6} 100 100)`} />
      <circle cx="100" cy="100" r="6" fill={INK} />
    </>
  );
}

export function Figure({ visual }: { visual: Visual }) {
  if (visual.type === 'emoji') return <p className="text-center text-6xl">{visual.value}</p>;
  return (
    <svg viewBox="0 0 200 200" className="mx-auto h-48 w-48" role="img" aria-label={visual.type === 'clock' ? 'Horloge' : 'Figure'}>
      {visual.type === 'clock' && (
        <>
          <ClockFace />
          <Hands hour={visual.hour} minute={visual.minute} />
        </>
      )}
      {visual.type === 'shape' && (
        <polygon
          points={Array.from({ length: visual.sides }, (_, i) => {
            const a = (i * 2 * Math.PI) / visual.sides + (visual.sides === 4 ? Math.PI / 4 : 0);
            return `${100 + 85 * Math.sin(a)},${100 - 85 * Math.cos(a)}`;
          }).join(' ')}
          fill="var(--color-parchemin)"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}
      {visual.type === 'fraction' &&
        Array.from({ length: visual.parts }, (_, i) => (
          <rect
            key={i}
            x={10 + (i * 180) / visual.parts}
            y="60"
            width={180 / visual.parts}
            height="80"
            fill={i < visual.filled ? 'var(--color-miel)' : 'white'}
            stroke={INK}
            strokeWidth="3"
          />
        ))}
      {visual.type === 'rect' && (
        <>
          <rect x={100 - visual.w * 9} y={100 - visual.h * 9} width={visual.w * 18} height={visual.h * 18} fill="var(--color-parchemin)" stroke={INK} strokeWidth="4" />
          <text x="100" y={92 - visual.h * 9} textAnchor="middle" fill={INK} fontWeight="700">{visual.w} cm</text>
          <text x={104 + visual.w * 9} y="104" fill={INK} fontWeight="700">{visual.h} cm</text>
        </>
      )}
    </svg>
  );
}
