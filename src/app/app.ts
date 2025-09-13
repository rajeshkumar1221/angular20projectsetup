import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Admin } from "./pages/admin/admin";
import { User } from "./pages/user/user";
import { DataBinding } from './pages/data-binding/data-binding';
import { SignalEx } from "./pages/signal/signal-ex/signal-ex";
import { ControlFlow } from "./pages/control-flow/control-flow";

@Component({
  selector: 'app-root',
  imports: [DataBinding, SignalEx, ControlFlow],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular20projectsetup');
}
