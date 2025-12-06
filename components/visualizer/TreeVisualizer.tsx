'use client';

import { useEffect, useRef } from 'react';
import { TreeNode } from '@/types/tree';

interface TreeVisualizerProps {
  root: TreeNode | null;
  width?: number;
  height?: number;
}

function calculatePositions(node: TreeNode | null, x: number, y: number, horizontalSpacing: number, level: number): void {
  if (!node) return;

  node.x = x;
  node.y = y;

  const nextY = y + 80;
  const nextSpacing = horizontalSpacing / 2;

  if (node.left) {
    calculatePositions(node.left, x - horizontalSpacing, nextY, nextSpacing, level + 1);
  }
  if (node.right) {
    calculatePositions(node.right, x + horizontalSpacing, nextY, nextSpacing, level + 1);
  }
}

export default function TreeVisualizer({
  root,
  width = 800,
  height = 500,
}: TreeVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    if (!root) {
      ctx.fillStyle = '#6b7280';
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Tree is empty. Insert values to visualize.', width / 2, height / 2);
      return;
    }

    // Calculate node positions
    calculatePositions(root, width / 2, 40, width / 4, 0);

    // Draw edges first
    function drawEdges(node: TreeNode | null) {
      if (!node || !ctx) return;

      ctx.strokeStyle = '#9ca3af';
      ctx.lineWidth = 2;

      if (node.left) {
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(node.left.x, node.left.y);
        ctx.stroke();
        drawEdges(node.left);
      }

      if (node.right) {
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(node.right.x, node.right.y);
        ctx.stroke();
        drawEdges(node.right);
      }
    }

    drawEdges(root);

    // Draw nodes
    function drawNodes(node: TreeNode | null) {
      if (!node || !ctx) return;

      const radius = 25;

      // Determine node color
      let fillColor = '#3b82f6'; // default blue
      let textColor = '#ffffff';

      if (node.color === 'red') {
        fillColor = '#ef4444';
      } else if (node.color === 'black') {
        fillColor = '#1f2937';
      }

      if (node.highlightType === 'insert') {
        fillColor = '#10b981'; // green
      } else if (node.highlightType === 'rotate') {
        fillColor = '#f59e0b'; // orange
      } else if (node.highlightType === 'compare') {
        fillColor = '#8b5cf6'; // purple
      }

      // Draw circle
      ctx.fillStyle = fillColor;
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fill();

      // Draw border
      ctx.strokeStyle = node.isHighlighted ? '#fbbf24' : '#374151';
      ctx.lineWidth = node.isHighlighted ? 3 : 2;
      ctx.stroke();

      // Draw value
      ctx.fillStyle = textColor;
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.value.toString(), node.x, node.y);

      // Draw height (for AVL trees)
      if (node.height !== undefined) {
        ctx.fillStyle = '#6b7280';
        ctx.font = '10px sans-serif';
        ctx.fillText(`h:${node.height}`, node.x, node.y + radius + 12);
      }

      drawNodes(node.left || null);
      drawNodes(node.right || null);
    }

    drawNodes(root);
  }, [root, width, height]);

  return (
    <div className="inline-block bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
      />
    </div>
  );
}
