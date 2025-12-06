import { SortingAlgorithm, AnimationStep } from '@/types';

export const heapSort: SortingAlgorithm = {
  id: 'heapsort',
  name: 'HeapSort',
  category: 'sorting',
  timeComplexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
  },
  spaceComplexity: 'O(1)',
  description: 'In-place sorting using binary heap data structure. Demonstrates heap operations (heapify, extract-max). Great for memory-constrained environments.',
  stable: false,
  inPlace: true,

  *execute(array: number[]): Generator<AnimationStep> {
    const arr = [...array];
    const n = arr.length;

    function* heapify(size: number, rootIdx: number): Generator<AnimationStep> {
      let largest = rootIdx;
      const left = 2 * rootIdx + 1;
      const right = 2 * rootIdx + 2;

      yield { type: 'compare', indices: [rootIdx, left, right].filter(i => i < size), message: `Heapifying at index ${rootIdx}` };

      if (left < size && arr[left] > arr[largest]) {
        largest = left;
      }

      if (right < size && arr[right] > arr[largest]) {
        largest = right;
      }

      if (largest !== rootIdx) {
        yield { type: 'swap', indices: [rootIdx, largest], message: `Swapping ${arr[rootIdx]} with ${arr[largest]} to maintain heap property` };
        [arr[rootIdx], arr[largest]] = [arr[largest], arr[rootIdx]];
        yield* heapify(size, largest);
      }
    }

    // Build max heap
    yield { type: 'compare', indices: [], message: 'Building max heap...' };
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      yield* heapify(n, i);
    }

    // Extract elements from heap one by one
    for (let i = n - 1; i > 0; i--) {
      yield { type: 'swap', indices: [0, i], message: `Moving max element ${arr[0]} to sorted position ${i}` };
      [arr[0], arr[i]] = [arr[i], arr[0]];
      
      yield { type: 'sorted', indices: [i], message: 'Element in final position' };
      
      yield* heapify(i, 0);
    }

    yield { type: 'sorted', indices: [0], message: 'Sorting complete!' };

    return arr;
  },
};
