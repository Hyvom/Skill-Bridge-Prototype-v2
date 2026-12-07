import { Injectable, computed, signal } from '@angular/core';

export type Role = 'Student' | 'Business';
export type UserStatus = 'Active' | 'Pending' | 'Suspended';
export type ProjectStatus = 'Published' | 'Under review' | 'Hidden';
export type TxStatus = 'Pending' | 'Confirmed' | 'Rejected';

export interface AdminUser { id: number; name: string; email: string; role: Role; status: UserStatus; joined: string; projects: number; }
export interface AdminProject { id: number; title: string; student: string; category: string; status: ProjectStatus; views: number; requests: number; bg: string; }
export interface Attempt { id: number; project: string; business: string; student: string; date: string; status: 'Pending' | 'Accepted' | 'Declined'; }
export interface Transaction { id: string; project: string; business: string; student: string; amount: number; date: string; status: TxStatus; }

@Injectable({ providedIn: 'root' })
export class AdminData {
  users = signal<AdminUser[]>([
    { id: 1, name: 'Sami Trabelsi', email: 'sami.trabelsi@example.com', role: 'Student', status: 'Active', joined: 'Nov 12, 2026', projects: 6 },
    { id: 2, name: 'Ines Gharbi', email: 'ines.gharbi@example.com', role: 'Student', status: 'Active', joined: 'Nov 18, 2026', projects: 3 },
    { id: 3, name: 'Atlas Digital', email: 'contact@atlasdigital.example.com', role: 'Business', status: 'Active', joined: 'Oct 29, 2026', projects: 0 },
    { id: 4, name: 'Yassine Ben Ali', email: 'yassine.benali@example.com', role: 'Student', status: 'Pending', joined: 'Dec 5, 2026', projects: 0 },
    { id: 5, name: 'Rania Mejri', email: 'rania.mejri@example.com', role: 'Student', status: 'Active', joined: 'Sep 30, 2026', projects: 9 },
    { id: 6, name: 'TunisTech Solutions', email: 'hello@tunistech.example.com', role: 'Business', status: 'Active', joined: 'Oct 3, 2026', projects: 0 },
    { id: 7, name: 'Nour Jlassi', email: 'nour.jlassi@example.com', role: 'Student', status: 'Suspended', joined: 'Aug 21, 2026', projects: 2 },
    { id: 8, name: 'Medina Studio', email: 'team@medinastudio.example.com', role: 'Business', status: 'Pending', joined: 'Dec 6, 2026', projects: 0 },
    { id: 9, name: 'Karim Bouazizi', email: 'karim.bouazizi@example.com', role: 'Student', status: 'Active', joined: 'Nov 2, 2026', projects: 4 },
    { id: 10, name: 'Carthage Labs', email: 'info@carthagelabs.example.com', role: 'Business', status: 'Active', joined: 'Sep 14, 2026', projects: 0 },
  ]);

  projects = signal<AdminProject[]>([
    { id: 1, title: 'E-commerce Platform', student: 'Sami Trabelsi', category: 'Web Development', status: 'Published', views: 1240, requests: 4, bg: 'linear-gradient(135deg,#cfe3ff,#eaf2ff)' },
    { id: 2, title: 'Fitness Tracker App', student: 'Ines Gharbi', category: 'Mobile Applications', status: 'Published', views: 860, requests: 2, bg: 'linear-gradient(135deg,#ffe9a8,#fff6d6)' },
    { id: 3, title: 'Smart Campus Dashboard', student: 'Rania Mejri', category: 'UI/UX & Design', status: 'Under review', views: 0, requests: 0, bg: 'linear-gradient(135deg,#d6f0e0,#eefaf2)' },
    { id: 4, title: 'AI Study Assistant', student: 'Karim Bouazizi', category: 'Artificial Intelligence', status: 'Published', views: 2110, requests: 6, bg: 'linear-gradient(135deg,#e0d9f7,#f3f0fd)' },
    { id: 5, title: 'Brand Identity Kit', student: 'Nour Jlassi', category: 'Multimedia & Creative', status: 'Hidden', views: 320, requests: 0, bg: 'linear-gradient(135deg,#ffd9d9,#fff0f0)' },
    { id: 6, title: 'Portfolio Website', student: 'Sami Trabelsi', category: 'Web Development', status: 'Published', views: 540, requests: 1, bg: 'linear-gradient(135deg,#cfe3ff,#eaf2ff)' },
    { id: 7, title: 'IoT Plant Monitor', student: 'Rania Mejri', category: 'IoT & Innovation', status: 'Under review', views: 0, requests: 0, bg: 'linear-gradient(135deg,#d6f0e0,#eefaf2)' },
    { id: 8, title: 'Task Manager', student: 'Karim Bouazizi', category: 'Web Development', status: 'Published', views: 690, requests: 3, bg: 'linear-gradient(135deg,#ffe9a8,#fff6d6)' },
  ]);

  attempts = signal<Attempt[]>([
    { id: 1, project: 'AI Study Assistant', business: 'Atlas Digital', student: 'Karim Bouazizi', date: 'Dec 6, 2026', status: 'Pending' },
    { id: 2, project: 'E-commerce Platform', business: 'TunisTech Solutions', student: 'Sami Trabelsi', date: 'Dec 5, 2026', status: 'Accepted' },
    { id: 3, project: 'Fitness Tracker App', business: 'Carthage Labs', student: 'Ines Gharbi', date: 'Dec 4, 2026', status: 'Pending' },
    { id: 4, project: 'Task Manager', business: 'Atlas Digital', student: 'Karim Bouazizi', date: 'Dec 2, 2026', status: 'Declined' },
    { id: 5, project: 'Portfolio Website', business: 'Medina Studio', student: 'Sami Trabelsi', date: 'Dec 1, 2026', status: 'Accepted' },
    { id: 6, project: 'AI Study Assistant', business: 'TunisTech Solutions', student: 'Karim Bouazizi', date: 'Nov 29, 2026', status: 'Pending' },
  ]);

  transactions = signal<Transaction[]>([
    { id: 'TX-1042', project: 'E-commerce Platform', business: 'TunisTech Solutions', student: 'Sami Trabelsi', amount: 450, date: 'Dec 6, 2026', status: 'Pending' },
    { id: 'TX-1041', project: 'Portfolio Website', business: 'Medina Studio', student: 'Sami Trabelsi', amount: 180, date: 'Dec 5, 2026', status: 'Pending' },
    { id: 'TX-1040', project: 'AI Study Assistant', business: 'Atlas Digital', student: 'Karim Bouazizi', amount: 600, date: 'Dec 3, 2026', status: 'Confirmed' },
    { id: 'TX-1039', project: 'Task Manager', business: 'Atlas Digital', student: 'Karim Bouazizi', amount: 220, date: 'Nov 30, 2026', status: 'Confirmed' },
    { id: 'TX-1038', project: 'Fitness Tracker App', business: 'Carthage Labs', student: 'Ines Gharbi', amount: 320, date: 'Nov 27, 2026', status: 'Rejected' },
    { id: 'TX-1037', project: 'Brand Identity Kit', business: 'Carthage Labs', student: 'Nour Jlassi', amount: 150, date: 'Nov 25, 2026', status: 'Confirmed' },
  ]);

  pendingTransactions = computed(() => this.transactions().filter(t => t.status === 'Pending'));
  openAttempts = computed(() => this.attempts().filter(a => a.status === 'Pending'));

  toastMsg = signal<string | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  toast(message: string) {
    this.toastMsg.set(message);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.toastMsg.set(null), 2600);
  }

  setUserStatus(id: number, status: UserStatus) {
    this.users.update(l => l.map(u => (u.id === id ? { ...u, status } : u)));
    this.toast(status === 'Suspended' ? 'Account suspended' : status === 'Active' ? 'Account is now active' : 'Status updated');
  }
  removeUser(id: number) {
    this.users.update(l => l.filter(u => u.id !== id));
    this.toast('User deleted');
  }
  setProjectStatus(id: number, status: ProjectStatus) {
    this.projects.update(l => l.map(p => (p.id === id ? { ...p, status } : p)));
    this.toast(`Project marked as ${status.toLowerCase()}`);
  }
  setTransactionStatus(id: string, status: TxStatus) {
    this.transactions.update(l => l.map(t => (t.id === id ? { ...t, status } : t)));
    this.toast(status === 'Confirmed' ? `Transaction ${id} confirmed` : `Transaction ${id} rejected`);
  }

  /** Tailwind classes for every status badge used in the admin pages */
  badge(status: string): string {
    const base = 'inline-block rounded-full px-3 py-1 text-[12px] font-semibold ';
    const map: Record<string, string> = {
      Active: 'bg-green-50 text-green-700', Published: 'bg-green-50 text-green-700',
      Confirmed: 'bg-green-50 text-green-700', Accepted: 'bg-green-50 text-green-700',
      Pending: 'bg-amber-50 text-amber-700', 'Under review': 'bg-amber-50 text-amber-700',
      Suspended: 'bg-red-50 text-red-600', Rejected: 'bg-red-50 text-red-600', Declined: 'bg-red-50 text-red-600',
      Hidden: 'bg-slate-100 text-slate-600',
    };
    return base + (map[status] ?? 'bg-slate-100 text-slate-600');
  }

  initials(name: string) { return name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase(); }
}