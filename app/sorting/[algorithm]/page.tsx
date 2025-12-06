'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams } from 'next/navigation';
import { sortingAlgorithms } from '@/lib/algorithms/sorting';
import { AnimationStep } from '@/types';
import { generateRandomArray, sleep } from '@/lib/utils';
import VisualizerCanvas from '@/components/visualizer/VisualizerCanvas';
import ControlPanel from '@/components/visualizer/ControlPanel';
import AlgorithmInfo from '@/components/visualizer/AlgorithmInfo';

export default function SortingPage() {
  const params = useParams();
  const algorithmId = params?.algorithm as string;
  const algorithm = sortingAlgorithms.find(algo => algo.id === algorithmId);

  const [array, setArray] = useState<number[]>([]);
  const [displayArray, setDisplayArray] = useState<number[]>([]);
  const [arraySize, setArraySize] = useState(30);
  const [highlightedIndices, setHighlightedIndices] = useState<{ [key: number]: string }>({});
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [currentStep, setCurrentStep] = useState<string>('');
  
  const generatorRef = useRef<Generator<AnimationStep> | null>(null);
  const isRunningRef = useRef(false);
  const allStepsRef = useRef<AnimationStep[]>([]);
  const currentStepIndexRef = useRef(-1);
  const originalArrayRef = useRef<number[]>([]);

  useEffect(() => {
    generateNewArray();
  }, [arraySize]);

  const generateNewArray = useCallback(() => {
    const newArray = generateRandomArray(arraySize);
    setArray(newArray);
    setDisplayArray([...newArray]);
    originalArrayRef.current = [...newArray];
    setHighlightedIndices({});
    setCurrentStep('');
    setIsPlaying(false);
    generatorRef.current = null;
    allStepsRef.current = [];
    currentStepIndexRef.current = -1;
  }, [arraySize]);

  const runAlgorithm = useCallback(async () => {
    if (!algorithm || isRunningRef.current) return;

    isRunningRef.current = true;
    setIsPlaying(true);

    // Generate all steps if not already done
    if (allStepsRef.current.length === 0) {
      const workingArray = [...originalArrayRef.current];
      generatorRef.current = algorithm.execute(workingArray);
      const steps: AnimationStep[] = [];
      const arrayStates: number[][] = [[...workingArray]];
      
      let result = generatorRef.current.next();
      while (!result.done) {
        steps.push(result.value);
        
        // Apply the step to working array to track actual state
        const step = result.value;
        if (step.type === 'swap' && step.indices && step.indices.length === 2) {
          const [i, j] = step.indices;
          [workingArray[i], workingArray[j]] = [workingArray[j], workingArray[i]];
        } else if (step.type === 'set' && step.indices && step.indices.length === 1 && step.values) {
          workingArray[step.indices[0]] = step.values[0];
        }
        
        arrayStates.push([...workingArray]);
        result = generatorRef.current.next();
      }
      
      allStepsRef.current = steps;
      (allStepsRef.current as any).arrayStates = arrayStates;
      currentStepIndexRef.current = -1;
    }

    // Play through steps
    while (isRunningRef.current && currentStepIndexRef.current < allStepsRef.current.length - 1) {
      currentStepIndexRef.current++;
      const step = allStepsRef.current[currentStepIndexRef.current];
      const arrayStates = (allStepsRef.current as any).arrayStates;
      
      // Update displayed array to match the state after this step
      if (arrayStates && arrayStates[currentStepIndexRef.current + 1]) {
        setDisplayArray([...arrayStates[currentStepIndexRef.current + 1]]);
      }
      
      // Update highlighted indices based on step type
      const newHighlights: { [key: number]: string } = {};
      if (step.indices) {
        step.indices.forEach((idx: number) => {
          newHighlights[idx] = step.type;
        });
      }
      
      setHighlightedIndices(newHighlights);
      setCurrentStep(step.message || '');

      // Wait based on speed (inverse relationship: higher speed = less delay)
      const delay = 1000 / speed;
      await sleep(delay);
    }

    if (currentStepIndexRef.current >= allStepsRef.current.length - 1) {
      setIsPlaying(false);
      isRunningRef.current = false;
    }
  }, [algorithm, speed]);

  const handlePlayPause = () => {
    if (isPlaying) {
      isRunningRef.current = false;
      setIsPlaying(false);
    } else {
      runAlgorithm();
    }
  };

  const handleReset = () => {
    isRunningRef.current = false;
    setIsPlaying(false);
    generatorRef.current = null;
    setHighlightedIndices({});
    setCurrentStep('');
    setDisplayArray([...originalArrayRef.current]);
    allStepsRef.current = [];
    currentStepIndexRef.current = -1;
  };

  const handleStepForward = () => {
    if (!algorithm || isPlaying) return;

    // Generate all steps if not already done
    if (allStepsRef.current.length === 0) {
      const workingArray = [...originalArrayRef.current];
      generatorRef.current = algorithm.execute(workingArray);
      const steps: AnimationStep[] = [];
      const arrayStates: number[][] = [[...workingArray]];
      
      let result = generatorRef.current.next();
      while (!result.done) {
        steps.push(result.value);
        
        // Apply the step to working array to track actual state
        const step = result.value;
        if (step.type === 'swap' && step.indices && step.indices.length === 2) {
          const [i, j] = step.indices;
          [workingArray[i], workingArray[j]] = [workingArray[j], workingArray[i]];
        } else if (step.type === 'set' && step.indices && step.indices.length === 1 && step.values) {
          workingArray[step.indices[0]] = step.values[0];
        }
        
        arrayStates.push([...workingArray]);
        result = generatorRef.current.next();
      }
      
      allStepsRef.current = steps;
      (allStepsRef.current as any).arrayStates = arrayStates;
      currentStepIndexRef.current = -1;
    }

    // Move to next step
    if (currentStepIndexRef.current < allStepsRef.current.length - 1) {
      currentStepIndexRef.current++;
      const step = allStepsRef.current[currentStepIndexRef.current];
      const arrayStates = (allStepsRef.current as any).arrayStates;

      // Update displayed array to match the state after this step
      if (arrayStates && arrayStates[currentStepIndexRef.current + 1]) {
        setDisplayArray([...arrayStates[currentStepIndexRef.current + 1]]);
      }

      const newHighlights: { [key: number]: string } = {};
      if (step.indices) {
        step.indices.forEach((idx: number) => {
          newHighlights[idx] = step.type;
        });
      }

      setHighlightedIndices(newHighlights);
      setCurrentStep(step.message || '');
    }
  };

  const handleStepBack = () => {
    if (!algorithm || isPlaying || currentStepIndexRef.current <= 0) return;

    currentStepIndexRef.current--;
    const step = allStepsRef.current[currentStepIndexRef.current];
    const arrayStates = (allStepsRef.current as any).arrayStates;

    // Update displayed array to match the state after this step
    if (arrayStates && arrayStates[currentStepIndexRef.current + 1]) {
      setDisplayArray([...arrayStates[currentStepIndexRef.current + 1]]);
    }

    const newHighlights: { [key: number]: string } = {};
    if (step.indices) {
      step.indices.forEach((idx: number) => {
        newHighlights[idx] = step.type;
      });
    }

    setHighlightedIndices(newHighlights);
    setCurrentStep(step.message || '');
  };

  const handleArraySizeChange = (newSize: number) => {
    setArraySize(newSize);
    handleReset();
  };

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
          <VisualizerCanvas
            array={displayArray}
            highlightedIndices={highlightedIndices}
            width={800}
            height={400}
          />

          <ControlPanel
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onReset={handleReset}
            onStepForward={handleStepForward}
            onStepBack={handleStepBack}
            speed={speed}
            onSpeedChange={setSpeed}
            arraySize={arraySize}
            onArraySizeChange={handleArraySizeChange}
            onGenerateArray={generateNewArray}
          />
        </div>

        {/* Algorithm Info Sidebar */}
        <div className="lg:col-span-1">
          <AlgorithmInfo algorithm={algorithm} currentStep={currentStep} />
        </div>
      </div>
    </div>
  );
}
