import { Component, OnDestroy, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BusinessData } from '../business-data';
import { BusinessProjectCard } from '../business-project-card/business-project-card';

@Component({
  selector: 'app-business-overview',
  imports: [RouterLink, BusinessProjectCard],
  templateUrl: './business-overview.html',
  host: { class: 'block' },
})
export class BusinessOverview implements OnDestroy {
  data = inject(BusinessData);

  featured = computed(() => [...this.data.projects()].sort((a, b) => b.views - a.views).slice(0, 4));
  topStudents = computed(() => [...this.data.students()].sort((a, b) => b.rating - a.rating).slice(0, 4));
  recent = computed(() =>
    this.data.requests().slice(0, 4).flatMap(r => {
      const p = this.data.projectById(r.projectId);
      return p ? [{ r, p }] : [];
    }),
  );

  stats = computed(() => [
    { key: 'projects', label: 'Projects available', value: this.data.projects().length, icon: 'ph-squares-four', color: '#7BBDE8' },
    { key: 'students', label: 'Talented students', value: this.data.students().length, icon: 'ph-users', color: '#FDB913' },
    { key: 'active', label: 'Active requests', value: this.data.activeRequests().length, icon: 'ph-clipboard-text', color: '#FF8A1F' },
    { key: 'spent', label: 'Total spent (DT)', value: this.data.totalSpent(), icon: 'ph-wallet', color: '#22c55e' },
  ]);

  shown = signal<number[]>([0, 0, 0, 0]);
  ready = signal(false);
  private raf = 0;

  constructor() {
    afterNextRender(() => {
      this.ready.set(true);
      this.countUp();
    });
  }
  ngOnDestroy() { cancelAnimationFrame(this.raf); }

  private countUp() {
    const target = this.stats().map(s => s.value);
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1100, 1);
      const e = 1 - Math.pow(1 - t, 3);
      this.shown.set(target.map(v => Math.round(v * e)));
      if (t < 1) this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
}