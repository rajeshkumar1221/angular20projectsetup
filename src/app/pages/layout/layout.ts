import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Master } from '../../services/master';

@Component({
  selector: 'app-layout',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {
  router = inject(Router)
  protected readonly title = signal('angular20projectsetup');
  isLoggedInUser: boolean = false;

  constructor(private masterservice: Master) {
    this.readLoggedData();
    this.masterservice.onLoginShow.subscribe((res) => {
      this.readLoggedData();
    });
  }
  onLogout() {
    localStorage.removeItem("isLoggedIn");
    this.isLoggedInUser = false;
    this.router.navigateByUrl('/login');
    }
  readLoggedData() {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn && isLoggedIn === "true") {
      this.isLoggedInUser = true;
    } else {
      this.isLoggedInUser = false;
    }
  }
}
