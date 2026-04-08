import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeometryCalculatorPage } from './geometry-calculator.page';

describe('GeometryCalculatorPage', () => {
  let component: GeometryCalculatorPage;
  let fixture: ComponentFixture<GeometryCalculatorPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GeometryCalculatorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
