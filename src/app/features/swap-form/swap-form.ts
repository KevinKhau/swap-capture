import { Component, computed, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { dateRangeValidator } from '../../shared/validators/date-range.validator';
import { SwapStore } from '../../core/stores/swap.store';
import { RateStore } from '../../core/stores/rate.store';
import { Currency, FloatingIndex, Swap, SwapDirection } from '../../core/models/swap.model';

@Component({
  selector: 'app-swap-form',
  imports: [ReactiveFormsModule],
  templateUrl: './swap-form.html',
  styleUrl: './swap-form.css',
})
export class SwapForm {
  
  private readonly fb = inject(FormBuilder);
  readonly rateStore = inject(RateStore);
  readonly swapStore = inject(SwapStore);
  
  readonly form = this.fb.nonNullable.group(
    {
      direction: ['Pay Fixed', Validators.required],
      notional: [0, [Validators.required, Validators.min(0)]],
      currency: ['EUR', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      fixedRate: [
        0,
        [
          Validators.required,
          Validators.min(0),
          Validators.max(10)
        ]
      ],
      floatingIndex: ['ESTR', Validators.required]
    },
    {
      validators: [dateRangeValidator]
    }
  );
  
  readonly floatingIndexes = computed(() =>
    this.form.controls.currency.value === 'EUR'
  ? ['ESTR', 'EURIBOR6M']
  : ['SOFR']
);

  onSubmit() {
    if (this.form.invalid) {
      return;
    }
    
    const value = this.form.getRawValue();
    
    const swap: Swap = {
      id: crypto.randomUUID(),
      direction: value.direction as SwapDirection,
      notional: value.notional,
      currency: value.currency as Currency,
      startDate: new Date(value.startDate),
      endDate: new Date(value.endDate),
      fixedRate: value.fixedRate,
      floatingIndex: value.floatingIndex as FloatingIndex,
      floatingRate: this.rateStore.variableRate()
    };
    
    this.swapStore.addSwap(swap);
  }

}
