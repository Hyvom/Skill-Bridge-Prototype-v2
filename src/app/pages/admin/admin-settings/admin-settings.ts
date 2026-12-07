import { Component, inject, signal } from '@angular/core';
import { AdminData } from '../admin-data';

@Component({
  selector: 'app-admin-settings',
  imports: [],
  templateUrl: './admin-settings.html',
  host: { class: 'block' },
})
export class AdminSettings {
  data = inject(AdminData);

  name = signal('Admin SkillBridge');
  email = signal('admin@skillbridge.tn');
  freeLimit = signal(3);

  flags = signal<Record<string, boolean>>({
    registrations: true,
    review: true,
    messaging: true,
    emailAlerts: true,
    weeklyDigest: false,
  });

  platform = [
    { key: 'registrations', title: 'Open registrations', desc: 'Let new students and businesses create an account.' },
    { key: 'review', title: 'Review new projects', desc: 'Projects need your approval before businesses can see them.' },
    { key: 'messaging', title: 'Enable messaging', desc: 'Students can chat with businesses after accepting a request.' },
  ];
  notify = [
    { key: 'emailAlerts', title: 'Email me about new transactions', desc: 'Get an email when a payment needs confirmation.' },
    { key: 'weeklyDigest', title: 'Weekly summary', desc: 'A short report of sign-ups and activity every Monday.' },
  ];

  toggle(key: string) { this.flags.update(f => ({ ...f, [key]: !f[key] })); }
  stepLimit(delta: number) { this.freeLimit.update(v => Math.min(20, Math.max(1, v + delta))); }
  save() { this.data.toast('Settings saved'); }
}