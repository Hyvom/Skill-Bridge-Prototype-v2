import { Component, computed, inject, signal } from '@angular/core';
import { AdminData } from '../admin-data';

type RoleFilter = 'All' | 'Student' | 'Business';

@Component({
  selector: 'app-admin-users',
  imports: [],
  templateUrl: './admin-users.html',
  host: { class: 'block' },
})
export class AdminUsers {
  data = inject(AdminData);
  tabs: RoleFilter[] = ['All', 'Student', 'Business'];
  roleFilter = signal<RoleFilter>('All');
  query = signal('');
  confirmId = signal<number | null>(null);

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.data.users().filter(u =>
      (this.roleFilter() === 'All' || u.role === this.roleFilter()) &&
      (u.name + ' ' + u.email).toLowerCase().includes(q));
  });

  summary = computed(() => {
    const l = this.data.users();
    return [
      { label: 'Total users', value: l.length },
      { label: 'Students', value: l.filter(u => u.role === 'Student').length },
      { label: 'Businesses', value: l.filter(u => u.role === 'Business').length },
      { label: 'Pending approval', value: l.filter(u => u.status === 'Pending').length },
    ];
  });

  onSearch(e: Event) { this.query.set((e.target as HTMLInputElement).value); }
  remove(id: number) { this.data.removeUser(id); this.confirmId.set(null); }
}