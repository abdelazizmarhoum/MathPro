import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonDatetime, IonIcon, IonSearchbar, IonList, IonItem, IonLabel,
    IonModal, IonButton, IonButtons, IonBackButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
    globeOutline, timeOutline, searchOutline,
    swapHorizontalOutline, closeOutline, informationCircleOutline
} from 'ionicons/icons';

interface Timezone {
    name: string;
    offset: string;
    tzName: string;
    region?: string; // Added region property
}

@Component({
    selector: 'app-timezone-converter',
    templateUrl: './timezone-converter.page.html',
    styleUrls: ['./timezone-converter.page.scss'],
    standalone: true,
    imports: [
        IonContent, IonHeader, IonTitle, IonToolbar,
        IonDatetime, IonIcon, IonSearchbar, IonList, IonItem, IonLabel,
        IonModal, IonButton, IonButtons, IonBackButton,
        CommonModule, FormsModule
    ]
})
export class TimezoneConverterPage implements OnInit {
    selectedTime: string = new Date().toISOString();
    searchQuery: string = '';

    private allTimezones: Timezone[] = [];
    filteredTimezones: Timezone[] = [];
    selectedTz: any = null;
    isModalOpen = false;

    constructor() {
        addIcons({
            globeOutline, timeOutline, searchOutline,
            swapHorizontalOutline, closeOutline, informationCircleOutline
        });
    }

    ngOnInit() {
        this.initializeTimezones();
    }

    selectTimezone(tz: any) {
        this.selectedTz = {
            ...tz,
            fullName: this.getFullTzName(tz.tzName),
            relativeTime: this.getRelativeTime(tz.tzName),
            day: this.getConvertedDay(tz.tzName)
        };
        this.isModalOpen = true;
    }

    private getFullTzName(tzName: string): string {
        try {
            return new Intl.DateTimeFormat('en-US', {
                timeZone: tzName,
                timeZoneName: 'long'
            }).formatToParts(new Date())
                .find(p => p.type === 'timeZoneName')?.value || tzName;
        } catch (e) {
            return tzName;
        }
    }

    private getRelativeTime(tzName: string): string {
        try {
            const now = new Date();
            const localTime = now.getTime();

            // Get target time string and parse it back to get offset
            const targetStr = now.toLocaleString('en-US', { timeZone: tzName });
            const targetTime = new Date(targetStr).getTime();

            const diffHrs = Math.round((targetTime - localTime) / (1000 * 60 * 60));

            if (diffHrs === 0) return 'Same as your local time';
            const absHrs = Math.abs(diffHrs);
            const direction = diffHrs > 0 ? 'ahead of' : 'behind';
            return `${absHrs} ${absHrs === 1 ? 'hour' : 'hours'} ${direction} you`;
        } catch (e) {
            return '';
        }
    }

    private getConvertedDay(tzName: string): string {
        try {
            return new Intl.DateTimeFormat('en-US', {
                timeZone: tzName,
                weekday: 'long'
            }).format(new Date(this.selectedTime));
        } catch (e) {
            return '';
        }
    }

    private initializeTimezones() {
        // Get all supported IANA timezones
        const tzNames = (Intl as any).supportedValuesOf('timeZone');

        this.allTimezones = tzNames.map((name: string) => {
            // Create a display name (City, Country/Region)
            const parts = name.split('/');
            const cityName = parts[parts.length - 1].replace(/_/g, ' ');
            const region = parts.length > 1 ? parts[0] : '';

            return {
                name: cityName,
                tzName: name,
                region: region,
                offset: this.getOffset(name)
            };
        }).sort((a: any, b: any) => a.name.localeCompare(b.name));

        this.filteredTimezones = this.allTimezones.slice(0, 50); // Show top 50 initially
    }

    private getOffset(tzName: string): string {
        try {
            const now = new Date();
            const parts = new Intl.DateTimeFormat('en-US', {
                timeZone: tzName,
                timeZoneName: 'shortOffset'
            }).formatToParts(now);
            const tzPart = parts.find(p => p.type === 'timeZoneName');
            return tzPart ? tzPart.value : 'GMT';
        } catch (e) {
            return 'GMT';
        }
    }

    onSearch() {
        const query = this.searchQuery.toLowerCase().trim();
        if (!query) {
            this.filteredTimezones = this.allTimezones.slice(0, 50);
            return;
        }

        this.filteredTimezones = this.allTimezones.filter(tz =>
            tz.name.toLowerCase().includes(query) ||
            tz.tzName.toLowerCase().includes(query) ||
            (tz as any).region?.toLowerCase().includes(query)
        ).slice(0, 100); // Limit results for performance
    }

    getConvertedTime(tzName: string): string {
        try {
            const options: Intl.DateTimeFormatOptions = {
                timeZone: tzName,
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            };
            return new Intl.DateTimeFormat('en-US', options).format(new Date(this.selectedTime));
        } catch (e) {
            return '--:--';
        }
    }

    getConvertedDate(tzName: string): string {
        try {
            const options: Intl.DateTimeFormatOptions = {
                timeZone: tzName,
                month: 'short',
                day: 'numeric'
            };
            return new Intl.DateTimeFormat('en-US', options).format(new Date(this.selectedTime));
        } catch (e) {
            return '--- --';
        }
    }
}
