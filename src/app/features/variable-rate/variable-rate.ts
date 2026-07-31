import { Component, inject } from '@angular/core';
import { RateStore } from '../../core/stores/rate.store';
import { DecimalPipe } from "@angular/common";

@Component({
  selector: 'app-variable-rate',
  imports: [DecimalPipe],
  templateUrl: './variable-rate.html',
  styleUrl: './variable-rate.css',
})
export class VariableRate {

  variableRate: number = 0.0;
  rateStore = inject(RateStore);
}
