'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Binary, GitGraph, Code2, Home, Key, Shield } from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Sorting', href: '/sorting/quicksort', icon: Binary },
  { name: 'Pathfinding', href: '/pathfinding/astar', icon: GitGraph },
  { name: 'Tree Structures', href: '/tree/avl-tree', icon: GitGraph },
  { name: 'JWT Visualizer', href: '/jwt', icon: Key },
  { name: 'SSL Visualizer', href: '/ssl', icon: Shield },
  { name: 'AI Analyzer', href: '/analyzer', icon: Code2 },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-gray-800 flex flex-col">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <Binary className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">AlgoViz</span>
        </Link>
      </div>

      <nav className="flex-1 px-4">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8">
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-3 mb-2">
            Sorting
          </div>
          <div className="space-y-1">
            <AlgorithmLink href="/sorting/quicksort" name="QuickSort" pathname={pathname} />
            <AlgorithmLink href="/sorting/mergesort" name="MergeSort" pathname={pathname} />
            <AlgorithmLink href="/sorting/heapsort" name="HeapSort" pathname={pathname} />
            <AlgorithmLink href="/sorting/timsort" name="TimSort" pathname={pathname} />
            <AlgorithmLink href="/sorting/bubblesort" name="Bubble Sort" pathname={pathname} />
          </div>
        </div>

        <div className="mt-6">
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-3 mb-2">
            Pathfinding
          </div>
          <div className="space-y-1">
            <AlgorithmLink href="/pathfinding/dijkstra" name="Dijkstra" pathname={pathname} />
            <AlgorithmLink href="/pathfinding/astar" name="A* Search" pathname={pathname} />
            <AlgorithmLink href="/pathfinding/bellman-ford" name="Bellman-Ford" pathname={pathname} />
          </div>
        </div>

        <div className="mt-6">
          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-3 mb-2">
            Tree Structures
          </div>
          <div className="space-y-1">
            <AlgorithmLink href="/tree/avl-tree" name="AVL Tree" pathname={pathname} />
            <AlgorithmLink href="/tree/red-black-tree" name="Red-Black Tree" pathname={pathname} />
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Built with Next.js 14 & TypeScript
        </p>
      </div>
    </aside>
  );
}

function AlgorithmLink({ href, name, pathname }: { href: string; name: string; pathname: string | null }) {
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`block px-3 py-1.5 rounded text-sm transition-colors ${
        isActive
          ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'
      }`}
    >
      {name}
    </Link>
  );
}
