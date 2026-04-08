import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonList, IonItem, IonLabel, IonToggle, IonIcon, IonNote
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { moonOutline, sunnyOutline, informationCircleOutline, colorPaletteOutline } from 'ionicons/icons';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonList, IonItem, IonLabel, IonToggle, IonIcon, IonNote,
    CommonModule, FormsModule
  ]
})
export class SettingsPage implements OnInit {
  get isDark() { return this.theme.isDark; }

  constructor(public theme: ThemeService) {
    addIcons({ moonOutline, sunnyOutline, informationCircleOutline, colorPaletteOutline });
  }

  ngOnInit() { }

  onThemeChange(event: any) {
    this.theme.setDark(event.detail.checked);
  }
}
