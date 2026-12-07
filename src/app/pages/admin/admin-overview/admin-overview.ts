import { Component, OnDestroy, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminData } from '../admin-data';

type Period = '7' | '30' | '90';

const SETS: Record<Period, { stats: { value: number; trend: number }[]; labels: string[]; values: number[] }> = {
  '7': {
    stats: [{ value: 96, trend: 8 }, { value: 310, trend: 6 }, { value: 64, trend: 9 }, { value: 5200, trend: 11 }],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [220, 310, 280, 420, 510, 390, 560],
  },
  '30': {
    stats: [{ value: 1180, trend: 12 }, { value: 1240, trend: 12 }, { value: 248, trend: 18 }, { value: 18400, trend: 23 }],
    labels: ['Day 1', 'Day 5', 'Day 10', 'Day 15', 'Day 20', 'Day 25', 'Day 30'],
    values: [320, 390, 370, 560, 690, 540, 820],
  },
  '90': {
    stats: [{ value: 3410, trend: 21 }, { value: 3680, trend: 19 }, { value: 742, trend: 24 }, { value: 52100, trend: 31 }],
    labels: ['Wk 1', 'Wk 3', 'Wk 5', 'Wk 7', 'Wk 9', 'Wk 11', 'Wk 13'],
    values: [410, 520, 610, 580, 760, 840, 930],
  },
};

const W = 640, H = 260, PAD_L = 48, PAD_R = 16, PAD_T = 16, PAD_B = 36;

@Component({
  selector: 'app-admin-overview',
  imports: [RouterLink],
  templateUrl: './admin-overview.html',
  host: { class: 'block' },
})
export class AdminOverview implements OnDestroy {
  data = inject(AdminData);

  periods: { value: Period; label: string }[] = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 90 days' },
  ];
  period = signal<Period>('30');
  periodOpen = signal(false);
  periodLabel = computed(() => this.periods.find(p => p.value === this.period())!.label);

  private meta = ['Total Users', 'Total Projects', 'Open Requests', 'Revenue (TND)'];
  private keys = ['users', 'projects', 'requests', 'revenue'];
  stats = computed(() => SETS[this.period()].stats.map((s, i) => ({ ...s, label: this.meta[i], key: this.keys[i] })));

  // count-up numbers
  shown = signal<number[]>(SETS['30'].stats.map(s => s.value));
  private raf = 0;

  // chart
  ticks = [0, 250, 500, 750, 1000].map(v => ({ v, y: PAD_T + (H - PAD_T - PAD_B) * (1 - v / 1000) }));
  hover = signal<number | null>(null);
  chart = computed(() => {
    const d = SETS[this.period()];
    const n = d.values.length;
    const innerW = W - PAD_L - PAD_R, innerH = H - PAD_T - PAD_B;
    const pts = d.values.map((v, i) => ({
      x: PAD_L + (i * innerW) / (n - 1),
      y: PAD_T + innerH - (v / 1000) * innerH,
      v,
      label: d.labels[i],
    }));
    const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const area = `${line} L${pts[n - 1].x.toFixed(1)} ${PAD_T + innerH} L${pts[0].x.toFixed(1)} ${PAD_T + innerH} Z`;
    return { pts, line, area };
  });
  tip = computed(() => (this.hover() === null ? null : this.chart().pts[this.hover()!]));

  activity = [
    { text: 'Atlas Digital sent a request on "AI Study Assistant"', time: '2h ago', color: 'bg-[#7BBDE8]' },
    { text: 'Medina Studio registered and awaits approval', time: '5h ago', color: 'bg-[#FDB913]' },
    { text: 'Rania Mejri published "Smart Campus Dashboard"', time: 'Yesterday', color: 'bg-[#22c55e]' },
    { text: 'Transaction TX-1040 was confirmed', time: 'Yesterday', color: 'bg-[#22c55e]' },
    { text: 'Nour Jlassi\'s account was suspended', time: '2 days ago', color: 'bg-[#ef4444]' },
  ];

  constructor() { afterNextRender(() => this.animate()); }
  ngOnDestroy() { cancelAnimationFrame(this.raf); }

  setPeriod(p: Period) {
    this.period.set(p);
    this.periodOpen.set(false);
    this.hover.set(null);
    this.animate();
  }

  private animate() {
    cancelAnimationFrame(this.raf);
    const target = this.stats().map(s => s.value);
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const e = 1 - Math.pow(1 - t, 3);
      this.shown.set(target.map(v => Math.round(v * e)));
      if (t < 1) this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  fmt(n: number) { return n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'K' : String(n); }
}