import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonDatetime, IonButton, IonIcon, IonCard, IonCardContent,
    IonButtons, IonBackButton
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { personOutline, giftOutline, timeOutline, calendarOutline } from 'ionicons/icons';

interface AgeResult {
    years: number;
    months: number;
    days: number;
    totalDays: number;
    nextBirthdayDays: number;
    zodiac: string;
}

@Component({
    selector: 'app-age-calculator',
    templateUrl: './age-calculator.page.html',
    styleUrls: ['./age-calculator.page.scss'],
    standalone: true,
    imports: [
        IonContent, IonHeader, IonTitle, IonToolbar,
        IonDatetime, IonButton, IonIcon, IonCard, IonCardContent,
        IonButtons, IonBackButton,
        CommonModule, FormsModule
    ]
})
export class AgeCalculatorPage {
    birthDate: string = new Date().toISOString();
    result: AgeResult | null = null;

    constructor() {
        addIcons({ personOutline, giftOutline, timeOutline, calendarOutline });
    }

    calculateAge() {
        const today = new Date();
        const dob = new Date(this.birthDate);

        let years = today.getFullYear() - dob.getFullYear();
        let months = today.getMonth() - dob.getMonth();
        let days = today.getDate() - dob.getDate();

        if (days < 0) {
            months--;
            const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += prevMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        // Total Days
        const diffTime = Math.abs(today.getTime() - dob.getTime());
        const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        // Next Birthday
        let nextBirthday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
        if (nextBirthday < today) {
            nextBirthday.setFullYear(today.getFullYear() + 1);
        }
        const nextBdayDiff = nextBirthday.getTime() - today.getTime();
        const nextBirthdayDays = Math.ceil(nextBdayDiff / (1000 * 60 * 60 * 24));

        this.result = {
            years,
            months,
            days,
            totalDays,
            nextBirthdayDays,
            zodiac: this.getZodiacSign(dob.getDate(), dob.getMonth() + 1)
        };
    }

    private getZodiacSign(day: number, month: number): string {
        const signs = [
            { name: 'Capricorn', start: [12, 22] },
            { name: 'Aquarius', start: [1, 20] },
            { name: 'Pisces', start: [2, 19] },
            { name: 'Aries', start: [3, 21] },
            { name: 'Taurus', start: [4, 20] },
            { name: 'Gemini', start: [5, 21] },
            { name: 'Cancer', start: [6, 21] },
            { name: 'Leo', start: [7, 23] },
            { name: 'Virgo', start: [8, 23] },
            { name: 'Libra', start: [9, 23] },
            { name: 'Scorpio', start: [10, 23] },
            { name: 'Sagittarius', start: [11, 22] },
            { name: 'Capricorn', start: [12, 22] }
        ];

        for (let i = 0; i < signs.length; i++) {
            const current = signs[i];
            const next = signs[i + 1] || signs[0];

            // Match if (month == currentMonth and day >= currentDay) OR (month == nextMonth and day < nextDay)
            if ((month === current.start[0] && day >= current.start[1]) ||
                (month === (current.start[0] % 12 + 1) && day < (next.start[1]))) {
                return current.name;
            }
        }
        return 'Unknown';
    }
}
