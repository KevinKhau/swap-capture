import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VariableRate } from "./features/variable-rate/variable-rate";
import { SwapForm } from "./features/swap-form/swap-form";
import { SwapTable } from "./features/swap-table/swap-table";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, VariableRate, SwapForm, SwapTable],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('swap-capture');
}
