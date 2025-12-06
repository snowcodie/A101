import { SortingAlgorithm, AnimationStep } from '@/types';

export const mergeSort: SortingAlgorithm = {
  id: 'mergesort',
  name: 'MergeSort',
  category: 'sorting',
  timeComplexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
  },
  spaceComplexity: 'O(n)',
  description: 'Stable divide-and-conquer sorting algorithm with guaranteed O(n log n) performance. Used in Java\'s Arrays.sort() for objects.',
  stable: true,
  inPlace: false,

  *execute(array: number[]): Generator<AnimationStep> {
    const arr = [...array];
    const auxiliary = new Array(arr.length);

    function* merge(left: number, mid: number, right: number): Generator<AnimationStep> {
      // Copy to auxiliary array
      for (let i = left; i <= right; i++) {
        auxiliary[i] = arr[i];
      }

      let i = left;
      let j = mid + 1;
      let k = left;

      yield { type: 'compare', indices: [left, mid, right], message: `Merging subarrays [${left}...${mid}] and [${mid + 1}...${right}]` };

      // Merge back to main array
      while (i <= mid && j <= right) {
        yield { type: 'compare', indices: [i, j], message: `Comparing ${auxiliary[i]} and ${auxiliary[j]}` };

        if (auxiliary[i] <= auxiliary[j]) {
          arr[k] = auxiliary[i];
          yield { type: 'set', indices: [k], values: [arr[k]], message: `Placing ${arr[k]} from left subarray` };
          i++;
        } else {
          arr[k] = auxiliary[j];
          yield { type: 'set', indices: [k], values: [arr[k]], message: `Placing ${arr[k]} from right subarray` };
          j++;
        }
        k++;
      }

      // Copy remaining elements
      while (i <= mid) {
        arr[k] = auxiliary[i];
        yield { type: 'set', indices: [k], values: [arr[k]], message: 'Copying remaining from left' };
        i++;
        k++;
      }

      while (j <= right) {
        arr[k] = auxiliary[j];
        yield { type: 'set', indices: [k], values: [arr[k]], message: 'Copying remaining from right' };
        j++;
        k++;
      }

      // Mark merged section
      for (let idx = left; idx <= right; idx++) {
        yield { type: 'sorted', indices: [idx], message: 'Merged section' };
      }
    }

    function* mergeSortHelper(left: number, right: number): Generator<AnimationStep> {
      if (left >= right) return;

      const mid = Math.floor((left + right) / 2);

      yield { type: 'compare', indices: [left, mid, right], message: `Dividing array at position ${mid}` };

      yield* mergeSortHelper(left, mid);
      yield* mergeSortHelper(mid + 1, right);
      yield* merge(left, mid, right);
    }

    yield* mergeSortHelper(0, arr.length - 1);

    for (let i = 0; i < arr.length; i++) {
      yield { type: 'sorted', indices: [i], message: 'Sorting complete!' };
    }

    return arr;
  },
};
