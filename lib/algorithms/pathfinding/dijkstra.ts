import { PathfindingAlgorithm, GridNode, PathfindingStep } from '@/types';

class MinHeap {
  private heap: GridNode[] = [];

  push(node: GridNode) {
    this.heap.push(node);
    this.bubbleUp(this.heap.length - 1);
  }

  pop(): GridNode | undefined {
    if (this.heap.length === 0) return undefined;
    if (this.heap.length === 1) return this.heap.pop();

    const min = this.heap[0];
    this.heap[0] = this.heap.pop()!;
    this.bubbleDown(0);
    return min;
  }

  private bubbleUp(index: number) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[index].distance >= this.heap[parentIndex].distance) break;
      [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
      index = parentIndex;
    }
  }

  private bubbleDown(index: number) {
    while (true) {
      const leftChild = 2 * index + 1;
      const rightChild = 2 * index + 2;
      let smallest = index;

      if (leftChild < this.heap.length && this.heap[leftChild].distance < this.heap[smallest].distance) {
        smallest = leftChild;
      }
      if (rightChild < this.heap.length && this.heap[rightChild].distance < this.heap[smallest].distance) {
        smallest = rightChild;
      }
      if (smallest === index) break;

      [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
      index = smallest;
    }
  }

  isEmpty(): boolean {
    return this.heap.length === 0;
  }
}

export const dijkstra: PathfindingAlgorithm = {
  id: 'dijkstra',
  name: "Dijkstra's Algorithm",
  category: 'pathfinding',
  timeComplexity: {
    best: 'O((V + E) log V)',
    average: 'O((V + E) log V)',
    worst: 'O((V + E) log V)',
  },
  spaceComplexity: 'O(V)',
  description: 'Finds shortest path using a priority queue (min-heap). Guarantees optimal path for non-negative edge weights. Foundation for many routing algorithms.',
  
  *execute(
    grid: GridNode[][],
    start: { row: number; col: number },
    end: { row: number; col: number }
  ): Generator<PathfindingStep> {
    const rows = grid.length;
    const cols = grid[0].length;
    const pq = new MinHeap();
    
    // Initialize distances
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        grid[r][c].distance = Infinity;
        grid[r][c].parent = undefined;
        grid[r][c].isVisited = false;
      }
    }

    grid[start.row][start.col].distance = 0;
    pq.push(grid[start.row][start.col]);

    yield { type: 'visiting', nodes: [{ row: start.row, col: start.col }], message: 'Starting Dijkstra\'s algorithm' };

    const directions = [
      [-1, 0], [1, 0], [0, -1], [0, 1], // 4-directional
    ];

    while (!pq.isEmpty()) {
      const current = pq.pop()!;
      
      if (current.isVisited) continue;
      current.isVisited = true;

      yield { 
        type: 'visited', 
        nodes: [{ row: current.row, col: current.col }],
        message: `Visiting node (${current.row}, ${current.col}), distance: ${current.distance}`
      };

      // Found the end
      if (current.row === end.row && current.col === end.col) {
        // Reconstruct path
        const path: Array<{ row: number; col: number }> = [];
        let node: GridNode | undefined = current;
        
        while (node) {
          path.unshift({ row: node.row, col: node.col });
          node = node.parent;
        }

        yield { type: 'path', nodes: path, message: `Path found! Length: ${path.length}` };
        return;
      }

      // Explore neighbors
      for (const [dr, dc] of directions) {
        const newRow = current.row + dr;
        const newCol = current.col + dc;

        if (
          newRow >= 0 && newRow < rows &&
          newCol >= 0 && newCol < cols &&
          !grid[newRow][newCol].isWall &&
          !grid[newRow][newCol].isVisited
        ) {
          const neighbor = grid[newRow][newCol];
          const newDistance = current.distance + 1;

          if (newDistance < neighbor.distance) {
            neighbor.distance = newDistance;
            neighbor.parent = current;
            pq.push(neighbor);

            yield {
              type: 'visiting',
              nodes: [{ row: newRow, col: newCol }],
              message: `Updating distance to (${newRow}, ${newCol}): ${newDistance}`
            };
          }
        }
      }
    }

    yield { type: 'visited', nodes: [], message: 'No path found!' };
  },
};
