import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AdminData } from '../admin-data';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin-layout.html',
  host: { class: 'block' },
})
export class AdminLayout {
  data = inject(AdminData);
  menuOpen = signal(false);
  bellOpen = signal(false);

  nav = [
    { key: 'dashboard', label: 'Dashboard', path: '/admin/dashboard' },
    { key: 'users', label: 'Users', path: '/admin/users' },
    { key: 'projects', label: 'Projects', path: '/admin/projects' },
    { key: 'transactions', label: 'Transactions', path: '/admin/transactions' },
    { key: 'reports', label: 'Reports', path: '/admin/reports' },
    { key: 'settings', label: 'Settings', path: '/admin/settings' },
  ];

  notifCount = computed(() => this.data.pendingTransactions().length + this.data.openAttempts().length);
}