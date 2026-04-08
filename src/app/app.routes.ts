import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'calculator',
    loadComponent: () => import('./calculator/calculator.page').then(m => m.CalculatorPage)
  },
  {
    path: 'scientific-calculator',
    loadComponent: () => import('./scientific-calculator/scientific-calculator.page').then(m => m.ScientificCalculatorPage)
  },
  {
    path: 'measurement-converting-units',
    loadComponent: () => import('./measurement-converting-units/measurement-converting-units.page').then(m => m.MeasurementConvertingUnitsPage)
  },
  {
    path: 'geometry',
    loadComponent: () => import('./geometry/geometry.page').then(m => m.GeometryPage)
  },
  {
    path: 'geometry-list',
    loadComponent: () => import('./geometry-list/geometry-list.page').then(m => m.GeometryListPage)
  },
  {
    path: 'geometry-calculator',
    loadComponent: () => import('./geometry-calculator/geometry-calculator.page').then(m => m.GeometryCalculatorPage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings.page').then(m => m.SettingsPage)
  },
  {
    path: 'equation-solver',
    loadComponent: () => import('./equation-solver/equation-solver.page').then(m => m.EquationSolverPage)
  },
  {
    path: 'number-converter',
    loadComponent: () => import('./number-converter/number-converter.page').then( m => m.NumberConverterPage)
  },
  {
    path: 'date',
    loadComponent: () => import('./date/date.page').then( m => m.DatePage)
  },
  {
    path: 'date-calculator',
    loadComponent: () => import('./date-calculator/date-calculator.page').then( m => m.DateCalculatorPage)
  },
  {
    path: 'age-calculator',
    loadComponent: () => import('./age-calculator/age-calculator.page').then( m => m.AgeCalculatorPage)
  },
  {
    path: 'timezone-converter',
    loadComponent: () => import('./timezone-converter/timezone-converter.page').then( m => m.TimezoneConverterPage)
  },
];
