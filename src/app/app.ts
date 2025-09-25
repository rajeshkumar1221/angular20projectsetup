import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Admin } from "./pages/admin/admin";
import { User } from "./pages/user/user";
import { DataBinding } from './pages/data-binding/data-binding';
import { SignalEx } from "./pages/signal/signal-ex/signal-ex";
import { ControlFlow } from "./pages/control-flow/control-flow";
import { Master } from './services/master';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
