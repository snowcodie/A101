'use client';

import { useState, useCallback, useRef } from 'react';
import { useParams } from 'next/navigation';
import { treeAlgorithms } from '@/lib/algorithms/tree';
import { TreeNode, TreeAnimationStep } from '@/types/tree';
import { sleep } from '@/lib/utils';
import TreeVisualizer from '@/components/visualizer/TreeVisualizer';
import { Play, Pause, RotateCcw, Plus } from 'lucide-react';

export default function TreePage() {
  const params = useParams();
  const algorithmId = params?.algorithm as string;
  const algorithm = treeAlgorithms.find(algo => algo.id === algorithmId);

  const [root, setRoot] = useState<TreeNode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [currentStep, setCurrentStep] = useState<string>('');
  const [inputValue, setInputValue] = useState('');

  const isRunningRef = useRef(false);

  const handleInsert = useCallback(async () => {
    const value = parseInt(inputValue);
    if (!algorithm || isNaN(value) || isRunningRef.current) return;

    isRunningRef.current = true;
    setIsPlaying(true);

    const generator = algorithm.insert(root, value);

    while (isRunningRef.current) {
      const result = generator.next();

      if (result.done) {
        setIsPlaying(false);
        isRunningRef.current = false;
        break;
      }

      const step = result.value;
      setCurrentStep(step.message || '');

      if (step.tree !== undefined) {
        setRoot(step.tree);
      }

      const delay = 1000 / speed;
      await sleep(delay);
    }

    setInputValue('');
  }, [algorithm, root, inputValue, speed]);

  const handleReset = () => {
    isRunningRef.current = false;
    setIsPlaying(false);
    setRoot(null);
    setCurrentStep('');
    setInputValue('');
  };

  const handleAutoGenerate = useCallback(async () => {
    if (!algorithm || isRunningRef.current) return;
    
    const values = Array.from({ length: 7 }, () => Math.floor(Math.random() * 100));
    let currentRoot = root;
    
    for (const value of values) {
      setInputValue(value.toString());
      await new Promise(resolve => setTimeout(resolve, 100));
      
      isRunningRef.current = true;
      setIsPlaying(true);

      const generator = algorithm.insert(currentRoot, value);

      while (isRunningRef.current) {
        const result = generator.next();

        if (result.done) {
          setIsPlaying(false);
          isRunningRef.current = false;
          break;
        }

        const step = result.value;
        setCurrentStep(step.message || '');

        if (step.tree !== undefined) {
          currentRoot = step.tree;
          setRoot(step.tree);
        }

        const delay = 1000 / speed;
        await sleep(delay);
      }
      
      // Small pause between insertions
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    setInputValue('');
  }, [algorithm, root, speed]);

  if (!algorithm) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Algorithm Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400">
            The algorithm &quot;{algorithmId}&quot; does not exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Visualization */}
        <div className="lg:col-span-2 space-y-6">
          <TreeVisualizer root={root} width={800} height={500} />

          {/* Controls */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex flex-wrap items-center gap-4">
              {/* Insert Value */}
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') handleInsert();
                  }}
                  placeholder="Value"
                  className="w-24 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100"
                  disabled={isPlaying}
                />
                <button
                  onClick={handleInsert}
                  disabled={!inputValue || isPlaying}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Insert
                </button>
              </div>

              <button
                onClick={handleAutoGenerate}
                disabled={isPlaying}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
              >
                Auto Generate
              </button>

              <button
                onClick={handleReset}
                className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title="Reset"
              >
                <RotateCcw className="w-5 h-5" />
              </button>

              <div className="h-8 w-px bg-gray-300 dark:bg-gray-600" />

              {/* Speed Control */}
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Speed:
                </label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-32"
                />
                <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                  {speed}
                </span>
              </div>
            </div>
          </div>

          {/* Current Step Message */}
          {currentStep && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-900 dark:text-blue-300">{currentStep}</p>
            </div>
          )}
        </div>

        {/* Algorithm Info Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-2xl font-bold mb-4">{algorithm.name}</h2>

            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {algorithm.description}
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Time Complexity
                </h3>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Insert:</span>{' '}
                    <code className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded">
                      {algorithm.timeComplexity.average}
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
              </div>

              {algorithm.id === 'red-black-tree' && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Color Legend
                  </h3>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                      <span>Red Node</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-gray-800 rounded-full"></div>
                      <span>Black Node</span>
                    </div>
                  </div>
                </div>
              )}

              {algorithm.id === 'avl-tree' && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Balance Info
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Height values shown below each node. Balance factor = height(left) - height(right), must be -1, 0, or 1.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
