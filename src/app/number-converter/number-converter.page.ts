import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonLabel, IonInput, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { listOutline } from 'ionicons/icons';

@Component({
  selector: 'app-number-converter',
  templateUrl: './number-converter.page.html',
  styleUrls: ['./number-converter.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonLabel, IonInput, IonIcon,
    CommonModule, FormsModule
  ]
})
export class NumberConverterPage {
  inputNumber: number | null = null;

  constructor() {
    addIcons({ listOutline });
  }

  results = {
    words: '',
    binary: '',
    roman: '',
    notation: '',
    hex: '',
    decimal: '',
    octal: '',
    breakdown: [] as { place: string; value: string }[]
  };

  onInputChange() {
    if (this.inputNumber === null || isNaN(this.inputNumber)) {
      this.clearResults();
      return;
    }

    const num = Math.floor(Math.abs(this.inputNumber));

    this.results.decimal = num.toString();
    this.results.binary = num.toString(2);
    this.results.octal = num.toString(8);
    this.results.hex = num.toString(16).toUpperCase();
    this.results.notation = num.toExponential(2);
    this.results.roman = this.convertToRoman(num);
    this.results.words = this.convertToWords(num);
    this.results.breakdown = this.getBreakdown(num);
  }

  private clearResults() {
    this.results = {
      words: '',
      binary: '',
      roman: '',
      notation: '',
      hex: '',
      decimal: '',
      octal: '',
      breakdown: []
    };
  }

  private convertToRoman(num: number): string {
    if (num <= 0 || num >= 4000) return 'N/A (1-3999)';
    const lookup: { [key: string]: number } = {
      M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90,
      L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1
    };
    let roman = '';
    for (const i in lookup) {
      while (num >= lookup[i]) {
        roman += i;
        num -= lookup[i];
      }
    }
    return roman;
  }

  private convertToWords(num: number): string {
    if (num === 0) return 'zero';
    const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];

    const convertChunk = (n: number): string => {
      let s = '';
      if (n >= 100) {
        s += ones[Math.floor(n / 100)] + ' hundred ';
        n %= 100;
      }
      if (n >= 20) {
        s += tens[Math.floor(n / 10)] + (n % 10 !== 0 ? '-' + ones[n % 10] : '');
      } else if (n >= 10) {
        s += teens[n - 10];
      } else if (n > 0) {
        s += ones[n];
      }
      return s.trim();
    };

    const chunks = [
      { unit: 'billion', val: 1000000000 },
      { unit: 'million', val: 1000000 },
      { unit: 'thousand', val: 1000 },
      { unit: '', val: 1 }
    ];

    let result = '';
    for (const chunk of chunks) {
      if (num >= chunk.val) {
        const count = Math.floor(num / chunk.val);
        result += convertChunk(count) + ' ' + chunk.unit + ' ';
        num %= chunk.val;
      }
    }
    return result.trim();
  }

  private getBreakdown(num: number): { place: string; value: string }[] {
    const s = num.toString();
    const len = s.length;
    const places = [
      'ones', 'tens', 'hundreds', 'thousands', 'tens of thousand',
      'hundreds of thousand', 'millions', 'tens of million', 'hundreds of million', 'billions'
    ];

    const breakdown = [];
    for (let i = 0; i < len; i++) {
      const digit = parseInt(s[i]);
      if (digit !== 0) {
        const power = len - 1 - i;
        const val = digit * Math.pow(10, power);
        breakdown.push({
          place: places[power] || `10^${power}`,
          value: val.toLocaleString()
        });
      }
    }
    return breakdown;
  }
}
