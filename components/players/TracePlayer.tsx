'use client';

import { RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { PlayerProps } from './types';

type Point = { x: number; y: number };

/**
 * Le doigt doit suivre le trait dans l'ordre : on n'avance que vers les points
 * juste devant soi. Sortir du trait ou lever le doigt ne fait rien perdre.
 */
export function TracePlayer({ exercise, done, onAnswer }: PlayerProps<'trace'>) {
  const svg = useRef<SVGSVGElement>(null);
  const guides = useRef<(SVGPathElement | null)[]>([]);
  const points = useRef<Point[][]>([]);
  const at = useRef({ stroke: 0, index: 0 });
  const [progress, setProgress] = useState({ stroke: 0, index: 0 });
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    points.current = guides.current.slice(0, exercise.strokes.length).map((path) => {
      const length = path!.getTotalLength();
      const count = Math.max(2, Math.ceil(length / 3));
      return Array.from({ length: count + 1 }, (_, i) => path!.getPointAtLength((i * length) / count));
    });
  }, [exercise.strokes]);

  const move = (e: React.PointerEvent) => {
    if (done || !svg.current) return;
    const matrix = svg.current.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    let { stroke, index } = at.current;
    const line = points.current[stroke];
    if (!line) return;
    const near = (q: Point) => Math.hypot(q.x - p.x, q.y - p.y) <= exercise.tolerance;
    /* Le premier point doit être touché ; ensuite on regarde 4 points devant. */
    if (index === 0) {
      if (!near(line[0])) return;
      index = 1;
    }
    for (let ahead = Math.min(line.length - 1, index + 3); ahead >= index; ahead--) {
      if (near(line[ahead])) {
        index = ahead + 1;
        break;
      }
    }
    if (index >= line.length) {
      stroke += 1;
      index = 0;
    }
    at.current = { stroke, index };
    setProgress(at.current);
    if (stroke >= points.current.length) onAnswer(true);
  };

  const restart = () => {
    at.current = { stroke: 0, index: 0 };
    setProgress(at.current);
  };

  const drawn = (i: number) => {
    if (done || i < progress.stroke) return 1;
    if (i > progress.stroke) return 0;
    const count = points.current[i]?.length ?? 1;
    return Math.max(0, progress.index - 1) / Math.max(1, count - 1);
  };
  const start = points.current[progress.stroke]?.[Math.max(0, progress.index - 1)];
  const first = exercise.strokes[Math.min(progress.stroke, exercise.strokes.length - 1)].match(/^M([\d.]+) ([\d.]+)/)!;
  const marker = start ?? { x: Number(first[1]), y: Number(first[2]) };

  return (
    <div className="space-y-3 text-center">
      <svg
        ref={svg}
        viewBox="0 0 100 160"
        className="mx-auto h-[22rem] max-w-full cursor-crosshair touch-none select-none rounded-3xl bg-white"
        role="img"
        aria-label={`Lettre ${exercise.letter} à tracer`}
        onPointerDown={(e) => {
          svg.current?.setPointerCapture(e.pointerId);
          setDrawing(true);
          move(e);
        }}
        onPointerMove={(e) => drawing && move(e)}
        onPointerUp={() => setDrawing(false)}
        onPointerCancel={() => setDrawing(false)}
      >
        {[20, 60, 100, 140].map((y) => (
          <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="var(--color-glacier)" strokeOpacity={y === 100 ? 0.7 : 0.25} strokeWidth="0.6" />
        ))}
        {exercise.strokes.map((d, i) => (
          <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path ref={(el) => void (guides.current[i] = el)} data-guide={i} d={d} stroke="var(--color-parchemin)" strokeWidth={exercise.tolerance * 0.7} />
            <path d={d} stroke="var(--color-brume)" strokeWidth="0.7" strokeDasharray="2 3" />
            {drawn(i) > 0 && <path d={d} stroke="var(--color-ardoise)" strokeWidth="3.5" pathLength={1} strokeDasharray={`${drawn(i)} 2`} />}
          </g>
        ))}
        {!done && progress.stroke < exercise.strokes.length && <circle cx={marker.x} cy={marker.y} r="4.5" fill="var(--color-sapin)" stroke="white" strokeWidth="1.5" />}
      </svg>
      {!done && (
        <button className="bouton min-h-11 text-base" onClick={restart}>
          <RotateCcw size={18} /> Recommencer
        </button>
      )}
    </div>
  );
}
