import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Admin } from "./pages/admin/admin";
import { User } from "./pages/user/user";
import { DataBinding } from './pages/data-binding/data-binding';
import { SignalEx } from "./pages/signal/signal-ex/signal-ex";
import { ControlFlow } from "./pages/control-flow/control-flow";

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular20projectsetup');
  isLoggedInUser: boolean = false;

  constructor() {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn && isLoggedIn === "true") {
      this.isLoggedInUser = true;
    } else {
      this.isLoggedInUser = false;
    }
  }
  onLogout() {
    localStorage.removeItem("isLoggedIn");
    this.isLoggedInUser = false;
  }
}
