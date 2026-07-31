import { Injectable } from "@angular/core";
import { Swap } from "../models/swap.model";

@Injectable({ providedIn: 'root' })
export class NpvService {
    calculate(swap: Swap, duration: number): number {
    const fixedRate = swap.fixedRate / 100;
    const floatingRate = swap.floatingRate / 100;

    const rateDifference =
      swap.direction === 'Pay Fixed'
        ? floatingRate - fixedRate
        : fixedRate - floatingRate;

    return rateDifference * swap.notional * duration;
  }
}