import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonIcon, IonBackButton, IonButtons, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  ellipseOutline, squareOutline, triangleOutline, removeCircleOutline,
  reorderFourOutline, gitMergeOutline, cubeOutline,
  layersOutline, arrowBackOutline
} from 'ionicons/icons';


export interface Shape {
  id: string;
  name: string;
  icon: string;
  dimension: string;
}

@Component({
  selector: 'app-geometry-list',
  templateUrl: './geometry-list.page.html',
  styleUrls: ['./geometry-list.page.scss'],
  standalone: true,
  imports: [IonContent, IonIcon, IonBackButton, IonButtons, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class GeometryListPage implements OnInit {
  dimension = '2D';

  shapes2D: Shape[] = [
    { id: 'circle', name: 'Circle', icon: 'ellipse-outline', dimension: '2D' },
    { id: 'square', name: 'Square', icon: 'square-outline', dimension: '2D' },
    { id: 'rectangle', name: 'Rectangle', icon: 'reorder-four-outline', dimension: '2D' },
    { id: 'triangle', name: 'Triangle', icon: 'triangle-outline', dimension: '2D' },
    { id: 'trapezoid', name: 'Trapezoid', icon: 'git-merge-outline', dimension: '2D' },
    { id: 'parallelogram', name: 'Parallelogram', icon: 'remove-circle-outline', dimension: '2D' },
    { id: 'rhombus', name: 'Rhombus', icon: 'square-outline', dimension: '2D' },
    { id: 'ellipse', name: 'Ellipse', icon: 'ellipse-outline', dimension: '2D' },
  ];

  shapes3D: Shape[] = [
    { id: 'cube', name: 'Cube', icon: 'cube-outline', dimension: '3D' },
    { id: 'sphere', name: 'Sphere', icon: 'ellipse-outline', dimension: '3D' },
    { id: 'cylinder', name: 'Cylinder', icon: 'layers-outline', dimension: '3D' },
    { id: 'cone', name: 'Cone', icon: 'git-merge-outline', dimension: '3D' },
    { id: 'rectangular-prism', name: 'Rectangular Prism', icon: 'cube-outline', dimension: '3D' },
    { id: 'pyramid', name: 'Pyramid', icon: 'triangle-outline', dimension: '3D' },
    { id: 'torus', name: 'Torus', icon: 'ellipse-outline', dimension: '3D' },
  ];

  get shapes() {
    return this.dimension === '2D' ? this.shapes2D : this.shapes3D;
  }

  constructor(private route: ActivatedRoute, private router: Router) {
    addIcons({ ellipseOutline, squareOutline, triangleOutline, removeCircleOutline, reorderFourOutline, gitMergeOutline, cubeOutline, layersOutline, arrowBackOutline });

  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.dimension = params['dimension'] || '2D';
    });
  }

  selectShape(shape: Shape) {
    this.router.navigate(['/geometry-calculator'], {
      queryParams: { shapeId: shape.id, shapeName: shape.name, dimension: this.dimension }
    });
  }

  goBack() {
    this.router.navigate(['/geometry']);
  }
}
