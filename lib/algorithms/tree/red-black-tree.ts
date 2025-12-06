import { TreeAlgorithm, TreeNode, TreeAnimationStep } from '@/types/tree';

let nodeIdCounter = 0;

function createNode(value: number, color: 'red' | 'black' = 'red'): TreeNode {
  return {
    id: `node-${nodeIdCounter++}`,
    value,
    x: 0,
    y: 0,
    color,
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

function* rotateLeft(node: TreeNode, rootRef: { current: TreeNode | null }): Generator<TreeAnimationStep, TreeNode> {
  const rightChild = node.right!;
  node.right = rightChild.left;
  
  if (rightChild.left) {
    rightChild.left.parent = node;
  }
  
  rightChild.parent = node.parent;
  
  if (!node.parent) {
    rootRef.current = rightChild;
  } else if (node === node.parent.left) {
    node.parent.left = rightChild;
  } else {
    node.parent.right = rightChild;
  }
  
  rightChild.left = node;
  node.parent = rightChild;
  
  yield {
    type: 'rotate-left',
    nodes: [node.id],
    message: `Rotating left at node ${node.value}`,
    tree: cloneTree(rootRef.current),
  };
  
  return rightChild;
}

function* rotateRight(node: TreeNode, rootRef: { current: TreeNode | null }): Generator<TreeAnimationStep, TreeNode> {
  const leftChild = node.left!;
  node.left = leftChild.right;
  
  if (leftChild.right) {
    leftChild.right.parent = node;
  }
  
  leftChild.parent = node.parent;
  
  if (!node.parent) {
    rootRef.current = leftChild;
  } else if (node === node.parent.right) {
    node.parent.right = leftChild;
  } else {
    node.parent.left = leftChild;
  }
  
  leftChild.right = node;
  node.parent = leftChild;
  
  yield {
    type: 'rotate-right',
    nodes: [node.id],
    message: `Rotating right at node ${node.value}`,
    tree: cloneTree(rootRef.current),
  };
  
  return leftChild;
}

function* fixViolation(rootRef: { current: TreeNode | null }, newNode: TreeNode): Generator<TreeAnimationStep> {
  let current: TreeNode | null = newNode;
  
  while (current !== rootRef.current && current?.parent?.color === 'red') {
    const parent: TreeNode | undefined = current.parent;
    const grandparent: TreeNode | undefined = parent?.parent;
    
    if (!grandparent) break;
    
    yield {
      type: 'compare',
      nodes: [current.id, parent.id],
      message: `Checking red-red violation at ${current.value}`,
      tree: cloneTree(rootRef.current),
    };
    
    if (parent === grandparent.left) {
      const uncle = grandparent.right;
      
      // Case 1: Uncle is red - recolor
      if (uncle?.color === 'red') {
        grandparent.color = 'red';
        parent.color = 'black';
        uncle.color = 'black';
        
        yield {
          type: 'recolor',
          nodes: [grandparent.id, parent.id, uncle.id],
          message: `Recoloring: parent and uncle to black, grandparent to red`,
          tree: cloneTree(rootRef.current),
        };
        
        current = grandparent;
      } else {
        // Case 2: Current is right child - left rotate
        if (current === parent.right) {
          current = parent;
          if (current) yield* rotateLeft(current, rootRef);
        }
        
        // Case 3: Current is left child - right rotate and recolor
        if (parent.parent) {
          parent.color = 'black';
          parent.parent.color = 'red';
          
          yield {
            type: 'recolor',
            nodes: [parent.id, parent.parent.id],
            message: `Recoloring and rotating`,
            tree: cloneTree(rootRef.current),
          };
          
          yield* rotateRight(parent.parent, rootRef);
        }
      }
    } else {
      // Mirror cases
      const uncle = grandparent.left;
      
      if (uncle?.color === 'red') {
        grandparent.color = 'red';
        parent.color = 'black';
        uncle.color = 'black';
        
        yield {
          type: 'recolor',
          nodes: [grandparent.id, parent.id, uncle.id],
          message: `Recoloring: parent and uncle to black, grandparent to red`,
          tree: cloneTree(rootRef.current),
        };
        
        current = grandparent;
      } else {
        if (current === parent.left) {
          current = parent;
          if (current) yield* rotateRight(current, rootRef);
        }
        
        if (parent.parent) {
          parent.color = 'black';
          parent.parent.color = 'red';
          
          yield {
            type: 'recolor',
            nodes: [parent.id, parent.parent.id],
            message: `Recoloring and rotating`,
            tree: cloneTree(rootRef.current),
          };
          
          yield* rotateLeft(parent.parent, rootRef);
        }
      }
    }
  }
  
  // Ensure root is black
  if (rootRef.current) {
    rootRef.current.color = 'black';
  }
}

export const redBlackTree: TreeAlgorithm = {
  id: 'red-black-tree',
  name: 'Red-Black Tree',
  category: 'tree',
  timeComplexity: {
    best: 'O(log n)',
    average: 'O(log n)',
    worst: 'O(log n)',
  },
  spaceComplexity: 'O(n)',
  description: 'Self-balancing binary search tree with guaranteed O(log n) operations. Each node is colored red or black, with strict balancing rules ensuring the tree remains balanced.',

  *insert(root: TreeNode | null, value: number): Generator<TreeAnimationStep> {
    const rootRef = { current: root };
    const newNode = createNode(value, 'red');
    
    yield {
      type: 'insert',
      nodes: [newNode.id],
      message: `Inserting ${value} as a red node`,
      tree: cloneTree(root),
    };
    
    // Empty tree
    if (!root) {
      newNode.color = 'black';
      rootRef.current = newNode;
      yield {
        type: 'insert',
        nodes: [newNode.id],
        message: `${value} becomes black root`,
        tree: cloneTree(newNode),
      };
      return;
    }
    
    // BST insertion
    let current: TreeNode | null = root;
    let parent: TreeNode | null = null;
    
    while (current) {
      parent = current;
      
      yield {
        type: 'compare',
        nodes: [current.id],
        message: `Comparing ${value} with ${current.value}`,
        tree: cloneTree(rootRef.current),
      };
      
      if (value < current.value) {
        current = current.left || null;
      } else if (value > current.value) {
        current = current.right || null;
      } else {
        yield {
          type: 'compare',
          nodes: [current.id],
          message: `Value ${value} already exists`,
          tree: cloneTree(rootRef.current),
        };
        return;
      }
    }
    
    newNode.parent = parent || undefined;
    
    if (value < parent!.value) {
      parent!.left = newNode;
    } else {
      parent!.right = newNode;
    }
    
    yield {
      type: 'insert',
      nodes: [newNode.id],
      message: `Inserted ${value}, now fixing violations`,
      tree: cloneTree(rootRef.current),
    };
    
    // Fix Red-Black Tree violations
    yield* fixViolation(rootRef, newNode);
    
    yield {
      type: 'balance',
      nodes: [],
      message: `Red-Black Tree balanced!`,
      tree: cloneTree(rootRef.current),
    };
  },
};
