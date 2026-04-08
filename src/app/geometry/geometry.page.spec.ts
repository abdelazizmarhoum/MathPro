import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeometryPage } from './geometry.page';

describe('GeometryPage', () => {
  let component: GeometryPage;
  let fixture: ComponentFixture<GeometryPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GeometryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
