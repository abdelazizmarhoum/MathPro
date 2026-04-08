import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonDatetime, IonButton, IonIcon, IonSegment, IonSegmentButton, IonLabel,
    IonItem, IonInput, IonButtons, IonBackButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendarOutline, arrowForwardOutline, addOutline, removeOutline } from 'ionicons/icons';

@Component({
    selector: 'app-date-calculator',
    templateUrl: './date-calculator.page.html',
    styleUrls: ['./date-calculator.page.scss'],
    standalone: true,
    imports: [
        IonContent, IonHeader, IonTitle, IonToolbar,
        IonDatetime, IonButton, IonIcon, IonSegment, IonSegmentButton, IonLabel,
        IonItem, IonInput, IonButtons, IonBackButton,
        CommonModule, FormsModule
    ]
})
export class DateCalculatorPage {
    mode: 'diff' | 'math' = 'diff';

    // Difference Mode
    startDate: string = new Date().toISOString();
    endDate: string = new Date().toISOString();
    diffResult: any = null;

    // Math Mode
    baseDate: string = new Date().toISOString();
    mathOperation: 'add' | 'sub' = 'add';
    years: number = 0;
    months: number = 0;
    days: number = 0;
    mathResult: Date | null = null;

    constructor() {
        addIcons({ calendarOutline, arrowForwardOutline, addOutline, removeOutline });
    }

    calculateDiff() {
        const start = new Date(this.startDate);
        const end = new Date(this.endDate);

        // Ensure start is before end for simple logic
        const s = start < end ? start : end;
        const e = start < end ? end : start;

        let y = e.getFullYear() - s.getFullYear();
        let m = e.getMonth() - s.getMonth();
        let d = e.getDate() - s.getDate();

        if (d < 0) {
            m--;
            const prevMonth = new Date(e.getFullYear(), e.getMonth(), 0);
            d += prevMonth.getDate();
        }
        if (m < 0) {
            y--;
            m += 12;
        }

        const diffTime = Math.abs(end.getTime() - start.getTime());
        const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        this.diffResult = { y, m, d, totalDays };
    }

    calculateMath() {
        const date = new Date(this.baseDate);
        const mult = this.mathOperation === 'add' ? 1 : -1;

        date.setFullYear(date.getFullYear() + (this.years * mult));
        date.setMonth(date.getMonth() + (this.months * mult));
        date.setDate(date.getDate() + (this.days * mult));

        this.mathResult = date;
    }
}
