// Tree node types and interfaces

export interface TreeNode {
  id: string;
  value: number;
  x: number;
  y: number;
  left?: TreeNode;
  right?: TreeNode;
  parent?: TreeNode;
  height?: number; // For AVL trees
  color?: 'red' | 'black'; // For Red-Black trees
  isHighlighted?: boolean;
  highlightType?: 'compare' | 'rotate' | 'insert' | 'delete' | 'balanced';
}

export type TreeAnimationStepType = 
  | 'insert'
  | 'delete'
  | 'search'
  | 'rotate-left'
  | 'rotate-right'
  | 'recolor'
  | 'balance'
  | 'compare';

export interface TreeAnimationStep {
  type: TreeAnimationStepType;
  nodes?: string[]; // Node IDs
  message?: string;
  tree?: TreeNode | null;
}

export interface TreeAlgorithm {
  id: string;
  name: string;
  category: 'tree';
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
  description: string;
  insert: (root: TreeNode | null, value: number) => Generator<TreeAnimationStep>;
  delete?: (root: TreeNode | null, value: number) => Generator<TreeAnimationStep>;
  search?: (root: TreeNode | null, value: number) => Generator<TreeAnimationStep>;
}
