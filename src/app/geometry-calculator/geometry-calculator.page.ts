import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonBackButton, IonButtons, IonInput, IonLabel,
  IonItem, IonList, IonIcon, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calculatorOutline, refreshOutline } from 'ionicons/icons';

interface ShapeField {
  key: string;
  label: string;
  placeholder: string;
}

interface ShapeResult {
  label: string;
  value: number | null;
}

interface ShapeConfig {
  name: string;
  fields: ShapeField[];
  results: string[];
  calculate: (inputs: { [k: string]: number }) => { [k: string]: number };
}

@Component({
  selector: 'app-geometry-calculator',
  templateUrl: './geometry-calculator.page.html',
  styleUrls: ['./geometry-calculator.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonBackButton, IonButtons, IonInput, IonLabel,
    IonItem, IonList, IonIcon, IonButton,
    CommonModule, FormsModule
  ]
})
export class GeometryCalculatorPage implements OnInit {
  shapeId = '';
  shapeName = '';
  dimension = '2D';
  config!: ShapeConfig;
  inputs: { [k: string]: number | null } = {};
  results: ShapeResult[] = [];
  calculated = false;

  // All shape configs in one lookup
  shapeConfigs: { [id: string]: ShapeConfig } = {
    // ──── 2D shapes ────
    circle: {
      name: 'Circle',
      fields: [{ key: 'r', label: 'Radius', placeholder: 'e.g. 5' }],
      results: ['Area', 'Circumference', 'Diameter'],
      calculate: ({ r }) => ({
        Area: Math.PI * r * r,
        Circumference: 2 * Math.PI * r,
        Diameter: 2 * r
      })
    },
    square: {
      name: 'Square',
      fields: [{ key: 'a', label: 'Side', placeholder: 'e.g. 4' }],
      results: ['Area', 'Perimeter', 'Diagonal'],
      calculate: ({ a }) => ({
        Area: a * a,
        Perimeter: 4 * a,
        Diagonal: a * Math.SQRT2
      })
    },
    rectangle: {
      name: 'Rectangle',
      fields: [
        { key: 'l', label: 'Length', placeholder: 'e.g. 10' },
        { key: 'w', label: 'Width', placeholder: 'e.g. 5' }
      ],
      results: ['Area', 'Perimeter', 'Diagonal'],
      calculate: ({ l, w }) => ({
        Area: l * w,
        Perimeter: 2 * (l + w),
        Diagonal: Math.sqrt(l * l + w * w)
      })
    },
    triangle: {
      name: 'Triangle',
      fields: [
        { key: 'b', label: 'Base', placeholder: 'e.g. 6' },
        { key: 'h', label: 'Height', placeholder: 'e.g. 4' },
        { key: 'a', label: 'Side A', placeholder: 'e.g. 5' },
        { key: 'c', label: 'Side B', placeholder: 'e.g. 5' }
      ],
      results: ['Area', 'Perimeter'],
      calculate: ({ b, h, a, c }) => ({
        Area: 0.5 * b * h,
        Perimeter: b + a + c
      })
    },
    trapezoid: {
      name: 'Trapezoid',
      fields: [
        { key: 'a', label: 'Parallel Side A', placeholder: 'e.g. 8' },
        { key: 'b', label: 'Parallel Side B', placeholder: 'e.g. 5' },
        { key: 'h', label: 'Height', placeholder: 'e.g. 4' }
      ],
      results: ['Area', 'Perimeter (approx)'],
      calculate: ({ a, b, h }) => ({
        Area: 0.5 * (a + b) * h,
        ['Perimeter (approx)']: a + b + 2 * Math.sqrt(h * h + ((a - b) / 2) ** 2)
      })
    },
    parallelogram: {
      name: 'Parallelogram',
      fields: [
        { key: 'b', label: 'Base', placeholder: 'e.g. 6' },
        { key: 'h', label: 'Height', placeholder: 'e.g. 4' },
        { key: 's', label: 'Slant Side', placeholder: 'e.g. 5' }
      ],
      results: ['Area', 'Perimeter'],
      calculate: ({ b, h, s }) => ({
        Area: b * h,
        Perimeter: 2 * (b + s)
      })
    },
    rhombus: {
      name: 'Rhombus',
      fields: [
        { key: 'd1', label: 'Diagonal 1', placeholder: 'e.g. 8' },
        { key: 'd2', label: 'Diagonal 2', placeholder: 'e.g. 6' }
      ],
      results: ['Area', 'Side', 'Perimeter'],
      calculate: ({ d1, d2 }) => ({
        Area: 0.5 * d1 * d2,
        Side: Math.sqrt((d1 / 2) ** 2 + (d2 / 2) ** 2),
        Perimeter: 4 * Math.sqrt((d1 / 2) ** 2 + (d2 / 2) ** 2)
      })
    },
    ellipse: {
      name: 'Ellipse',
      fields: [
        { key: 'a', label: 'Semi-major axis', placeholder: 'e.g. 5' },
        { key: 'b', label: 'Semi-minor axis', placeholder: 'e.g. 3' }
      ],
      results: ['Area', 'Perimeter (approx)'],
      calculate: ({ a, b }) => ({
        Area: Math.PI * a * b,
        ['Perimeter (approx)']: Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)))
      })
    },
    // ──── 3D shapes ────
    cube: {
      name: 'Cube',
      fields: [{ key: 'a', label: 'Side', placeholder: 'e.g. 3' }],
      results: ['Volume', 'Surface Area', 'Face Diagonal', 'Space Diagonal'],
      calculate: ({ a }) => ({
        Volume: a * a * a,
        ['Surface Area']: 6 * a * a,
        ['Face Diagonal']: a * Math.SQRT2,
        ['Space Diagonal']: a * Math.sqrt(3)
      })
    },
    sphere: {
      name: 'Sphere',
      fields: [{ key: 'r', label: 'Radius', placeholder: 'e.g. 5' }],
      results: ['Volume', 'Surface Area'],
      calculate: ({ r }) => ({
        Volume: (4 / 3) * Math.PI * r * r * r,
        ['Surface Area']: 4 * Math.PI * r * r
      })
    },
    cylinder: {
      name: 'Cylinder',
      fields: [
        { key: 'r', label: 'Radius', placeholder: 'e.g. 3' },
        { key: 'h', label: 'Height', placeholder: 'e.g. 10' }
      ],
      results: ['Volume', 'Surface Area', 'Lateral Area'],
      calculate: ({ r, h }) => ({
        Volume: Math.PI * r * r * h,
        ['Surface Area']: 2 * Math.PI * r * (r + h),
        ['Lateral Area']: 2 * Math.PI * r * h
      })
    },
    cone: {
      name: 'Cone',
      fields: [
        { key: 'r', label: 'Radius', placeholder: 'e.g. 4' },
        { key: 'h', label: 'Height', placeholder: 'e.g. 6' }
      ],
      results: ['Volume', 'Surface Area', 'Slant Height'],
      calculate: ({ r, h }) => {
        const l = Math.sqrt(r * r + h * h);
        return {
          Volume: (1 / 3) * Math.PI * r * r * h,
          ['Surface Area']: Math.PI * r * (r + l),
          ['Slant Height']: l
        };
      }
    },
    'rectangular-prism': {
      name: 'Rectangular Prism',
      fields: [
        { key: 'l', label: 'Length', placeholder: 'e.g. 8' },
        { key: 'w', label: 'Width', placeholder: 'e.g. 5' },
        { key: 'h', label: 'Height', placeholder: 'e.g. 3' }
      ],
      results: ['Volume', 'Surface Area', 'Space Diagonal'],
      calculate: ({ l, w, h }) => ({
        Volume: l * w * h,
        ['Surface Area']: 2 * (l * w + l * h + w * h),
        ['Space Diagonal']: Math.sqrt(l * l + w * w + h * h)
      })
    },
    pyramid: {
      name: 'Pyramid',
      fields: [
        { key: 'b', label: 'Base Side', placeholder: 'e.g. 6' },
        { key: 'h', label: 'Height', placeholder: 'e.g. 9' }
      ],
      results: ['Volume', 'Lateral Surface Area', 'Total Surface Area'],
      calculate: ({ b, h }) => {
        const l = Math.sqrt(h * h + (b / 2) ** 2);
        return {
          Volume: (1 / 3) * b * b * h,
          ['Lateral Surface Area']: 2 * b * l,
          ['Total Surface Area']: b * b + 2 * b * l
        };
      }
    },
    torus: {
      name: 'Torus',
      fields: [
        { key: 'R', label: 'Major Radius (center to tube center)', placeholder: 'e.g. 5' },
        { key: 'r', label: 'Minor Radius (tube radius)', placeholder: 'e.g. 2' }
      ],
      results: ['Volume', 'Surface Area'],
      calculate: ({ R, r }) => ({
        Volume: 2 * Math.PI * Math.PI * R * r * r,
        ['Surface Area']: 4 * Math.PI * Math.PI * R * r
      })
    }
  };

  constructor(private route: ActivatedRoute, private router: Router) {
    addIcons({ calculatorOutline, refreshOutline });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.shapeId = params['shapeId'] || '';
      this.shapeName = params['shapeName'] || '';
      this.dimension = params['dimension'] || '2D';
      this.config = this.shapeConfigs[this.shapeId];
      if (this.config) {
        this.config.fields.forEach(f => this.inputs[f.key] = null);
      }
    });
  }

  calculate() {
    if (!this.config) return;
    const vals: { [k: string]: number } = {};
    for (const field of this.config.fields) {
      const v = this.inputs[field.key];
      if (v === null || v === undefined || isNaN(Number(v))) return;
      vals[field.key] = Number(v);
    }
    const computed = this.config.calculate(vals);
    this.results = Object.keys(computed).map(label => ({
      label,
      value: computed[label]
    }));
    this.calculated = true;
  }

  reset() {
    if (!this.config) return;
    this.config.fields.forEach(f => this.inputs[f.key] = null);
    this.results = [];
    this.calculated = false;
  }

  formatNumber(n: number | null): string {
    if (n === null || isNaN(n as any)) return '—';
    if (Math.abs(n) >= 1e6 || (Math.abs(n) < 1e-3 && n !== 0)) {
      return n.toExponential(4);
    }
    return parseFloat(n.toFixed(6)).toString();
  }

  goBack() {
    this.router.navigate(['/geometry-list'], { queryParams: { dimension: this.dimension } });
  }
}
