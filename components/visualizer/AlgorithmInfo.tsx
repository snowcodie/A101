'use client';

import { Algorithm } from '@/types';

interface AlgorithmInfoProps {
  algorithm: Algorithm;
  currentStep?: string;
}

export default function AlgorithmInfo({ algorithm, currentStep }: AlgorithmInfoProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
      <h2 className="text-2xl font-bold mb-4">{algorithm.name}</h2>
      
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        {algorithm.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
            Time Complexity
          </h3>
          <div className="space-y-1 text-sm">
            <div>
              <span className="text-gray-600 dark:text-gray-400">Best:</span>{' '}
              <code className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded">
                {algorithm.timeComplexity.best}
              </code>
            </div>
            <div>
              <span className="text-gray-600 dark:text-gray-400">Average:</span>{' '}
              <code className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded">
                {algorithm.timeComplexity.average}
              </code>
            </div>
            <div>
              <span className="text-gray-600 dark:text-gray-400">Worst:</span>{' '}
              <code className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-2 py-0.5 rounded">
                {algorithm.timeComplexity.worst}
              </code>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
            Space Complexity
          </h3>
          <code className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-2 py-0.5 rounded">
            {algorithm.spaceComplexity}
          </code>

          {'stable' in algorithm && (
            <div className="mt-4">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                Properties
              </h3>
              <div className="flex gap-2">
                {algorithm.stable && (
                  <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded">
                    Stable
                  </span>
                )}
                {algorithm.inPlace && (
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded">
                    In-Place
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {currentStep && (
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
            Current Step
          </h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
            {currentStep}
          </p>
        </div>
      )}

      {/* Color Legend */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
          Color Legend
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Default</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span>Comparing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Swapping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Sorted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded"></div>
            <span>Pivot</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-pink-500 rounded"></div>
            <span>Setting Value</span>
          </div>
        </div>
      </div>
    </div>
  );
}
