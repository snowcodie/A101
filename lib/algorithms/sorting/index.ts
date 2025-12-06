import { SortingAlgorithm } from '@/types';
import { quickSort } from './quicksort';
import { mergeSort } from './mergesort';
import { heapSort } from './heapsort';
import { timSort } from './timsort';
import { bubbleSort } from './bubblesort';

export const sortingAlgorithms: SortingAlgorithm[] = [
  quickSort,
  mergeSort,
  heapSort,
  timSort,
  bubbleSort,
];

export { quickSort, mergeSort, heapSort, timSort, bubbleSort };
