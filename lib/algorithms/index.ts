import { Algorithm } from '@/types';
import { sortingAlgorithms } from './sorting';
import { pathfindingAlgorithms } from './pathfinding';
import { treeAlgorithms } from './tree';

export const allAlgorithms: Algorithm[] = [
  ...sortingAlgorithms,
  ...pathfindingAlgorithms,
];

export * from './sorting';
export * from './pathfinding';
export * from './tree';
