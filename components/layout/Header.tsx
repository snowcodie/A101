'use client';

import { Github } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Algorithm Visualizer
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Interactive learning with AI, JWT & SSL/TLS
        </p>
      </div>

      <div className="flex items-center gap-4">
        <a
          href="https://github.com/yourusername/algo-visualizer"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <Github className="w-5 h-5" />
          <span className="text-sm font-medium">GitHub</span>
        </a>
      </div>
    </header>
  );
}
