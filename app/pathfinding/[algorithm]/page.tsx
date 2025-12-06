'use client';

import { useState, useCallback, useRef } from 'react';
import { useParams } from 'next/navigation';
import { pathfindingAlgorithms } from '@/lib/algorithms/pathfinding';
import { GridNode, PathfindingStep } from '@/types';
import { sleep } from '@/lib/utils';
import GridVisualizer from '@/components/visualizer/GridVisualizer';
import ControlPanel from '@/components/visualizer/ControlPanel';
import AlgorithmInfo from '@/components/visualizer/AlgorithmInfo';

const GRID_ROWS = 20;
const GRID_COLS = 40;

export default function PathfindingPage() {
  const params = useParams();
  const algorithmId = params?.algorithm as string;
  const algorithm = pathfindingAlgorithms.find(algo => algo.id === algorithmId);

  const [grid, setGrid] = useState<GridNode[][]>(() => createEmptyGrid());
  const [start, setStart] = useState({ row: 5, col: 5 });
  const [end, setEnd] = useState({ row: 15, col: 35 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [currentStep, setCurrentStep] = useState<string>('');
  const [isDrawingWalls, setIsDrawingWalls] = useState(false);

  const generatorRef = useRef<Generator<PathfindingStep> | null>(null);
  const isRunningRef = useRef(false);

  function createEmptyGrid(): GridNode[][] {
    const newGrid: GridNode[][] = [];
    for (let row = 0; row < GRID_ROWS; row++) {
      const currentRow: GridNode[] = [];
      for (let col = 0; col < GRID_COLS; col++) {
        currentRow.push({
          row,
          col,
          isWall: false,
          isStart: row === 5 && col === 5,
          isEnd: row === 15 && col === 35,
          isVisited: false,
          isPath: false,
          distance: Infinity,
        });
      }
      newGrid.push(currentRow);
    }
    return newGrid;
  }

  const resetGrid = useCallback(() => {
    isRunningRef.current = false;
    setIsPlaying(false);
    generatorRef.current = null;
    setCurrentStep('');
    
    setGrid(prevGrid => {
      const newGrid = prevGrid.map(row =>
        row.map(node => ({
          ...node,
          isVisited: false,
          isPath: false,
          distance: Infinity,
          parent: undefined,
        }))
      );
      return newGrid;
    });
  }, []);

  const clearWalls = useCallback(() => {
    setGrid(createEmptyGrid());
    resetGrid();
  }, [resetGrid]);

  const handleCellMouseDown = (row: number, col: number) => {
    setIsDrawingWalls(true);
    toggleWall(row, col);
  };

  const handleCellMouseEnter = (row: number, col: number) => {
    if (isDrawingWalls) {
      toggleWall(row, col);
    }
  };

  const toggleWall = (row: number, col: number) => {
    if (isPlaying) return;
    
    setGrid(prevGrid => {
      const newGrid = prevGrid.map(r => r.map(n => ({ ...n })));
      const node = newGrid[row][col];
      
      if (!node.isStart && !node.isEnd) {
        node.isWall = !node.isWall;
      }
      
      return newGrid;
    });
  };

  const runAlgorithm = useCallback(async () => {
    if (!algorithm || isRunningRef.current) return;

    isRunningRef.current = true;
    setIsPlaying(true);

    // Reset visited/path states
    const cleanGrid = grid.map(row =>
      row.map(node => ({
        ...node,
        isVisited: false,
        isPath: false,
        distance: Infinity,
        parent: undefined,
      }))
    );

    generatorRef.current = algorithm.execute(cleanGrid, start, end);

    while (isRunningRef.current) {
      const result = generatorRef.current.next();

      if (result.done) {
        setIsPlaying(false);
        isRunningRef.current = false;
        break;
      }

      const step = result.value;
      setCurrentStep(step.message || '');

      // Update grid based on step
      setGrid(prevGrid => {
        const newGrid = prevGrid.map(row => row.map(node => ({ ...node })));

        step.nodes.forEach((nodePos: { row: number; col: number }) => {
          const node = newGrid[nodePos.row][nodePos.col];
          
          if (step.type === 'visiting') {
            // Don't override start/end
            if (!node.isStart && !node.isEnd) {
              node.isVisited = false; // Will be visited next
            }
          } else if (step.type === 'visited') {
            if (!node.isStart && !node.isEnd) {
              node.isVisited = true;
            }
          } else if (step.type === 'path') {
            if (!node.isStart && !node.isEnd) {
              node.isPath = true;
            }
          }
        });

        return newGrid;
      });

      const delay = 1000 / speed;
      await sleep(delay);
    }
  }, [algorithm, grid, start, end, speed]);

  const handlePlayPause = () => {
    if (isPlaying) {
      isRunningRef.current = false;
      setIsPlaying(false);
    } else {
      runAlgorithm();
    }
  };

  if (!algorithm) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Algorithm Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400">
            The algorithm &quot;{algorithmId}&quot; does not exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Visualization */}
        <div className="lg:col-span-2 space-y-6">
          <GridVisualizer
            grid={grid}
            cellSize={25}
            onCellMouseDown={handleCellMouseDown}
            onCellMouseEnter={handleCellMouseEnter}
          />

          <ControlPanel
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onReset={resetGrid}
            speed={speed}
            onSpeedChange={setSpeed}
            arraySize={50}
            onArraySizeChange={() => {}}
            onGenerateArray={clearWalls}
            disabled={false}
          />

          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="font-semibold mb-2">Instructions:</h3>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Click and drag to draw walls</li>
              <li>• <span className="inline-block w-3 h-3 bg-green-500"></span> = Start node</li>
              <li>• <span className="inline-block w-3 h-3 bg-red-500"></span> = End node</li>
              <li>• <span className="inline-block w-3 h-3 bg-gray-800"></span> = Wall</li>
              <li>• <span className="inline-block w-3 h-3 bg-blue-300"></span> = Visited</li>
              <li>• <span className="inline-block w-3 h-3 bg-yellow-400"></span> = Path</li>
            </ul>
          </div>
        </div>

        {/* Algorithm Info Sidebar */}
        <div className="lg:col-span-1">
          <AlgorithmInfo algorithm={algorithm} currentStep={currentStep} />
        </div>
      </div>
    </div>
  );
}
