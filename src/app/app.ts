import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VariableRate } from "./features/variable-rate/variable-rate";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, VariableRate],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('swap-capture');
}
