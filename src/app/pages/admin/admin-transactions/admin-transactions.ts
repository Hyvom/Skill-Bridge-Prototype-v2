import { Component, computed, inject, signal } from '@angular/core';
import { AdminData } from '../admin-data';

@Component({
  selector: 'app-admin-transactions',
  imports: [],
  templateUrl: './admin-transactions.html',
  host: { class: 'block' },
})
export class AdminTransactions {
  data = inject(AdminData);
  tab = signal<'transactions' | 'attempts'>('transactions');

  confirmedTotal = computed(() => this.data.transactions().filter(t => t.status === 'Confirmed').reduce((s, t) => s + t.amount, 0));
  rejectedCount = computed(() => this.data.transactions().filter(t => t.status === 'Rejected').length);
  acceptedCount = computed(() => this.data.attempts().filter(a => a.status === 'Accepted').length);
  declinedCount = computed(() => this.data.attempts().filter(a => a.status === 'Declined').length);
}