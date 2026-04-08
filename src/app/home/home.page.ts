import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  calculatorOutline, flaskOutline, swapVerticalOutline,
  shapesOutline, chevronForwardOutline, settingsOutline,
  codeSlashOutline, listOutline, calendarOutline
} from 'ionicons/icons';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonContent, IonIcon, CommonModule],
})
export class HomePage {

  tools = [
    { name: 'Calculator', description: 'Standard expression calculator', icon: calculatorOutline, route: '/calculator' },
    { name: 'Scientific Calc', description: 'Advanced math & functions', icon: flaskOutline, route: '/scientific-calculator' },
    { name: 'Unit Converter', description: '13+ categories of conversions', icon: swapVerticalOutline, route: '/measurement-converting-units' },
    { name: 'Geometry', description: '2D & 3D shape calculator', icon: shapesOutline, route: '/geometry' },
    { name: 'Equation Solver', description: 'Linear, quadratic & cubic — step by step', icon: codeSlashOutline, route: '/equation-solver' },
    { name: 'Number Converter', description: 'Bases, Roman, Words & Place Value', icon: listOutline, route: '/number-converter' },
    { name: 'Date & Time', description: 'Age, difference & global time', icon: calendarOutline, route: '/date' },
  ];


  stats = [
    { label: 'Tools', value: '6' },

    { label: 'Shapes', value: '15' },
    { label: 'Units', value: '13+' },
  ];

  constructor(private router: Router) {
    addIcons({ calculatorOutline, flaskOutline, swapVerticalOutline, shapesOutline, chevronForwardOutline, settingsOutline, codeSlashOutline, listOutline, calendarOutline });

  }

  navigate(route: string) {
    this.router.navigate([route]);
  }
}
