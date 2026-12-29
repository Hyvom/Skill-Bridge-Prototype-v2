import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BusinessData, RequestStatus } from '../business-data';

type Tab = 'All' | RequestStatus;

@Component({
  selector: 'app-business-requests',
  imports: [RouterLink],
  templateUrl: './business-requests.html',
  host: { class: 'block', '(document:keydown.escape)': 'payId.set(null)' },
})
export class BusinessRequests {
  data = inject(BusinessData);

  tabs: Tab[] = ['All', 'Pending', 'Accepted', 'Payment pending', 'Completed', 'Declined'];
  tab = signal<Tab>('All');

  payId = signal<string | null>(null);
  method = signal('Bank transfer');
  methods = ['Bank transfer', 'D17', 'Credit card'];

  rows = computed(() =>
    this.data.requests()
      .filter(r => this.tab() === 'All' || r.status === this.tab())
      .flatMap(r => {
        const p = this.data.projectById(r.projectId);
        const s = p ? this.data.studentById(p.studentId) : undefined;
        return p && s ? [{ r, p, s }] : [];
      }),
  );

  payTarget = computed(() => {
    const r = this.data.requests().find(x => x.id === this.payId());
    const p = r ? this.data.projectById(r.projectId) : undefined;
    return r && p ? { r, p } : null;
  });

  count(t: Tab) { return t === 'All' ? this.data.requests().length : this.data.requests().filter(r => r.status === t).length; }

  step(status: RequestStatus): number {
    return ({ Pending: 0, Accepted: 1, 'Payment pending': 2, Completed: 3, Declined: -1 } as Record<string, number>)[status];
  }

  openPay(id: string) { this.method.set('Bank transfer'); this.payId.set(id); }
  confirmPay() {
    const id = this.payId();
    if (id) this.data.payRequest(id, this.method());
    this.payId.set(null);
  }
  hide(e: Event) { (e.target as HTMLImageElement).style.display = 'none'; }
}