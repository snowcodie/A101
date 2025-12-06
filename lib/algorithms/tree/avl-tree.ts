import { TreeAlgorithm, TreeNode, TreeAnimationStep } from '@/types/tree';

let nodeIdCounter = 0;

function createNode(value: number): TreeNode {
  return {
    id: `node-${nodeIdCounter++}`,
    value,
    x: 0,
    y: 0,
    height: 1,
  };
}

function cloneTree(node: TreeNode | null | undefined): TreeNode | null {
  if (!node) return null;
  
  const cloned: TreeNode = {
    id: node.id,
    value: node.value,
    x: node.x,
    y: node.y,
    height: node.height,
    color: node.color,
    isHighlighted: node.isHighlighted,
    highlightType: node.highlightType,
  };
  
  if (node.left) {
    cloned.left = cloneTree(node.left) || undefined;
    if (cloned.left) cloned.left.parent = cloned;
  }
  
  if (node.right) {
    cloned.right = cloneTree(node.right) || undefined;
    if (cloned.right) cloned.right.parent = cloned;
  }
  
  return cloned;
}

function getHeight(node: TreeNode | null | undefined): number {
  return node?.height ?? 0;
}

function getBalance(node: TreeNode): number {
  return getHeight(node.left) - getHeight(node.right);
}

function updateHeight(node: TreeNode): void {
  node.height = 1 + Math.max(getHeight(node.left), getHeight(node.right));
}

function* rotateRight(y: TreeNode, rootRef: { current: TreeNode | null }): Generator<TreeAnimationStep> {
  const x = y.left!;
  const T2 = x.right;

  x.right = y;
  y.left = T2;

  updateHeight(y);
  updateHeight(x);

  yield {
    type: 'rotate-right',
    nodes: [y.id],
    message: `Right rotation at node ${y.value}`,
    tree: cloneTree(rootRef.current),
  };

  return x;
}

function* rotateLeft(x: TreeNode, rootRef: { current: TreeNode | null }): Generator<TreeAnimationStep> {
  const y = x.right!;
  const T2 = y.left;

  y.left = x;
  x.right = T2;

  updateHeight(x);
  updateHeight(y);

  yield {
    type: 'rotate-left',
    nodes: [x.id],
    message: `Left rotation at node ${x.value}`,
    tree: cloneTree(rootRef.current),
  };

  return y;
}

function* insertNode(node: TreeNode | null, value: number, rootRef: { current: TreeNode | null }): Generator<TreeAnimationStep, TreeNode> {
  // BST insertion
  if (!node) {
    const newNode = createNode(value);
    yield {
      type: 'insert',
      nodes: [newNode.id],
      message: `Inserted ${value}`,
      tree: cloneTree(rootRef.current),
    };
    return newNode;
  }

  yield {
    type: 'compare',
    nodes: [node.id],
    message: `Comparing ${value} with ${node.value}`,
    tree: cloneTree(rootRef.current),
  };

  if (value < node.value) {
    node.left = yield* insertNode(node.left || null, value, rootRef);
    rootRef.current = rootRef.current; // Update reference
  } else if (value > node.value) {
    node.right = yield* insertNode(node.right || null, value, rootRef);
    rootRef.current = rootRef.current; // Update reference
  } else {
    yield {
      type: 'compare',
      nodes: [node.id],
      message: `Value ${value} already exists`,
      tree: cloneTree(rootRef.current),
    };
    return node;
  }

  // Update height
  updateHeight(node);

  // Get balance factor
  const balance = getBalance(node);

  yield {
    type: 'balance',
    nodes: [node.id],
    message: `Balance factor at ${node.value}: ${balance}`,
    tree: cloneTree(rootRef.current),
  };

  // Left Left Case
  if (balance > 1 && node.left && value < node.left.value) {
    yield {
      type: 'balance',
      nodes: [node.id],
      message: `Left-Left case detected at ${node.value}`,
      tree: cloneTree(rootRef.current),
    };
    const rotated = yield* rotateRight(node, rootRef);
    if (node === rootRef.current) rootRef.current = rotated;
    return rotated;
  }

  // Right Right Case
  if (balance < -1 && node.right && value > node.right.value) {
    yield {
      type: 'balance',
      nodes: [node.id],
      message: `Right-Right case detected at ${node.value}`,
      tree: cloneTree(rootRef.current),
    };
    const rotated = yield* rotateLeft(node, rootRef);
    if (node === rootRef.current) rootRef.current = rotated;
    return rotated;
  }

  // Left Right Case
  if (balance > 1 && node.left && value > node.left.value) {
    yield {
      type: 'balance',
      nodes: [node.id],
      message: `Left-Right case detected at ${node.value}`,
      tree: cloneTree(rootRef.current),
    };
    node.left = yield* rotateLeft(node.left, rootRef);
    const rotated = yield* rotateRight(node, rootRef);
    if (node === rootRef.current) rootRef.current = rotated;
    return rotated;
  }

  // Right Left Case
  if (balance < -1 && node.right && value < node.right.value) {
    yield {
      type: 'balance',
      nodes: [node.id],
      message: `Right-Left case detected at ${node.value}`,
      tree: cloneTree(rootRef.current),
    };
    node.right = yield* rotateRight(node.right, rootRef);
    const rotated = yield* rotateLeft(node, rootRef);
    if (node === rootRef.current) rootRef.current = rotated;
    return rotated;
  }

  return node;
}

export const avlTree: TreeAlgorithm = {
  id: 'avl-tree',
  name: 'AVL Tree',
  category: 'tree',
  timeComplexity: {
    best: 'O(log n)',
    average: 'O(log n)',
    worst: 'O(log n)',
  },
  spaceComplexity: 'O(n)',
  description: 'Self-balancing binary search tree where the height difference between left and right subtrees cannot be more than 1. Uses rotations to maintain balance after insertions and deletions.',

  *insert(root: TreeNode | null, value: number): Generator<TreeAnimationStep> {
    const rootRef = { current: root };
    
    yield {
      type: 'insert',
      nodes: [],
      message: `Starting AVL insertion of ${value}`,
      tree: cloneTree(root),
    };

    const newRoot = yield* insertNode(root, value, rootRef);
    rootRef.current = newRoot;

    yield {
      type: 'balance',
      nodes: [],
      message: `AVL Tree balanced! Height: ${getHeight(newRoot)}`,
      tree: cloneTree(newRoot),
    };
  },
};
