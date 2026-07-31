import { Component, inject } from '@angular/core';
import { SwapStore } from '../../core/stores/swap.store';
import { DecimalPipe } from "@angular/common";
import { Swap } from '../../core/models/swap.model';
import { NpvService } from '../../core/services/npv.service';

@Component({
  selector: 'app-swap-table',
  imports: [DecimalPipe],
  templateUrl: './swap-table.html',
  styleUrl: './swap-table.css',
})
export class SwapTable {
  readonly swapStore = inject(SwapStore);
  readonly npvService = inject(NpvService);
  
  getDuration(swap: Swap) {
    const millisecondsPerYear = 365 * 24 * 60 * 60 * 1000;
    const years = (swap.endDate.getTime() - swap.startDate.getTime()) / millisecondsPerYear;
    return years;
  }

  getNpv(swap: Swap) {
    return this.npvService.calculate(swap, this.getDuration(swap));
  }
}
