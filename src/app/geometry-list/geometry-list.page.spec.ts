import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeometryListPage } from './geometry-list.page';

describe('GeometryListPage', () => {
  let component: GeometryListPage;
  let fixture: ComponentFixture<GeometryListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GeometryListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
