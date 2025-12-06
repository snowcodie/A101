'use client';

import { useEffect, useRef } from 'react';
import { GridNode } from '@/types';

interface GridVisualizerProps {
  grid: GridNode[][];
  cellSize?: number;
  onCellClick?: (row: number, col: number) => void;
  onCellMouseDown?: (row: number, col: number) => void;
  onCellMouseEnter?: (row: number, col: number) => void;
}

export default function GridVisualizer({
  grid,
  cellSize = 25,
  onCellClick,
  onCellMouseDown,
  onCellMouseEnter,
}: GridVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isMouseDownRef = useRef(false);

  const rows = grid.length;
  const cols = grid[0]?.length || 0;
  const width = cols * cellSize;
  const height = rows * cellSize;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const node = grid[row][col];
        const x = col * cellSize;
        const y = row * cellSize;

        // Determine color
        let color = '#ffffff'; // default white
        
        if (node.isStart) {
          color = '#10b981'; // green
        } else if (node.isEnd) {
          color = '#ef4444'; // red
        } else if (node.isWall) {
          color = '#1f2937'; // dark gray
        } else if (node.isPath) {
          color = '#fbbf24'; // yellow
        } else if (node.isVisited) {
          color = '#93c5fd'; // light blue
        }

        // Draw cell
        ctx.fillStyle = color;
        ctx.fillRect(x, y, cellSize, cellSize);

        // Draw border
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, cellSize, cellSize);
      }
    }
  }, [grid, cellSize, rows, cols, width, height]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isMouseDownRef.current = true;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const col = Math.floor(x / cellSize);
    const row = Math.floor(y / cellSize);

    if (row >= 0 && row < rows && col >= 0 && col < cols) {
      onCellMouseDown?.(row, col);
      onCellClick?.(row, col);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isMouseDownRef.current) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const col = Math.floor(x / cellSize);
    const row = Math.floor(y / cellSize);

    if (row >= 0 && row < rows && col >= 0 && col < cols) {
      onCellMouseEnter?.(row, col);
    }
  };

  const handleMouseUp = () => {
    isMouseDownRef.current = false;
  };

  return (
    <div className="inline-block bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="cursor-crosshair"
      />
    </div>
  );
}
