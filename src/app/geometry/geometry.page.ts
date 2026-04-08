import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { squareOutline, cubeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-geometry',
  templateUrl: './geometry.page.html',
  styleUrls: ['./geometry.page.scss'],
  standalone: true,
  imports: [IonContent, IonIcon, CommonModule, FormsModule]
})
export class GeometryPage implements OnInit {

  dimensions = [
    {
      id: '2D',
      label: '2D Shapes',
      subtitle: 'Area, Perimeter & more',
      icon: squareOutline,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: '3D',
      label: '3D Shapes',
      subtitle: 'Volume, Surface Area & more',
      icon: cubeOutline,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  ];

  constructor(private router: Router) {
    addIcons({ squareOutline, cubeOutline });
  }

  ngOnInit() { }

  select(dim: any) {
    this.router.navigate(['/geometry-list'], { queryParams: { dimension: dim.id } });
  }
}
