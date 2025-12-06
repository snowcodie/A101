import { SortingAlgorithm, AnimationStep } from '@/types';

export const timSort: SortingAlgorithm = {
  id: 'timsort',
  name: 'TimSort',
  category: 'sorting',
  timeComplexity: {
    best: 'O(n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
  },
  spaceComplexity: 'O(n)',
  description: 'Hybrid stable sorting algorithm derived from merge sort and insertion sort. Used in Python, Java, and Android. Optimized for real-world data.',
  stable: true,
  inPlace: false,

  *execute(array: number[]): Generator<AnimationStep> {
    const arr = [...array];
    const RUN = 32; // Minimum run size

    function* insertionSort(left: number, right: number): Generator<AnimationStep> {
      for (let i = left + 1; i <= right; i++) {
        const key = arr[i];
        let j = i - 1;

        yield { type: 'compare', indices: [i], message: `Insertion sorting run [${left}...${right}], current element: ${key}` };

        while (j >= left && arr[j] > key) {
          yield { type: 'compare', indices: [j, j + 1], message: `Comparing ${arr[j]} > ${key}` };
          arr[j + 1] = arr[j];
          yield { type: 'set', indices: [j + 1], values: [arr[j + 1]], message: 'Shifting element right' };
          j--;
        }

        arr[j + 1] = key;
        yield { type: 'set', indices: [j + 1], values: [key], message: `Inserting ${key} at position ${j + 1}` };
      }
    }

    function* merge(left: number, mid: number, right: number): Generator<AnimationStep> {
      const leftArr = arr.slice(left, mid + 1);
      const rightArr = arr.slice(mid + 1, right + 1);

      let i = 0, j = 0, k = left;

      yield { type: 'compare', indices: [left, mid, right], message: `Merging runs [${left}...${mid}] and [${mid + 1}...${right}]` };

      while (i < leftArr.length && j < rightArr.length) {
        if (leftArr[i] <= rightArr[j]) {
          arr[k] = leftArr[i];
          yield { type: 'set', indices: [k], values: [arr[k]], message: `Merging ${arr[k]} from left run` };
          i++;
        } else {
          arr[k] = rightArr[j];
          yield { type: 'set', indices: [k], values: [arr[k]], message: `Merging ${arr[k]} from right run` };
          j++;
        }
        k++;
      }

      while (i < leftArr.length) {
        arr[k++] = leftArr[i++];
        yield { type: 'set', indices: [k - 1], values: [arr[k - 1]], message: 'Copying remaining from left run' };
      }

      while (j < rightArr.length) {
        arr[k++] = rightArr[j++];
        yield { type: 'set', indices: [k - 1], values: [arr[k - 1]], message: 'Copying remaining from right run' };
      }
    }

    const n = arr.length;

    // Sort individual runs using insertion sort
    yield { type: 'compare', indices: [], message: `Creating runs of size ${RUN}` };
    for (let start = 0; start < n; start += RUN) {
      const end = Math.min(start + RUN - 1, n - 1);
      yield* insertionSort(start, end);
    }

    // Merge runs
    let size = RUN;
    while (size < n) {
      yield { type: 'compare', indices: [], message: `Merging runs of size ${size}` };
      
      for (let start = 0; start < n; start += 2 * size) {
        const mid = Math.min(start + size - 1, n - 1);
        const end = Math.min(start + 2 * size - 1, n - 1);

        if (mid < end) {
          yield* merge(start, mid, end);
        }
      }

      size *= 2;
    }

    for (let i = 0; i < n; i++) {
      yield { type: 'sorted', indices: [i], message: 'TimSort complete!' };
    }

    return arr;
  },
};
