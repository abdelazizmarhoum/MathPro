import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

import {
  IonFooter,
  IonToolbar,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import {
  homeOutline,
  searchOutline,
  notificationsOutline,
  add,
  calculatorOutline,
  flaskOutline,
  swapVerticalOutline,
  shapesOutline,
  settingsOutline
} from 'ionicons/icons';






@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonFooter,
    IonToolbar,
    IonTabs,
    IonTabBar,
    IonTabButton,
    IonIcon,
    IonLabel,
    RouterLink,
    RouterLinkActive
  ]

})

export class NavComponent implements OnInit {
  navItems = [
    { icon: homeOutline, label: 'Home', tab: 'home' },
    { icon: calculatorOutline, label: 'Calc', tab: 'calculator' },
    { icon: flaskOutline, label: 'Sci', tab: 'scientific-calculator' },
    { icon: swapVerticalOutline, label: 'Units', tab: 'measurement-converting-units' },
    { icon: shapesOutline, label: 'Geometry', tab: 'geometry' },
    { icon: settingsOutline, label: 'Settings', tab: 'settings' }





  ];

  constructor() {
    addIcons({ homeOutline, searchOutline, notificationsOutline, add, calculatorOutline, flaskOutline, swapVerticalOutline, shapesOutline, settingsOutline });


  }

  ngOnInit() { }
}

