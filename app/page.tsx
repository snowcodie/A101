import Link from 'next/link';
import { ArrowRight, Code2, GitGraph, Binary, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          AlgoViz
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Developed as a personal pet project for experimentation and learning, and optimized for desktop environments to ensure the best user experience.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/sorting/quicksort"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            Explore Sorting <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/pathfinding/astar"
            className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            Try Pathfinding <GitGraph className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-2 gap-8 mb-16">
        <FeatureCard
          icon={<Binary className="w-8 h-8 text-blue-600" />}
          title="Sorting Algorithms"
          description="Visualize QuickSort, MergeSort, HeapSort, and TimSort with step-by-step breakdowns"
          href="/sorting/quicksort"
        />
        <FeatureCard
          icon={<GitGraph className="w-8 h-8 text-purple-600" />}
          title="Graph Algorithms"
          description="Interactive pathfinding with Dijkstra, A*, and Bellman-Ford algorithms"
          href="/pathfinding/astar"
        />
        <FeatureCard
          icon={<Sparkles className="w-8 h-8 text-pink-600" />}
          title="AI Code Analyzer"
          description="Get instant complexity analysis and optimization suggestions using AI"
          href="/analyzer"
        />
        <FeatureCard
          icon={<Code2 className="w-8 h-8 text-green-600" />}
          title="Open Source"
          description="Community-driven development with modular, extensible architecture"
          href="https://github.com"
          external
        />
      </section>

      {/* Algorithm Categories */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Available Algorithms & Tools</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <AlgorithmLink name="QuickSort" href="/sorting/quicksort" complexity="O(n log n)" />
          <AlgorithmLink name="MergeSort" href="/sorting/mergesort" complexity="O(n log n)" />
          <AlgorithmLink name="HeapSort" href="/sorting/heapsort" complexity="O(n log n)" />
          <AlgorithmLink name="TimSort" href="/sorting/timsort" complexity="O(n log n)" />
          <AlgorithmLink name="Bubble Sort" href="/sorting/bubblesort" complexity="O(n²)" />
          <AlgorithmLink name="Dijkstra" href="/pathfinding/dijkstra" complexity="O(E log V)" />
          <AlgorithmLink name="A* Search" href="/pathfinding/astar" complexity="O(b^d)" />
          <AlgorithmLink name="Bellman-Ford" href="/pathfinding/bellman-ford" complexity="O(VE)" />
          <AlgorithmLink name="AVL Tree" href="/tree/avl-tree" complexity="O(log n)" />
          <AlgorithmLink name="Red-Black Tree" href="/tree/red-black-tree" complexity="O(log n)" />
          <AlgorithmLink name="JWT Visualizer" href="/jwt" complexity="Auth Learning" />
          <AlgorithmLink name="Code Analyzer" href="/analyzer" complexity="AI-Powered" />
        </div>
      </section>

      {/* Tech Stack */}
      <section className="text-center">
        <h3 className="text-2xl font-bold mb-4">Built With</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Next.js 14 • TypeScript • TailwindCSS • Canvas API • OpenAI
        </p>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, href, external }: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  external?: boolean;
}) {
  const card = (
    <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );

  if (external) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{card}</a>;
  }

  return <Link href={href}>{card}</Link>;
}

function AlgorithmLink({ name, href, complexity }: { name: string; href: string; complexity: string }) {
  return (
    <Link
      href={href}
      className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
    >
      <div className="font-semibold mb-1">{name}</div>
      <div className="text-sm text-gray-500 dark:text-gray-400">{complexity}</div>
    </Link>
  );
}
