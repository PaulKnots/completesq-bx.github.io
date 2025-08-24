
import React from 'react';

interface ExplanationProps {
    b: number;
    c: number;
    bHalf: number;
    bHalfSquared: number;
    step: number;
}

const ExplanationStep: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="transition-opacity duration-500">
        <h3 className="text-xl font-semibold text-cyan-400 mb-2">{title}</h3>
        <div className="space-y-3 text-slate-300">{children}</div>
    </div>
);

const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <code className="bg-slate-900/70 text-amber-300 px-2 py-1 rounded-md font-mono">{children}</code>
);

const Explanation: React.FC<ExplanationProps> = ({ b, c, bHalf, bHalfSquared, step }) => {
    const steps = [
        <ExplanationStep key={0} title="Step 0: The Initial Equation">
            <p>We start with our quadratic equation. For the visualization, we focus on the <Code>x²</Code> and <Code>bx</Code> terms.</p>
            <p>The blue square represents <Code>x²</Code>, and the green rectangle represents <Code>{b}x</Code>.</p>
            <p className="font-mono text-lg pt-2">x² + {b}x + {c} = 0</p>
        </ExplanationStep>,
        <ExplanationStep key={1} title="Step 1: Split the 'bx' term">
            <p>To start forming a square, we split the green <Code>{b}x</Code> rectangle into two equal pieces.</p>
            <p>Each new piece has an area of <Code>({b}/2)x</Code>, which is <Code>{bHalf}x</Code>.</p>
            <p className="font-mono text-lg pt-2">x² + {bHalf}x + {bHalf}x</p>
        </ExplanationStep>,
        <ExplanationStep key={2} title="Step 2: Your Turn to Rearrange!">
            <p>Drag the second green rectangle to the bottom of the blue square.</p>
            <p>You will see a dashed outline showing you where to place it. This arrangement gets us closer to forming a large square.</p>
            <p>Notice the small corner piece that will be missing!</p>
        </ExplanationStep>,
        <ExplanationStep key={3} title="Step 3: The Almost-Square">
            <p>Great! You've formed a larger, incomplete square with sides of length <Code>x + {bHalf}</Code>.</p>
            <p>The next step is to find the area of the missing corner piece that will "complete" our square.</p>
        </ExplanationStep>,
        <ExplanationStep key={4} title="Step 4: Complete the Square">
            <p>To fill the missing corner, we add a small red square. Its sides are both <Code>b/2</Code> (which is <Code>{bHalf}</Code>).</p>
            <p>Its area is <Code>({bHalf})² = {bHalfSquared}</Code>. This is the value we need to add to "complete the square".</p>
            <p className="font-mono text-lg pt-2">(x + {bHalf})² = x² + {b}x + {bHalfSquared}</p>
        </ExplanationStep>,
        <ExplanationStep key={5} title="Step 5: Solve the Equation">
            <p>We added <Code>{bHalfSquared}</Code> to one side, so we must add it to the other side to keep the equation balanced.</p>
            <p className="font-mono text-slate-400 text-sm">x² + {b}x = {-c}</p>
            <p className="font-mono text-slate-400 text-sm">x² + {b}x + <span className="text-red-400">{bHalfSquared}</span> = {-c} + <span className="text-red-400">{bHalfSquared}</span></p>
            <p>Now we substitute our completed square:</p>
            <p className="font-mono text-lg pt-2">(x + {bHalf})² = {-c + bHalfSquared}</p>
        </ExplanationStep>,
    ];

    return (
        <div className="mt-8 pt-6 border-t border-slate-700">
             <h2 className="text-2xl font-semibold text-white mb-4">3. Explanation</h2>
            {steps[step]}
        </div>
    );
};

export default Explanation;
