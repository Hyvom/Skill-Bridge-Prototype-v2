
import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  open = signal(false);

  isScrolled = false;
  isNavbarVisible = true;
  lastScrollPosition = 0;

  links = [
    { label: 'Home',            path: '/' },
    { label: 'About',           path: '/about' },
    { label: 'Projects',        path: '/projects' },
    { label: 'Contact',         path: '/contact' },
    { label: '✦ Premium',      path: '/premium' },
  ];

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const currentScroll = window.scrollY;

    this.isScrolled = currentScroll > 50;

    if (currentScroll <= 50) {
      this.isNavbarVisible = true;
    } else if (currentScroll > this.lastScrollPosition) {
      // Scrolling down: show glass navbar
      this.isNavbarVisible = true;
    } else if (currentScroll < this.lastScrollPosition) {
      // Scrolling up: hide navbar
      this.isNavbarVisible = false;
      this.open.set(false);
    }

    this.lastScrollPosition = currentScroll;
  }

  toggle(): void {
    this.open.update(value => !value);
  }

  close(): void {
    this.open.set(false);
  }
}
