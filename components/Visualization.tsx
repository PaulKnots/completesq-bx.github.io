
import React, { useState, useEffect, useRef } from 'react';

interface VisualizationProps {
    b: number;
    step: number;
    isPiecePlaced: boolean;
    onPiecePlaced: () => void;
}

const Visualization: React.FC<VisualizationProps> = ({ b, step, isPiecePlaced, onPiecePlaced }) => {
    const bIsValid = b > 0 && b <= 12;
    const xSize = 160; // 10rem, w-40
    const bSize = bIsValid ? (b / 2) * (xSize / 6) : 0; // Scale b relative to a baseline of b=12

    const containerSize = xSize + bSize;
    const containerRef = useRef<HTMLDivElement>(null);
    const pieceRef = useRef<HTMLDivElement>(null);

    const [isDragging, setIsDragging] = useState(false);
    const [pieceStyle, setPieceStyle] = useState<React.CSSProperties>({});
    
    const getPlacedStyle = (animated: boolean): React.CSSProperties => ({
        width: `${bSize}px`,
        height: `${xSize}px`,
        top: `${xSize + bSize}px`,
        left: '0px',
        transform: 'rotate(-90deg)',
        transformOrigin: 'top left',
        transition: animated ? 'all 0.4s ease-in-out' : 'none',
        cursor: 'default',
        zIndex: 10,
    });

    const getInitialStyle = (animated: boolean): React.CSSProperties => ({
        width: `${bSize}px`,
        height: `${xSize}px`,
        top: '0px',
        left: `${xSize}px`,
        transform: 'translateX(-8px)',
        transformOrigin: 'top left',
        transition: animated ? 'all 0.4s ease-in-out' : 'none',
        cursor: step === 2 ? 'grab' : 'default',
        zIndex: 10,
    });

    useEffect(() => {
        if (isPiecePlaced) {
            setPieceStyle(getPlacedStyle(step > 2));
        } else {
            setPieceStyle(getInitialStyle(step > 0));
        }
    }, [step, b, isPiecePlaced]);

    const handleDragStart = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
        if (step !== 2 || isPiecePlaced) return;
        e.preventDefault();

        setIsDragging(true);
        const piece = pieceRef.current;
        const container = containerRef.current;
        if (!piece || !container) return;

        const pieceRect = piece.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        
        const startX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const startY = 'touches' in e ? e.touches[0].clientY : e.clientY;
        
        const offsetX = startX - pieceRect.left;
        const offsetY = startY - pieceRect.top;

        setPieceStyle(prev => ({ ...prev, cursor: 'grabbing', transition: 'none', zIndex: 20 }));

        const handleDragMove = (moveEvent: MouseEvent | TouchEvent) => {
            const moveX = 'touches' in moveEvent ? moveEvent.touches[0].clientX : moveEvent.clientX;
            const moveY = 'touches' in moveEvent ? moveEvent.touches[0].clientY : moveEvent.clientY;
            
            let newLeft = moveX - containerRect.left - offsetX;
            let newTop = moveY - containerRect.top - offsetY;

            setPieceStyle(prev => ({...prev, top: newTop, left: newLeft}));
        };

        const handleDragEnd = () => {
            setIsDragging(false);

            // Drop zone logic
            const currentTop = pieceRef.current?.offsetTop ?? 0;
            const currentLeft = pieceRef.current?.offsetLeft ?? 0;
            const dropZoneTop = xSize;
            const dropZoneLeft = 0;
            
            const distance = Math.sqrt(Math.pow(currentTop - dropZoneTop, 2) + Math.pow(currentLeft - dropZoneLeft, 2));

            if (distance < 75) { // Drop tolerance
                onPiecePlaced();
            } else {
                setPieceStyle(getInitialStyle(true));
            }

            window.removeEventListener('mousemove', handleDragMove);
            window.removeEventListener('mouseup', handleDragEnd);
            window.removeEventListener('touchmove', handleDragMove);
            window.removeEventListener('touchend', handleDragEnd);
        };

        window.addEventListener('mousemove', handleDragMove);
        window.addEventListener('mouseup', handleDragEnd);
        window.addEventListener('touchmove', handleDragMove);
        window.addEventListener('touchend', handleDragEnd);
    };

    return (
        <div ref={containerRef} className="relative" style={{ width: `${containerSize}px`, height: `${containerSize}px` }}>
            {/* x^2 block */}
            <div 
                className="absolute bg-blue-600 flex items-center justify-center transition-all duration-700 ease-in-out" 
                style={{ width: `${xSize}px`, height: `${xSize}px`, top: 0, left: 0 }}
            >
                <span className="text-white text-3xl font-bold">x²</span>
            </div>

            {/* First (b/2)x block */}
            { bIsValid && (
                 <div
                    className={`absolute bg-green-600 flex items-center justify-center transition-all duration-700 ease-in-out ${step < 1 ? 'z-10' : ''}`}
                    style={{
                        width: `${step < 1 ? bSize * 2 : bSize}px`,
                        height: `${xSize}px`,
                        top: 0,
                        left: `${xSize}px`,
                        transform: step === 1 || step === 2 ? 'translateX(8px)' : 'translateX(0)',
                    }}
                 >
                    <span className="text-white text-2xl font-bold opacity-80">{step < 1 ? 'bx' : 'b/2 x'}</span>
                </div>
            )}

            {/* Second (b/2)x block (Draggable) */}
            { bIsValid && step >= 1 && (
                <div
                    ref={pieceRef}
                    className="absolute bg-green-600 flex items-center justify-center select-none"
                    style={pieceStyle}
                    onMouseDown={handleDragStart}
                    onTouchStart={handleDragStart}
                >
                     <span 
                        className="text-white text-2xl font-bold opacity-80 transition-transform duration-300" 
                        style={{transform: isPiecePlaced ? 'rotate(90deg)' : 'none'}}
                    >
                        b/2 x
                    </span>
                </div>
            )}
            
             {/* Drop Zone hint */}
            { bIsValid && step === 2 && !isPiecePlaced && (
                <div
                    className="absolute border-2 border-dashed border-cyan-400/50 rounded-md transition-opacity duration-300"
                    style={{
                        width: `${xSize}px`, height: `${bSize}px`, top: `${xSize}px`, left: 0,
                        opacity: isDragging ? 0.8 : 0.5,
                    }}
                />
            )}

            {/* Completing piece (b/2)^2 */}
            { bIsValid && step >= 4 && (
                <div
                    className={`absolute bg-red-500 flex items-center justify-center transition-opacity duration-500 ease-in-out`}
                    style={{
                        width: `${bSize}px`, height: `${bSize}px`, top: `${xSize}px`, left: `${xSize}px`,
                        opacity: step >= 4 ? 1 : 0,
                    }}
                >
                    <span className="text-white text-xl font-bold">(b/2)²</span>
                </div>
            )}
             
            {/* Labels for sides */}
            <span className={`absolute text-cyan-400 font-mono transition-opacity duration-500`} style={{top: -25, left: xSize / 2 - 5}}>x</span>
            <span className={`absolute text-cyan-400 font-mono transition-opacity duration-500`} style={{top: xSize / 2 - 10, left: -20}}>x</span>
            
            {bIsValid && (step < 2) && (
                <span className={`absolute text-amber-400 font-mono transition-opacity duration-500`} style={{top: -25, left: xSize + (step < 1 ? bSize : bSize / 2) - (step < 1 ? 10 : 20)}}>{step < 1 ? 'b' : 'b/2'}</span>
            )}
            {bIsValid && (step === 1 || (step === 2 && !isPiecePlaced)) && (
                <span className={`absolute text-amber-400 font-mono transition-opacity duration-500`} style={{top: -25, left: xSize + bSize + 10}}>b/2</span>
            )}
            {bIsValid && step >= 3 && (
                <span className={`absolute text-amber-400 font-mono transition-opacity duration-500`} style={{top: -25, left: xSize + bSize/2 - 15}}>b/2</span>
            )}
            {bIsValid && step >= 3 && (
                <span className={`absolute text-amber-400 font-mono transition-opacity duration-500`} style={{top: xSize + bSize/2 - 10, left: -35}}>b/2</span>
            )}

        </div>
    );
};

export default Visualization;
