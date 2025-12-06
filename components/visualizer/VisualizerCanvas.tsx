'use client';

import { useEffect, useRef } from 'react';

interface VisualizerCanvasProps {
  array: number[];
  highlightedIndices?: { [key: number]: string };
  width?: number;
  height?: number;
}

export default function VisualizerCanvas({
  array,
  highlightedIndices = {},
  width = 800,
  height = 400,
}: VisualizerCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    const maxValue = Math.max(...array);
    const barWidth = width / array.length;
    const heightScale = (height - 40) / maxValue;

    // Draw bars
    array.forEach((value, index) => {
      const barHeight = value * heightScale;
      const x = index * barWidth;
      const y = height - barHeight - 20;

      // Determine color based on highlighting
      let color = '#3b82f6'; // default blue
      if (highlightedIndices[index]) {
        const highlightType = highlightedIndices[index];
        switch (highlightType) {
          case 'compare':
            color = '#f59e0b'; // orange
            break;
          case 'swap':
            color = '#ef4444'; // red
            break;
          case 'sorted':
            color = '#10b981'; // green
            break;
          case 'pivot':
            color = '#8b5cf6'; // purple
            break;
          case 'set':
            color = '#ec4899'; // pink
            break;
          default:
            color = '#3b82f6';
        }
      }

      // Draw bar
      ctx.fillStyle = color;
      ctx.fillRect(x + 1, y, barWidth - 2, barHeight);

      // Draw value text for smaller arrays
      if (array.length <= 50) {
        ctx.fillStyle = '#1f2937';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(value.toString(), x + barWidth / 2, height - 5);
      }
    });
  }, [array, highlightedIndices, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
    />
  );
}
