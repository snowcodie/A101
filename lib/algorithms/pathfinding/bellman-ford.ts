import { PathfindingAlgorithm, GridNode, PathfindingStep } from '@/types';

export const bellmanFord: PathfindingAlgorithm = {
  id: 'bellman-ford',
  name: 'Bellman-Ford Algorithm',
  category: 'pathfinding',
  timeComplexity: {
    best: 'O(V * E)',
    average: 'O(V * E)',
    worst: 'O(V * E)',
  },
  spaceComplexity: 'O(V)',
  description: 'Handles negative edge weights and detects negative cycles. More robust than Dijkstra but slower. Used in routing protocols (BGP).',

  *execute(
    grid: GridNode[][],
    start: { row: number; col: number },
    end: { row: number; col: number }
  ): Generator<PathfindingStep> {
    const rows = grid.length;
    const cols = grid[0].length;

    // Initialize distances
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        grid[r][c].distance = Infinity;
        grid[r][c].parent = undefined;
        grid[r][c].isVisited = false;
      }
    }

    grid[start.row][start.col].distance = 0;

    yield { 
      type: 'visiting', 
      nodes: [{ row: start.row, col: start.col }], 
      message: 'Starting Bellman-Ford: relaxing all edges V-1 times' 
    };

    const directions = [
      [-1, 0], [1, 0], [0, -1], [0, 1],
    ];

    // Relax edges V-1 times
    const totalNodes = rows * cols;
    
    for (let iteration = 0; iteration < totalNodes - 1; iteration++) {
      let updated = false;

      yield {
        type: 'visiting',
        nodes: [],
        message: `Iteration ${iteration + 1}/${totalNodes - 1}: Relaxing all edges`
      };

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r][c].isWall || grid[r][c].distance === Infinity) continue;

          const current = grid[r][c];

          yield {
            type: 'visited',
            nodes: [{ row: r, col: c }],
            message: `Processing (${r}, ${c}), distance: ${current.distance}`
          };

          // Check all neighbors
          for (const [dr, dc] of directions) {
            const newRow = r + dr;
            const newCol = c + dc;

            if (
              newRow >= 0 && newRow < rows &&
              newCol >= 0 && newCol < cols &&
              !grid[newRow][newCol].isWall
            ) {
              const neighbor = grid[newRow][newCol];
              const newDistance = current.distance + 1;

              if (newDistance < neighbor.distance) {
                neighbor.distance = newDistance;
                neighbor.parent = current;
                updated = true;

                yield {
                  type: 'visiting',
                  nodes: [{ row: newRow, col: newCol }],
                  message: `Relaxed edge: (${r},${c}) → (${newRow},${newCol}), new distance: ${newDistance}`
                };
              }
            }
          }
        }
      }

      // Early termination if no updates
      if (!updated) {
        yield {
          type: 'visiting',
          nodes: [],
          message: `Converged early at iteration ${iteration + 1}`
        };
        break;
      }
    }

    // Reconstruct path if end is reachable
    if (grid[end.row][end.col].distance !== Infinity) {
      const path: Array<{ row: number; col: number }> = [];
      let node: GridNode | undefined = grid[end.row][end.col];

      while (node) {
        path.unshift({ row: node.row, col: node.col });
        node = node.parent;
      }

      yield { 
        type: 'path', 
        nodes: path, 
        message: `Path found! Length: ${path.length}, Total distance: ${grid[end.row][end.col].distance}` 
      };
    } else {
      yield { type: 'visited', nodes: [], message: 'No path exists!' };
    }
  },
};
