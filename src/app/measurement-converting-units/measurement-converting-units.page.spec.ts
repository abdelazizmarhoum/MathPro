import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MeasurementConvertingUnitsPage } from './measurement-converting-units.page';

describe('MeasurementConvertingUnitsPage', () => {
  let component: MeasurementConvertingUnitsPage;
  let fixture: ComponentFixture<MeasurementConvertingUnitsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MeasurementConvertingUnitsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
