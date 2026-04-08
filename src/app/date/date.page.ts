import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonIcon, IonGrid, IonRow, IonCol, IonButtons, IonBackButton
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
    calendarNumberOutline, hourglassOutline, globeOutline,
    chevronForwardOutline
} from 'ionicons/icons';

@Component({
    selector: 'app-date',
    templateUrl: './date.page.html',
    styleUrls: ['./date.page.scss'],
    standalone: true,
    imports: [
        IonContent, IonHeader, IonTitle, IonToolbar,
        IonIcon, IonGrid, IonRow, IonCol, IonButtons, IonBackButton,
        CommonModule
    ]
})
export class DatePage {
    tools = [
        {
            name: 'Age Calculator',
            description: 'Calculate your exact age and next birthday',
            icon: calendarNumberOutline,
            route: '/age-calculator',
            color: '#6366f1'
        },
        {
            name: 'Date Calculator',
            description: 'Add, subtract or find difference between dates',
            icon: hourglassOutline,
            route: '/date-calculator',
            color: '#8b5cf6'
        },
        {
            name: 'Timezone Converter',
            description: 'Convert time between different time zones',
            icon: globeOutline,
            route: '/timezone-converter',
            color: '#a855f7'
        }
    ];

    constructor(private router: Router) {
        addIcons({
            calendarNumberOutline, hourglassOutline, globeOutline,
            chevronForwardOutline
        });
    }

    navigate(route: string) {
        this.router.navigate([route]);
    }
}
