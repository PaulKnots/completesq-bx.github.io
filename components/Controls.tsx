
import React from 'react';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { ResetIcon } from './icons/ResetIcon';

interface ControlsProps {
    bValue: number;
    cValue: number;
    step: number;
    maxSteps: number;
    error: string;
    isPiecePlaced: boolean;
    onBChange: (value: number) => void;
    onCChange: (value: number) => void;
    onNext: () => void;
    onPrev: () => void;
    onReset: () => void;
}

const Controls: React.FC<ControlsProps> = ({ bValue, cValue, step, maxSteps, error, isPiecePlaced, onBChange, onCChange, onNext, onPrev, onReset }) => {
    const isNextDisabled = step === maxSteps || (step === 2 && !isPiecePlaced);
    
    return (
        <div className="w-full">
            <h2 className="text-2xl font-semibold text-white mb-4">1. Enter Coefficients</h2>
            <div className="flex items-center space-x-2 text-2xl font-mono p-4 bg-slate-900/50 rounded-lg mb-4">
                <span className="text-slate-300">x² +</span>
                <input
                    type="number"
                    value={bValue}
                    onChange={(e) => onBChange(parseFloat(e.target.value) || 0)}
                    className="bg-transparent w-20 text-cyan-400 text-center font-bold text-3xl focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-md"
                    aria-label="Coefficient b"
                />
                <span className="text-slate-300">x +</span>
                <input
                    type="number"
                    value={cValue}
                    onChange={(e) => onCChange(parseFloat(e.target.value) || 0)}
                    className="bg-transparent w-20 text-cyan-400 text-center font-bold text-3xl focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-md"
                    aria-label="Coefficient c"
                />
                <span className="text-slate-300">= 0</span>
            </div>
             {error && <p className="text-red-400 text-sm mt-2 mb-4">{error}</p>}
            
            <h2 className="text-2xl font-semibold text-white mb-4 mt-8">2. Control Visualization</h2>
            <div className="flex items-center space-x-4">
                 <button
                    onClick={onPrev}
                    disabled={step === 0}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg shadow-md hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors duration-200"
                    aria-label="Previous Step"
                >
                    <ArrowLeftIcon />
                    Prev
                </button>
                <button
                    onClick={onNext}
                    disabled={isNextDisabled}
                    className="flex-grow flex items-center justify-center gap-2 px-6 py-2 bg-cyan-600 text-white font-bold rounded-lg shadow-lg hover:bg-cyan-500 disabled:bg-cyan-800/50 disabled:text-cyan-400/50 disabled:cursor-not-allowed transition-colors duration-200"
                    aria-label="Next Step"
                >
                    Next
                    <ArrowRightIcon />
                </button>
                 <button
                    onClick={onReset}
                    className="p-3 bg-slate-700 text-white rounded-lg shadow-md hover:bg-slate-600 disabled:opacity-50 transition-colors duration-200"
                    aria-label="Reset Visualization"
                 >
                    <ResetIcon />
                </button>
            </div>
            <div className="flex justify-center mt-4">
              <div className="flex space-x-2">
                {Array.from({ length: maxSteps + 1 }).map((_, i) => (
                  <div key={i} className={`w-3 h-3 rounded-full transition-colors ${step >= i ? 'bg-cyan-400' : 'bg-slate-600'}`}></div>
                ))}
              </div>
            </div>
        </div>
    );
};

export default Controls;
