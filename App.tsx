
import React, { useState, useMemo } from 'react';
import Controls from './components/Controls';
import Visualization from './components/Visualization';
import Explanation from './components/Explanation';

const App: React.FC = () => {
    const [bValue, setBValue] = useState<number>(6);
    const [cValue, setCValue] = useState<number>(-7);
    const [step, setStep] = useState<number>(0);
    const [isPiecePlaced, setIsPiecePlaced] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const maxSteps = 5;

    const resetInteraction = () => {
        setStep(0);
        setIsPiecePlaced(false);
    };

    const handleBChange = (newB: number) => {
        if (newB < 0) {
            setError('Please use a positive "b" value for this visualization.');
            setBValue(0);
        } else if (newB > 12) {
             setError('"b" value is too large for the visualization. Please choose a value up to 12.');
             setBValue(12);
        } else {
            setError('');
            setBValue(newB);
        }
        resetInteraction();
    };

    const handleCChange = (newC: number) => {
        setCValue(newC);
        resetInteraction();
    };

    const handleNextStep = () => {
        setStep(prev => (prev < maxSteps ? prev + 1 : prev));
    };

    const handlePrevStep = () => {
        if (step === 3) {
            setIsPiecePlaced(false);
        }
        setStep(prev => (prev > 0 ? prev - 1 : prev));
    };

    const handleReset = () => {
        resetInteraction();
    };

    const handlePiecePlaced = () => {
        setIsPiecePlaced(true);
        // Automatically move to the next step after successful drop
        setStep(3);
    };
    
    const bHalf = useMemo(() => bValue / 2, [bValue]);
    const bHalfSquared = useMemo(() => (bValue / 2) ** 2, [bValue]);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-8 font-sans">
            <header className="w-full max-w-5xl text-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 mb-2">Completing the Square</h1>
                <p className="text-lg text-slate-400">An Interactive Visualization</p>
            </header>
            
            <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col justify-between">
                    <Controls 
                        bValue={bValue}
                        cValue={cValue}
                        step={step}
                        maxSteps={maxSteps}
                        onBChange={handleBChange}
                        onCChange={handleCChange}
                        onNext={handleNextStep}
                        onPrev={handlePrevStep}
                        onReset={handleReset}
                        error={error}
                        isPiecePlaced={isPiecePlaced}
                    />
                     <Explanation 
                        b={bValue} 
                        c={cValue} 
                        bHalf={bHalf}
                        bHalfSquared={bHalfSquared}
                        step={step} 
                    />
                </div>

                <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl min-h-[400px] sm:min-h-[500px] flex items-center justify-center overflow-hidden">
                    <Visualization 
                        b={bValue} 
                        step={step} 
                        onPiecePlaced={handlePiecePlaced}
                        isPiecePlaced={isPiecePlaced}
                    />
                </div>
            </main>

            <footer className="mt-12 text-center text-slate-500">
                <p>Built with React, TypeScript, and Tailwind CSS.</p>
            </footer>
        </div>
    );
};

export default App;
