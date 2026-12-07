import { Component, inject } from '@angular/core';
import { AdminData } from '../admin-data';

@Component({
  selector: 'app-admin-reports',
  imports: [],
  templateUrl: './admin-reports.html',
  host: { class: 'block' },
})
export class AdminReports {
  data = inject(AdminData);

  kpis = [
    { label: 'Request acceptance rate', value: '64%', note: '+6% vs last month' },
    { label: 'Average response time', value: '4h', note: '-1h vs last month' },
    { label: 'Premium students', value: '37', note: '+9 this month' },
  ];

  months = [
    { m: 'Jul', students: 32, businesses: 8 },
    { m: 'Aug', students: 41, businesses: 11 },
    { m: 'Sep', students: 55, businesses: 14 },
    { m: 'Oct', students: 63, businesses: 19 },
    { m: 'Nov', students: 78, businesses: 24 },
    { m: 'Dec', students: 92, businesses: 31 },
  ];

  private categories = [
    { name: 'Web Development', pct: 34, color: '#1a73f0' },
    { name: 'Mobile Applications', pct: 22, color: '#fdd248' },
    { name: 'UI/UX & Design', pct: 18, color: '#0b2f5e' },
    { name: 'Artificial Intelligence', pct: 14, color: '#7fb0ff' },
    { name: 'Other', pct: 12, color: '#cfe0fb' },
  ];
  segments = this.categories.map((c, i, arr) => ({
    ...c,
    offset: 25 - arr.slice(0, i).reduce((s, x) => s + x.pct, 0),
    delay: 300 + i * 150 + 'ms',
  }));

  topStudents = [
    { name: 'Karim Bouazizi', projects: 4, requests: 9, rating: '4.9' },
    { name: 'Sami Trabelsi', projects: 6, requests: 5, rating: '4.8' },
    { name: 'Rania Mejri', projects: 9, requests: 4, rating: '4.7' },
    { name: 'Ines Gharbi', projects: 3, requests: 2, rating: '4.6' },
  ];

  exportReport() { this.data.toast('Report exported (demo)'); }
}