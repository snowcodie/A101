import { SortingAlgorithm, AnimationStep } from '@/types';

export const quickSort: SortingAlgorithm = {
  id: 'quicksort',
  name: 'QuickSort (3-Way Partition)',
  category: 'sorting',
  timeComplexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
  },
  spaceComplexity: 'O(log n)',
  description: 'Efficient divide-and-conquer algorithm with 3-way partitioning to handle duplicates optimally. Used in many standard libraries.',
  stable: false,
  inPlace: true,

  *execute(array: number[]): Generator<AnimationStep> {
    const arr = [...array];
    
    function* quickSortHelper(low: number, high: number): Generator<AnimationStep> {
      if (low >= high) return;

      // Choose pivot (median-of-three for better performance)
      const mid = Math.floor((low + high) / 2);
      yield { type: 'compare', indices: [low, mid, high], message: 'Selecting pivot using median-of-three' };

      // 3-way partition
      const pivot = arr[mid];
      let i = low;
      let j = low;
      let k = high;

      while (j <= k) {
        yield { type: 'compare', indices: [j, mid], message: `Comparing ${arr[j]} with pivot ${pivot}` };

        if (arr[j] < pivot) {
          yield { type: 'swap', indices: [i, j], message: `${arr[j]} < ${pivot}, swap to left partition` };
          [arr[i], arr[j]] = [arr[j], arr[i]];
          i++;
          j++;
        } else if (arr[j] > pivot) {
          yield { type: 'swap', indices: [j, k], message: `${arr[j]} > ${pivot}, swap to right partition` };
          [arr[j], arr[k]] = [arr[k], arr[j]];
          k--;
        } else {
          j++;
        }
      }

      // Mark equal elements as sorted
      for (let idx = i; idx <= k; idx++) {
        yield { type: 'sorted', indices: [idx], message: 'Equal to pivot, already in correct position' };
      }

      // Recursively sort left and right partitions
      yield* quickSortHelper(low, i - 1);
      yield* quickSortHelper(k + 1, high);
    }

    yield* quickSortHelper(0, arr.length - 1);

    // Mark all as sorted
    for (let i = 0; i < arr.length; i++) {
      yield { type: 'sorted', indices: [i], message: 'Sorting complete!' };
    }

    return arr;
  },
};
