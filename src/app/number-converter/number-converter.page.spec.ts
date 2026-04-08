import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NumberConverterPage } from './number-converter.page';

describe('NumberConverterPage', () => {
  let component: NumberConverterPage;
  let fixture: ComponentFixture<NumberConverterPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NumberConverterPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
