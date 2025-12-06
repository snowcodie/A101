import { PathfindingAlgorithm } from '@/types';
import { dijkstra } from './dijkstra';
import { aStar } from './astar';
import { bellmanFord } from './bellman-ford';

export const pathfindingAlgorithms: PathfindingAlgorithm[] = [
  dijkstra,
  aStar,
  bellmanFord,
];

export { dijkstra, aStar, bellmanFord };
