import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon
} from '@ionic/angular/standalone';


@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.page.html',
  styleUrls: ['./calculator.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonGrid,
    IonRow,
    IonCol,
    IonIcon,
    CommonModule,
    FormsModule
  ]
})
export class CalculatorPage implements OnInit {
  expression = '';
  result = '';
  isEvaluated = false;

  constructor() { }

  ngOnInit() { }

  appendNumber(num: string) {
    if (this.isEvaluated) {
      this.expression = num;
      this.isEvaluated = false;
    } else {
      this.expression += num;
    }
  }

  setOperator(op: string) {
    if (this.isEvaluated) {
      this.expression = this.result + op;
      this.isEvaluated = false;
    } else {
      // Prevent leading operators except minus
      if (this.expression === '' && (op === '*' || op === '/')) return;

      const lastChar = this.expression.slice(-1);
      if (['+', '-', '*', '/'].includes(lastChar)) {
        this.expression = this.expression.slice(0, -1) + op;
      } else {
        this.expression += op;
      }
    }
  }

  calculate() {
    if (!this.expression) return;

    try {
      // Basic sanitization: only allow numbers and specified operators
      const sanitizedExpression = this.expression.replace(/[^-+*/().0-9]/g, '');
      const evaluated = eval(sanitizedExpression);
      this.result = String(evaluated);
      this.expression = this.result;
      this.isEvaluated = true;
    } catch (error) {
      this.result = 'Error';
      this.expression = 'Error';
    }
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


