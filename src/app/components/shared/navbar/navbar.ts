import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router'
import { Auth } from '../../../services/auth'

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  router = inject(Router)
  auth = inject(Auth)

  isLoggedIn = this.auth.isAuthenticated()

  isOpen: boolean = true;

  close() {
    this.isOpen = false;
  }

  toggle() {
    this.isOpen = !this.isOpen;
  }
}
