'use client';
import { useEffect, useRef } from 'react';
import { FIGURE_SIZE, drawFigure } from '../draw/figure.ts';
import type { Look } from '../game/types.ts';

export function Figure({ look, name, size = 96 }: { look: Look; name: string; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, g = canvas.getContext('2d')!, scale = canvas.width / (FIGURE_SIZE + 10);
    g.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
    g.clearRect(-FIGURE_SIZE, -FIGURE_SIZE, FIGURE_SIZE * 2, FIGURE_SIZE * 2);
    drawFigure(g, look);
  }, [look]);
  return <canvas ref={ref} width={size * 2} height={size * 2} style={{ width: size, height: size }} role="img" aria-label={name} />;
}
