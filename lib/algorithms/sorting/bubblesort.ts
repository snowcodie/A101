import { SortingAlgorithm, AnimationStep } from '@/types';

export const bubbleSort: SortingAlgorithm = {
  id: 'bubblesort',
  name: 'Bubble Sort',
  category: 'sorting',
  timeComplexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
  },
  spaceComplexity: 'O(1)',
  description: 'Simple comparison-based algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in wrong order. Optimized with early termination.',
  stable: true,
  inPlace: true,

  *execute(array: number[]): Generator<AnimationStep> {
    const arr = [...array];
    const n = arr.length;
    
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;

      yield { 
        type: 'compare', 
        indices: [], 
        message: `Pass ${i + 1}: Bubbling largest element to position ${n - i - 1}` 
      };

      for (let j = 0; j < n - i - 1; j++) {
        // Compare adjacent elements
        yield { 
          type: 'compare', 
          indices: [j, j + 1], 
          message: `Comparing ${arr[j]} and ${arr[j + 1]}` 
        };

        if (arr[j] > arr[j + 1]) {
          // Swap if they are in wrong order
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapped = true;

          yield { 
            type: 'swap', 
            indices: [j, j + 1], 
            message: `Swapping ${arr[j + 1]} and ${arr[j]} (${arr[j + 1]} > ${arr[j]})` 
          };
        }
      }

      // Mark the last element of this pass as sorted
      yield { 
        type: 'sorted', 
        indices: [n - i - 1], 
        message: `Element ${arr[n - i - 1]} is now in its final position` 
      };

      // Early termination optimization: if no swaps occurred, array is sorted
      if (!swapped) {
        yield { 
          type: 'compare', 
          indices: [], 
          message: 'No swaps in this pass - array is sorted!' 
        };
        break;
      }
    }

    // Mark all remaining elements as sorted
    for (let i = 0; i < n; i++) {
      yield { 
        type: 'sorted', 
        indices: [i], 
        message: 'Bubble Sort complete!' 
      };
    }

    return arr;
  },
};
