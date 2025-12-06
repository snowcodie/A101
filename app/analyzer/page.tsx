'use client';

import { useState } from 'react';
import { Sparkles, Code2, Loader2 } from 'lucide-react';

export default function AnalyzerPage() {
  const [code, setCode] = useState('');
  const [analysis, setAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeCode = async () => {
    if (!code.trim()) return;

    setIsAnalyzing(true);
    setAnalysis('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();
      
      if (data.error) {
        setAnalysis(`Error: ${data.error}`);
      } else {
        setAnalysis(data.analysis);
      }
    } catch (error) {
      setAnalysis('Error: Failed to analyze code. Please try again.');
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const exampleCode = `function findDuplicates(arr) {
  const duplicates = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
        duplicates.push(arr[i]);
      }
    }
  }
  return duplicates;
}`;

  const loadExample = () => {
    setCode(exampleCode);
    setAnalysis('');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
          <Sparkles className="w-10 h-10 text-purple-600" />
          AI Code Complexity Analyzer
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Paste your code below to get AI-powered time & space complexity analysis, along with optimization suggestions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Code Input */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="text-lg font-semibold flex items-center gap-2">
              <Code2 className="w-5 h-5" />
              Your Code
            </label>
            <button
              onClick={loadExample}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Load Example
            </button>
          </div>
          
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your algorithm code here..."
            className="w-full h-96 p-4 font-mono text-sm bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />

          <button
            onClick={analyzeCode}
            disabled={!code.trim() || isAnalyzing}
            className="mt-4 w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 font-semibold"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze Complexity
              </>
            )}
          </button>
        </div>

        {/* Analysis Output */}
        <div>
          <label className="text-lg font-semibold mb-4 block flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            AI Analysis
          </label>

          <div className="bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg p-6 h-96 overflow-auto">
            {!analysis && !isAnalyzing && (
              <div className="h-full flex items-center justify-center text-gray-400 dark:text-gray-500 text-center">
                <div>
                  <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-20" />
                  <p>Analysis results will appear here</p>
                </div>
              </div>
            )}

            {isAnalyzing && (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Analyzing your code with AI...
                  </p>
                </div>
              </div>
            )}

            {analysis && (
              <div className="prose dark:prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-sm">
                  {analysis}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
          <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
            Time Complexity
          </h3>
          <p className="text-sm text-blue-700 dark:text-blue-400">
            Analyzes best, average, and worst-case time complexity
          </p>
        </div>

        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
          <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">
            Space Complexity
          </h3>
          <p className="text-sm text-purple-700 dark:text-purple-400">
            Evaluates memory usage and auxiliary space requirements
          </p>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
          <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">
            Optimization Tips
          </h3>
          <p className="text-sm text-green-700 dark:text-green-400">
            Get suggestions for improving algorithm efficiency
          </p>
        </div>
      </div>

      <div className="mt-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          <strong>Note:</strong> This feature requires an OpenAI API key. Set the <code className="bg-yellow-100 dark:bg-yellow-900/50 px-1 rounded">OPENAI_API_KEY</code> environment variable to enable AI analysis.
        </p>
      </div>
    </div>
  );
}
