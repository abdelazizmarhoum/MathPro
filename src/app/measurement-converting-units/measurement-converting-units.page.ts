import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonLabel,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonInput,
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  resizeOutline,
  speedometerOutline,
  thermometerOutline,
  cubeOutline,
  scaleOutline,
  flaskOutline,
  timeOutline,
  hardwareChipOutline,
  thunderstormOutline,
  fitnessOutline,
  leafOutline,
  swapVerticalOutline,
  carOutline,
  pulseOutline,
  compassOutline
} from 'ionicons/icons';
import * as math from 'mathjs';

@Component({
  selector: 'app-measurement-converting-units',
  templateUrl: './measurement-converting-units.page.html',
  styleUrls: ['./measurement-converting-units.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonGrid,
    IonRow,
    IonCol,
    IonLabel,
    IonItem,
    IonSelect,
    IonSelectOption,
    IonInput,
    IonCard,
    IonCardContent,
    IonIcon,
    CommonModule,
    FormsModule
  ]
})
export class MeasurementConvertingUnitsPage implements OnInit {
  categories = [
    { id: 'length', name: 'Length', icon: resizeOutline, units: ['mm', 'cm', 'm', 'km', 'inch', 'ft', 'yard', 'mile'] },
    { id: 'mass', name: 'Mass', icon: scaleOutline, units: ['mg', 'g', 'kg', 'oz', 'lb'] },
    { id: 'temp', name: 'Temp', icon: thermometerOutline, units: ['celsius', 'fahrenheit', 'kelvin'] },
    { id: 'volume', name: 'Volume', icon: cubeOutline, units: ['ml', 'l', 'cup', 'pint', 'quart', 'gallon'] },
    { id: 'time', name: 'Time', icon: timeOutline, units: ['second', 'minute', 'hour', 'day', 'week', 'month', 'year'] },
    { id: 'data', name: 'Data', icon: hardwareChipOutline, units: ['b', 'kb', 'mb', 'gb', 'tb', 'pb'] },
    { id: 'speed', name: 'Speed', icon: speedometerOutline, units: ['m/s', 'km/h', 'mph', 'knot'] },
    { id: 'pressure', name: 'Pressure', icon: thunderstormOutline, units: ['pa', 'psi', 'bar', 'atm'] },
    { id: 'power', name: 'Power', icon: leafOutline, units: ['watt', 'hp', 'kw'] },
    { id: 'energy', name: 'Energy', icon: fitnessOutline, units: ['joule', 'cal', 'wh', 'btu'] },
    { id: 'fuel', name: 'Fuel', icon: carOutline, units: ['km/l', 'l/100km', 'mpg'] },
    { id: 'freq', name: 'Freq', icon: pulseOutline, units: ['hz', 'khz', 'mhz', 'ghz'] },
    { id: 'angle', name: 'Angle', icon: compassOutline, units: ['rad', 'deg', 'grad', 'cycle'] }
  ];

  selectedCategory = this.categories[0];
  fromUnit = 'm';
  toUnit = 'km';
  inputValue: number = 1;
  outputValue: number = 0.001;

  constructor() {
    addIcons({
      resizeOutline,
      speedometerOutline,
      thermometerOutline,
      cubeOutline,
      scaleOutline,
      flaskOutline,
      timeOutline,
      hardwareChipOutline,
      thunderstormOutline,
      fitnessOutline,
      leafOutline,
      swapVerticalOutline,
      carOutline,
      pulseOutline,
      compassOutline
    });
  }

  ngOnInit() {
    this.updateUnits();
  }

  onCategoryChange(category: any) {
    this.selectedCategory = category;
    this.updateUnits();
    this.convert(true);
  }

  updateUnits() {
    const units = this.selectedCategory.units;
    this.fromUnit = units[0];
    this.toUnit = units[1] || units[0];
    this.convert(true);
  }

  convert(fromInput: boolean) {
    if (this.inputValue === null || this.outputValue === null) return;

    try {
      if (fromInput) {
        const converted = math.unit(this.inputValue, this.fromUnit).to(this.toUnit);
        this.outputValue = Number(math.format(converted.toNumber(), { precision: 10 }));
      } else {
        const converted = math.unit(this.outputValue, this.toUnit).to(this.fromUnit);
        this.inputValue = Number(math.format(converted.toNumber(), { precision: 10 }));
      }
    } catch (error) {
      console.error('Conversion error:', error);
    }
  }

  get formattedOutput() {
    return math.format(this.outputValue, { precision: 6 });
  }

  get formattedInput() {
    return math.format(this.inputValue, { precision: 6 });
  }
}
