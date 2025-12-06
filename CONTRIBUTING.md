# Contributing to AlgoViz

Thank you for your interest in contributing! This project is designed with a modular architecture to make adding new algorithms easy and straightforward.

## 🎯 How to Contribute

### Adding a New Algorithm

The best way to contribute is by adding new algorithm implementations. Follow these steps:

#### 1. Choose Your Algorithm Category

- **Sorting**: Bubble Sort, Radix Sort, Counting Sort, etc.
- **Pathfinding**: Bidirectional Search, Floyd-Warshall, Tarjan's SCC, etc.
- **Tree**: AVL Tree, Red-Black Tree, Segment Tree, Trie, etc.
- **Dynamic Programming**: LCS, Knapsack, Edit Distance, etc.

#### 2. Create Your Algorithm File

**For Sorting Algorithms:**

Create a new file in `lib/algorithms/sorting/youralgorithm.ts`:

```typescript
import { SortingAlgorithm, AnimationStep } from '@/types';

export const yourAlgorithm: SortingAlgorithm = {
  id: 'youralgorithm',
  name: 'Your Algorithm Name',
  category: 'sorting',
  timeComplexity: {
    best: 'O(n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
  },
  spaceComplexity: 'O(1)',
  description: 'Clear, concise description of your algorithm',
  stable: true,      // Is it a stable sort?
  inPlace: false,    // Does it sort in-place?

  *execute(array: number[]): Generator<AnimationStep> {
    const arr = [...array];
    
    // Your implementation here
    // Use yield to emit animation steps
    
    for (let i = 0; i < arr.length; i++) {
      // Example: comparing elements
      yield {
        type: 'compare',
        indices: [i, i + 1],
        message: `Comparing ${arr[i]} and ${arr[i + 1]}`
      };
      
      // Example: swapping elements
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        yield {
          type: 'swap',
          indices: [i, i + 1],
          message: `Swapping ${arr[i]} and ${arr[i + 1]}`
        };
      }
    }
    
    // Mark as sorted
    for (let i = 0; i < arr.length; i++) {
      yield {
        type: 'sorted',
        indices: [i],
        message: 'Element in final position'
      };
    }
  },
};
```

**For Pathfinding Algorithms:**

Create a new file in `lib/algorithms/pathfinding/youralgorithm.ts`:

```typescript
import { PathfindingAlgorithm, GridNode, PathfindingStep } from '@/types';

export const yourPathfinder: PathfindingAlgorithm = {
  id: 'yourpathfinder',
  name: 'Your Pathfinding Algorithm',
  category: 'pathfinding',
  timeComplexity: {
    best: 'O(V + E)',
    average: 'O(V + E)',
    worst: 'O(V + E)',
  },
  spaceComplexity: 'O(V)',
  description: 'Clear description of the pathfinding approach',

  *execute(
    grid: GridNode[][],
    start: { row: number; col: number },
    end: { row: number; col: number }
  ): Generator<PathfindingStep> {
    // Your implementation
    
    // Initialize
    const queue = [grid[start.row][start.col]];
    
    while (queue.length > 0) {
      const current = queue.shift()!;
      
      // Visiting a node
      yield {
        type: 'visiting',
        nodes: [{ row: current.row, col: current.col }],
        message: `Exploring node (${current.row}, ${current.col})`
      };
      
      // Mark as visited
      current.isVisited = true;
      yield {
        type: 'visited',
        nodes: [{ row: current.row, col: current.col }],
        message: 'Node visited'
      };
      
      // Found target
      if (current.row === end.row && current.col === end.col) {
        // Reconstruct path
        const path = reconstructPath(current);
        yield {
          type: 'path',
          nodes: path,
          message: `Path found! Length: ${path.length}`
        };
        return;
      }
      
      // Explore neighbors...
    }
  },
};
```

#### 3. Register Your Algorithm

Add your algorithm to the category's index file:

**For sorting** - `lib/algorithms/sorting/index.ts`:
```typescript
import { yourAlgorithm } from './youralgorithm';

export const sortingAlgorithms: SortingAlgorithm[] = [
  // ... existing algorithms
  yourAlgorithm,
];

export { yourAlgorithm };
```

**For pathfinding** - `lib/algorithms/pathfinding/index.ts`:
```typescript
import { yourPathfinder } from './youralgorithm';

export const pathfindingAlgorithms: PathfindingAlgorithm[] = [
  // ... existing algorithms
  yourPathfinder,
];

export { yourPathfinder };
```

#### 4. Update Navigation (Optional)

Add your algorithm to the sidebar in `components/layout/Sidebar.tsx`:

```tsx
<AlgorithmLink 
  href="/sorting/youralgorithm" 
  name="Your Algorithm" 
  pathname={pathname} 
/>
```

## 📝 Animation Step Types

Use these step types in your `yield` statements:

### Sorting
- `compare`: Highlighting elements being compared
- `swap`: Elements being swapped
- `set`: Setting a value at a position
- `pivot`: Marking pivot element
- `sorted`: Element in final sorted position

### Pathfinding
- `visiting`: Node being considered
- `visited`: Node fully explored
- `path`: Final path nodes
- `wall`: Wall node (if needed)

## ✅ Code Quality Guidelines

1. **Type Safety**: Use TypeScript types strictly
2. **Clear Messages**: Provide descriptive messages in animation steps
3. **Accurate Complexity**: Ensure time/space complexity is correct
4. **Comments**: Explain complex logic
5. **Formatting**: Run `npm run lint` before submitting

## 🧪 Testing Your Algorithm

1. Run the dev server: `npm run dev`
2. Navigate to your algorithm's page
3. Test with different array sizes
4. Verify animation steps are clear
5. Check edge cases (empty array, single element, duplicates)

## 📦 Pull Request Process

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b add-bubble-sort`
3. **Implement your algorithm** following the templates above
4. **Test thoroughly** with various inputs
5. **Commit with clear message**: `git commit -m "Add Bubble Sort algorithm"`
6. **Push to your fork**: `git push origin add-bubble-sort`
7. **Open a Pull Request** with:
   - Algorithm name and category
   - Brief description
   - Time/space complexity
   - Any special features

## 🎨 UI/UX Contributions

You can also contribute by:
- Improving visualizations
- Adding dark mode enhancements
- Creating new themes
- Enhancing mobile responsiveness
- Adding accessibility features

## 🐛 Bug Reports

Found a bug? Open an issue with:
- Description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

## 💡 Feature Requests

Have an idea? Open an issue with:
- Feature description
- Use case / motivation
- Implementation suggestions (optional)

## 📚 Documentation

Help improve documentation by:
- Fixing typos
- Adding examples
- Clarifying explanations
- Translating to other languages

## 🌟 Algorithm Wishlist

Here are some algorithms we'd love to see:

**Sorting:**
- Bubble Sort
- Radix Sort (LSD/MSD)
- Bucket Sort
- Shell Sort
- Cycle Sort

**Pathfinding:**
- Bidirectional Search
- Jump Point Search
- Breadth-First Search (BFS)
- Depth-First Search (DFS)

**Trees:**
- AVL Tree operations
- Red-Black Tree operations
- B-Tree operations
- Trie operations

**Dynamic Programming:**
- Longest Common Subsequence
- Knapsack Problem
- Edit Distance
- Matrix Chain Multiplication

## 🤝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help newcomers
- Focus on code quality

## 📧 Questions?

Open a GitHub issue or discussion if you have questions!

---

Thank you for contributing to AlgoViz! 🎉
