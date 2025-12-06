import { PathfindingAlgorithm, GridNode, PathfindingStep } from '@/types';

class PriorityQueue {
  private heap: Array<{ node: GridNode; priority: number }> = [];

  push(node: GridNode, priority: number) {
    this.heap.push({ node, priority });
    this.bubbleUp(this.heap.length - 1);
  }

  pop(): GridNode | undefined {
    if (this.heap.length === 0) return undefined;
    if (this.heap.length === 1) return this.heap.pop()!.node;

    const min = this.heap[0].node;
    this.heap[0] = this.heap.pop()!;
    this.bubbleDown(0);
    return min;
  }

  private bubbleUp(index: number) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[index].priority >= this.heap[parentIndex].priority) break;
      [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
      index = parentIndex;
    }
  }

  private bubbleDown(index: number) {
    while (true) {
      const leftChild = 2 * index + 1;
      const rightChild = 2 * index + 2;
      let smallest = index;

      if (leftChild < this.heap.length && this.heap[leftChild].priority < this.heap[smallest].priority) {
        smallest = leftChild;
      }
      if (rightChild < this.heap.length && this.heap[rightChild].priority < this.heap[smallest].priority) {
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

function manhattanDistance(a: { row: number; col: number }, b: { row: number; col: number }): number {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}

function euclideanDistance(a: { row: number; col: number }, b: { row: number; col: number }): number {
  return Math.sqrt(Math.pow(a.row - b.row, 2) + Math.pow(a.col - b.col, 2));
}

export const aStar: PathfindingAlgorithm = {
  id: 'astar',
  name: 'A* Search',
  category: 'pathfinding',
  timeComplexity: {
    best: 'O(b^d)',
    average: 'O(b^d)',
    worst: 'O(b^d)',
  },
  spaceComplexity: 'O(b^d)',
  description: 'Informed search using heuristic (Manhattan distance). Guarantees shortest path with admissible heuristic. Used in game AI and GPS navigation.',

  *execute(
    grid: GridNode[][],
    start: { row: number; col: number },
    end: { row: number; col: number }
  ): Generator<PathfindingStep> {
    const rows = grid.length;
    const cols = grid[0].length;
    const pq = new PriorityQueue();

    // Initialize
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        grid[r][c].distance = Infinity;
        grid[r][c].heuristic = manhattanDistance({ row: r, col: c }, end);
        grid[r][c].parent = undefined;
        grid[r][c].isVisited = false;
      }
    }

    grid[start.row][start.col].distance = 0;
    const startNode = grid[start.row][start.col];
    pq.push(startNode, startNode.heuristic!);

    yield { 
      type: 'visiting', 
      nodes: [{ row: start.row, col: start.col }], 
      message: `A* with Manhattan heuristic. Target: (${end.row}, ${end.col})` 
    };

    const directions = [
      [-1, 0], [1, 0], [0, -1], [0, 1],
    ];

    while (!pq.isEmpty()) {
      const current = pq.pop()!;

      if (current.isVisited) continue;
      current.isVisited = true;

      const f = current.distance + (current.heuristic || 0);
      yield {
        type: 'visited',
        nodes: [{ row: current.row, col: current.col }],
        message: `Visiting (${current.row}, ${current.col}) | g=${current.distance.toFixed(1)}, h=${current.heuristic?.toFixed(1)}, f=${f.toFixed(1)}`
      };

      // Found target
      if (current.row === end.row && current.col === end.col) {
        const path: Array<{ row: number; col: number }> = [];
        let node: GridNode | undefined = current;

        while (node) {
          path.unshift({ row: node.row, col: node.col });
          node = node.parent;
        }

        yield { type: 'path', nodes: path, message: `Optimal path found! Length: ${path.length}` };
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
            const fScore = newDistance + (neighbor.heuristic || 0);
            pq.push(neighbor, fScore);

            yield {
              type: 'visiting',
              nodes: [{ row: newRow, col: newCol }],
              message: `Queue (${newRow}, ${newCol}) with f=${fScore.toFixed(1)}`
            };
          }
        }
      }
    }

    yield { type: 'visited', nodes: [], message: 'No path exists!' };
  },
};
