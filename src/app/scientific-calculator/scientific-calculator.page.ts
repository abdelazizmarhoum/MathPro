import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-scientific-calculator',
  templateUrl: './scientific-calculator.page.html',
  styleUrls: ['./scientific-calculator.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonIcon,
    CommonModule,
    FormsModule
  ]
})
export class ScientificCalculatorPage implements OnInit {
  expression = '';
  result = '';
  isEvaluated = false;

  constructor() { }

  ngOnInit() { }

  append(value: string) {
    if (this.isEvaluated) {
      if (['+', '-', '*', '/'].includes(value)) {
        this.expression = this.result + value;
      } else {
        this.expression = value;
      }
      this.isEvaluated = false;
    } else {
      this.expression += value;
    }
  }

  appendFunction(func: string) {
    if (this.isEvaluated) {
      this.expression = func + '(';
      this.isEvaluated = false;
    } else {
      this.expression += func + '(';
    }
  }

  calculate() {
    if (!this.expression) return;

    try {
      let evalExpr = this.expression;

      // Constants
      evalExpr = evalExpr.replace(/π/g, 'Math.PI');
      evalExpr = evalExpr.replace(/e/g, 'Math.E');
      evalExpr = evalExpr.replace(/τ/g, '(Math.PI * 2)');
      evalExpr = evalExpr.replace(/φ/g, '((1 + Math.sqrt(5)) / 2)');

      // Trig & Inverse Trig
      evalExpr = evalExpr.replace(/asin\(/g, 'Math.asin(');
      evalExpr = evalExpr.replace(/acos\(/g, 'Math.acos(');
      evalExpr = evalExpr.replace(/atan\(/g, 'Math.atan(');
      evalExpr = evalExpr.replace(/sin\(/g, 'Math.sin(');
      evalExpr = evalExpr.replace(/cos\(/g, 'Math.cos(');
      evalExpr = evalExpr.replace(/tan\(/g, 'Math.tan(');

      // Hyperbolic
      evalExpr = evalExpr.replace(/sinh\(/g, 'Math.sinh(');
      evalExpr = evalExpr.replace(/cosh\(/g, 'Math.cosh(');
      evalExpr = evalExpr.replace(/tanh\(/g, 'Math.tanh(');

      // Other Math
      evalExpr = evalExpr.replace(/log\(/g, 'Math.log10(');
      evalExpr = evalExpr.replace(/ln\(/g, 'Math.log(');
      evalExpr = evalExpr.replace(/sqrt\(/g, 'Math.sqrt(');
      evalExpr = evalExpr.replace(/abs\(/g, 'Math.abs(');
      evalExpr = evalExpr.replace(/exp\(/g, 'Math.exp(');
      evalExpr = evalExpr.replace(/\^/g, '**');

      // Factorial handling (digit followed by !)
      evalExpr = evalExpr.replace(/(\d+)!/g, (match, n) => String(this.fact(Number(n))));

      const evaluated = eval(evalExpr);
      this.result = String(Number(evaluated).toFixed(8).replace(/\.?0+$/, ''));
      this.expression = this.result;
      this.isEvaluated = true;
    } catch (error) {
      this.result = 'Error';
      this.expression = 'Error';
    }
  }

  private fact(n: number): number {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  }

  clear() {
    this.expression = '';
    this.result = '';
    this.isEvaluated = false;
  }

  delete() {
    if (this.isEvaluated) {
      this.clear();
    } else {
      this.expression = this.expression.slice(0, -1);
    }
  }
}


