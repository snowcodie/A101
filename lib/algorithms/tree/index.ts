import { TreeAlgorithm } from '@/types/tree';
import { redBlackTree } from './red-black-tree';
import { avlTree } from './avl-tree';

export const treeAlgorithms: TreeAlgorithm[] = [
  avlTree,
  redBlackTree,
];

export { avlTree, redBlackTree };
