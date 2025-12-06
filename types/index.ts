// Core algorithm types and interfaces

export type ComplexityNotation = string;

export interface TimeComplexity {
  best: ComplexityNotation;
  average: ComplexityNotation;
  worst: ComplexityNotation;
}

export interface AlgorithmMetadata {
  id: string;
  name: string;
  category: 'sorting' | 'pathfinding' | 'tree' | 'dynamic-programming';
  timeComplexity: TimeComplexity;
  spaceComplexity: ComplexityNotation;
  description: string;
  stable?: boolean;
  inPlace?: boolean;
}

// Animation step types
export type AnimationStepType = 
  | 'compare' 
  | 'swap' 
  | 'set' 
  | 'pivot' 
  | 'sorted' 
  | 'visiting'
  | 'visited'
  | 'path'
  | 'wall';

export interface AnimationStep {
  type: AnimationStepType;
  indices?: number[];
  values?: number[];
  message?: string;
}

// Sorting algorithm interface
export interface SortingAlgorithm extends AlgorithmMetadata {
  category: 'sorting';
  execute: (array: number[]) => Generator<AnimationStep>;
}

// Graph/Grid node for pathfinding
export interface GridNode {
  row: number;
  col: number;
  isWall: boolean;
  isStart: boolean;
  isEnd: boolean;
  isVisited: boolean;
  isPath: boolean;
  distance: number;
  heuristic?: number;
  parent?: GridNode;
}

// Pathfinding animation step
export interface PathfindingStep {
  type: 'visiting' | 'visited' | 'path' | 'wall';
  nodes: Array<{ row: number; col: number }>;
  message?: string;
}

// Pathfinding algorithm interface
export interface PathfindingAlgorithm extends AlgorithmMetadata {
  category: 'pathfinding';
  execute: (
    grid: GridNode[][],
    start: { row: number; col: number },
    end: { row: number; col: number }
  ) => Generator<PathfindingStep>;
}

// Generic algorithm type
export type Algorithm = SortingAlgorithm | PathfindingAlgorithm;

// Re-export tree types
export * from './tree';
