'use client';

import { Play, Pause, RotateCcw, SkipForward, SkipBack } from 'lucide-react';

interface ControlPanelProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onStepForward?: () => void;
  onStepBack?: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  arraySize: number;
  onArraySizeChange: (size: number) => void;
  onGenerateArray: () => void;
  disabled?: boolean;
}

export default function ControlPanel({
  isPlaying,
  onPlayPause,
  onReset,
  onStepForward,
  onStepBack,
  speed,
  onSpeedChange,
  arraySize,
  onArraySizeChange,
  onGenerateArray,
  disabled = false,
}: ControlPanelProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex flex-wrap items-center gap-4">
        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          {onStepBack && (
            <button
              onClick={onStepBack}
              disabled={disabled || isPlaying}
              className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Step Back"
            >
              <SkipBack className="w-5 h-5" />
            </button>
          )}
          
          <button
            onClick={onPlayPause}
            disabled={disabled}
            className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>

          {onStepForward && (
            <button
              onClick={onStepForward}
              disabled={disabled || isPlaying}
              className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Step Forward"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={onReset}
            disabled={disabled}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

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
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="w-32"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
            {speed}
          </span>
        </div>

        <div className="h-8 w-px bg-gray-300 dark:bg-gray-600" />

        {/* Array Size Control */}
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Size:
          </label>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={arraySize}
            onChange={(e) => {
              const value = e.target.value.replace(/[^0-9]/g, '');
              const numValue = value === '' ? 3 : Number(value);
              if (numValue >= 3 && numValue <= 20) {
                onArraySizeChange(numValue);
              }
            }}
            onBlur={(e) => {
              const numValue = Number(e.target.value);
              if (numValue < 3) onArraySizeChange(3);
              if (numValue > 20) onArraySizeChange(20);
            }}
            className="w-16 px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100 text-center"
            disabled={disabled || isPlaying}
          />
        </div>

        <button
          onClick={onGenerateArray}
          disabled={disabled || isPlaying}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
        >
          New Array
        </button>
      </div>
    </div>
  );
}
