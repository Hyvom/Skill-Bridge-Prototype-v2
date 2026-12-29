import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BusinessData } from '../business-data';

@Component({
  selector: 'app-business-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './business-layout.html',
  host: { class: 'block', '(document:keydown.escape)': 'closeMenus()' },
})
export class BusinessLayout {
  data = inject(BusinessData);
  private router = inject(Router);

  bellOpen = signal(false);
  userOpen = signal(false);

  nav = [
    { label: 'Dashboard', path: '/business/dashboard', icon: 'ph-house' },
    { label: 'Projects', path: '/business/projects', icon: 'ph-squares-four' },
    { label: 'Students', path: '/business/students', icon: 'ph-users' },
    { label: 'Requests', path: '/business/requests', icon: 'ph-clipboard-text' },
    { label: 'Company profile', path: '/business/profile', icon: 'ph-buildings' },
  ];

  closeMenus() { this.bellOpen.set(false); this.userOpen.set(false); }
  logout() { this.closeMenus(); this.router.navigate(['/login']); }
}