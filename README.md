# 🎨 AlgoViz - Algorithm Visualizer & AI Analyzer

An interactive algorithm visualization platform with AI-powered code complexity analysis. Built to showcase senior-level computer science knowledge through clean, modular architecture.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🔢 Sorting Algorithms
- **QuickSort** (3-way partitioning)
- **MergeSort** (stable, O(n log n))
- **HeapSort** (in-place, O(n log n))
- **TimSort** (hybrid, used in Python/Java)

### 🗺️ Pathfinding Algorithms
- **Dijkstra's Algorithm** (with priority queue/min-heap)
- **A* Search** (with Manhattan heuristic)
- **Bellman-Ford** (handles negative weights)

### 🤖 AI Code Analyzer
- Time complexity analysis (best/average/worst case)
- Space complexity evaluation
- Optimization suggestions
- Powered by OpenAI GPT-4

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- (Optional) OpenAI API key for AI analysis feature

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/algo-visualizer.git
   cd algo-visualizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **(Optional) Configure OpenAI API**
   ```bash
   # Create .env.local file
   echo "OPENAI_API_KEY=your_key_here" > .env.local
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
├── app/                          # Next.js 14 App Router
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout
│   ├── sorting/
│   │   └── [algorithm]/page.tsx  # Dynamic sorting pages
│   ├── pathfinding/
│   │   └── [algorithm]/page.tsx  # Dynamic pathfinding pages
│   ├── analyzer/page.tsx         # AI code analyzer
│   └── api/
│       └── analyze/route.ts      # OpenAI API endpoint
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx            # App header
│   │   └── Sidebar.tsx           # Navigation sidebar
│   └── visualizer/
│       ├── VisualizerCanvas.tsx  # Sorting visualization
│       ├── GridVisualizer.tsx    # Pathfinding grid
│       ├── ControlPanel.tsx      # Playback controls
│       └── AlgorithmInfo.tsx     # Algorithm metadata
│
├── lib/
│   ├── algorithms/               # 🔥 MODULAR ALGORITHM FOLDER
│   │   ├── sorting/
│   │   │   ├── quicksort.ts      # QuickSort implementation
│   │   │   ├── mergesort.ts      # MergeSort implementation
│   │   │   ├── heapsort.ts       # HeapSort implementation
│   │   │   ├── timsort.ts        # TimSort implementation
│   │   │   └── index.ts          # Sorting registry
│   │   ├── pathfinding/
│   │   │   ├── dijkstra.ts       # Dijkstra's algorithm
│   │   │   ├── astar.ts          # A* search
│   │   │   ├── bellman-ford.ts   # Bellman-Ford
│   │   │   └── index.ts          # Pathfinding registry
│   │   └── index.ts              # Master algorithm export
│   └── utils.ts                  # Utility functions
│
└── types/
    └── index.ts                  # TypeScript interfaces
```

## 🎯 Algorithm Implementation Guide

Each algorithm follows a standardized interface for easy contribution:

### Sorting Algorithm Template

```typescript
import { SortingAlgorithm, AnimationStep } from '@/types';

export const mySort: SortingAlgorithm = {
  id: 'mysort',
  name: 'My Sort Algorithm',
  category: 'sorting',
  timeComplexity: {
    best: 'O(n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
  },
  spaceComplexity: 'O(1)',
  description: 'Your algorithm description here',
  stable: true,
  inPlace: false,

  *execute(array: number[]): Generator<AnimationStep> {
    const arr = [...array];
    
    // Your implementation with yield statements
    for (let i = 0; i < arr.length; i++) {
      yield {
        type: 'compare',
        indices: [i],
        message: `Processing element ${arr[i]}`
      };
      // ... your logic
    }
  },
};
```

### Adding Your Algorithm

1. Create a new file in `lib/algorithms/sorting/` or `lib/algorithms/pathfinding/`
2. Implement the algorithm interface
3. Export it from the category's `index.ts`
4. Submit a PR!

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed guidelines.

## 🎨 Visualization Features

- **Real-time Animation**: Step-by-step algorithm execution
- **Speed Control**: Adjust visualization speed (1-100x)
- **Step-through Mode**: Manual forward/backward navigation
- **Array Customization**: Generate random arrays of different sizes
- **Interactive Grid**: Draw walls for pathfinding algorithms
- **Color-coded States**: 
  - 🔵 Default
  - 🟠 Comparing
  - 🔴 Swapping
  - 🟢 Sorted/Path
  - 🟣 Pivot
  - 🔵 Visited

## 🤖 AI Analysis

The AI analyzer uses OpenAI's GPT-4 to:
- Detect time/space complexity patterns
- Identify nested loops and recursive structures
- Suggest optimizations (better data structures, algorithms)
- Provide alternative implementations

**Example Analysis:**
```
Time Complexity: O(n²) - Nested loops detected
Space Complexity: O(n) - Array copy required

Optimization: Use a Set for O(1) lookup instead of Array.includes()
Improved Complexity: O(n) time, O(n) space
```

## 🧪 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5
- **Styling**: TailwindCSS 3
- **Visualization**: HTML Canvas API
- **AI**: OpenAI API (GPT-4)
- **Icons**: Lucide React

## 🌟 Showcase

This project demonstrates:
- ✅ **Algorithm Expertise**: QuickSort 3-way partition, TimSort, A* heuristics
- ✅ **Data Structures**: Min-heaps, priority queues, graphs
- ✅ **Software Architecture**: Modular, extensible, type-safe design
- ✅ **Full-Stack Skills**: Next.js API routes, server components
- ✅ **AI Integration**: OpenAI API, prompt engineering
- ✅ **Modern Web**: React 18, TypeScript, Tailwind
- ✅ **Clean Code**: Functional programming, generators, separation of concerns

## 📝 License

MIT License - feel free to use this project for learning or your portfolio!

## 🤝 Contributing

Contributions welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md)

## 📧 Contact

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

⭐ **Star this repo** if you found it helpful!
