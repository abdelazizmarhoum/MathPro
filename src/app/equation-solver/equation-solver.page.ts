import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonButton, IonIcon, IonInput
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { flashOutline, refreshOutline, chevronForwardOutline } from 'ionicons/icons';
import nerdamer from 'nerdamer';
import 'nerdamer/Algebra';
import 'nerdamer/Calculus';
import 'nerdamer/Solve';

// Helper to get the nerdamer function regardless of import style
const n = (nerdamer as any).default || nerdamer;


export interface SolverStep {
    title: string;
    math: string;
    explanation: string;
}

export interface SolverResult {
    type: string;
    roots: string[];
    steps: SolverStep[];
    error?: string;
}

@Component({
    selector: 'app-equation-solver',
    templateUrl: './equation-solver.page.html',
    styleUrls: ['./equation-solver.page.scss'],
    standalone: true,
    imports: [
        IonContent, IonHeader, IonTitle, IonToolbar,
        IonButton, IonIcon, IonInput,
        CommonModule, FormsModule
    ]
})
export class EquationSolverPage {
    equationInput = '';
    result: SolverResult | null = null;
    solved = false;

    examples = [
        '2x + 5 = 11',
        'x^2 - 5x + 6 = 0',
        'x^3 - 6x^2 + 11x - 6 = 0',
        'x^4 - 1 = 0',
        'sin(x) = 0'
    ];

    constructor() {
        addIcons({ flashOutline, refreshOutline, chevronForwardOutline });
    }

    useExample(ex: string) {
        this.equationInput = ex;
        this.solved = false;
        this.result = null;
    }

    solve() {
        const raw = this.equationInput.trim();
        if (!raw) return;

        try {
            this.generateResult(raw);
            this.solved = true;
        } catch (e: any) {
            this.result = {
                type: 'Error',
                roots: [],
                steps: [],
                error: e.message || 'Could not parse equation. Check the format.'
            };
            this.solved = true;
        }
    }

    reset() {
        this.equationInput = '';
        this.result = null;
        this.solved = false;
    }

    private generateResult(input: string) {
        // Normalize: Nerdamer likes ^2 instead of ²
        let normalized = input
            .replace(/\s+/g, '')
            .replace(/²/g, '^2')
            .replace(/³/g, '^3')
            .replace(/x2/g, 'x^2')
            .replace(/x3/g, 'x^3');

        let eqStr = normalized;
        if (normalized.includes('=')) {
            const parts = normalized.split('=');
            eqStr = `(${parts[0]}) - (${parts[1]})`;
        }

        const steps: SolverStep[] = [];

        // Initial Expression
        steps.push({
            title: 'Standardizing Equation',
            math: `${eqStr.replace(/\^/g, '')} = 0`, // Simple display tweak
            explanation: `We move all terms to the left side to set the equation to zero: f(x) = 0.`
        });

        // Step 2: Simplify
        const simplified = n(eqStr).simplify().toString();
        steps.push({
            title: 'Simplifying',
            math: `${simplified} = 0`,
            explanation: `Combine like terms and simplify the expression for easier calculation.`
        });

        // Step 3: Solve
        const sol = n.solve(eqStr, 'x');
        const roots = sol.toString();


        let rootsArray: string[] = [];
        if (roots.startsWith('[') && roots.endsWith(']')) {
            rootsArray = roots.substring(1, roots.length - 1).split(',').map((r: string) => r.trim());
        } else {
            rootsArray = [roots];
        }

        steps.push({
            title: 'Applying Solver',
            math: `x ∈ {${rootsArray.join(', ')}}`,
            explanation: `Using symbolic solving methods to find the roots of the equation.`
        });

        // Step 4: Finalize
        this.result = {
            type: 'General Equation',
            roots: rootsArray.map(r => `x = ${r}`),
            steps: steps
        };
    }
}
