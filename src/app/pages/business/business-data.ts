import { Injectable, computed, signal } from '@angular/core';

export type RequestStatus = 'Pending' | 'Accepted' | 'Payment pending' | 'Completed' | 'Declined';

export interface Student {
  id: number; name: string; headline: string; university: string; city: string; bio: string;
  skills: string[]; rating: number; sales: number; joined: string; available: boolean; color: string;
}

export interface Project {
  id: number; studentId: number; title: string; category: string; price: number; rating: number;
  views: number; published: string; description: string; features: string[]; tech: string[];
  screenshots: string[]; bg: string;
}

export interface ProjectRequest {
  id: string; projectId: number; message: string; budget: number; deadline: string; date: string; status: RequestStatus;
}

export interface CompanyProfile {
  name: string; industry: string; size: string; website: string; email: string; phone: string;
  address: string; about: string; color: string;
}

const shots = (id: number) => [1, 2, 3].map(n => `/images/business/project_${id}_${n}.jpg`);

@Injectable({ providedIn: 'root' })
export class BusinessData {
  readonly categories = ['Web Development', 'Mobile Applications', 'Artificial Intelligence', 'UI/UX & Design', 'Multimedia & Creative', 'IoT & Innovation'];
  readonly industries = ['Software & IT', 'E-commerce', 'Marketing & Media', 'Education', 'Healthcare', 'Finance', 'Other'];
  readonly sizes = ['1-10', '11-50', '51-200', '201-500', '500+'];
  readonly colors = ['#FDB913', '#7BBDE8', '#DDE05A', '#FF8A1F', '#111827'];

  students = signal<Student[]>([
    { id: 1, name: 'Sami Trabelsi', headline: 'Full-stack developer', university: 'ISI Kef', city: 'Tunis',
      bio: 'I build clean web platforms from database to interface and love turning class projects into real products.',
      skills: ['Angular', 'Spring Boot', 'PostgreSQL', 'Docker'], rating: 4.9, sales: 5, joined: 'Sep 2026', available: true,
      color: 'linear-gradient(135deg,#FDB913,#FFE08A)' },
    { id: 2, name: 'Ines Gharbi', headline: 'Mobile app developer', university: 'ESPRIT', city: 'Sfax',
      bio: 'Mobile developer focused on smooth, offline-friendly apps for health and everyday life.',
      skills: ['Flutter', 'Firebase', 'Dart'], rating: 4.7, sales: 3, joined: 'Oct 2026', available: true,
      color: 'linear-gradient(135deg,#7BBDE8,#CFE8F8)' },
    { id: 3, name: 'Karim Bouazizi', headline: 'AI and backend engineer', university: 'ENIT', city: 'Tunis',
      bio: 'I work on language models and APIs, and I like making AI features simple to use.',
      skills: ['Python', 'FastAPI', 'LLM', 'React'], rating: 4.9, sales: 6, joined: 'Aug 2026', available: false,
      color: 'linear-gradient(135deg,#DDE05A,#F3F5B0)' },
    { id: 4, name: 'Rania Mejri', headline: 'UI/UX designer', university: 'ISAMM Manouba', city: 'Manouba',
      bio: 'Designer who prototypes fast and cares about accessible, calm interfaces.',
      skills: ['Figma', 'Framer', 'Prototyping', 'Design systems'], rating: 4.8, sales: 4, joined: 'Sep 2026', available: true,
      color: 'linear-gradient(135deg,#FF8A1F,#FFC98F)' },
    { id: 5, name: 'Mariem Chaabane', headline: 'Brand and motion designer', university: 'ISAMM Manouba', city: 'Sousse',
      bio: 'I create brand identities and motion graphics that make small companies look established.',
      skills: ['Illustrator', 'Photoshop', 'After Effects'], rating: 4.6, sales: 2, joined: 'Nov 2026', available: true,
      color: 'linear-gradient(135deg,#F5D3D3,#FFEAEA)' },
    { id: 6, name: 'Amine Khelifi', headline: 'IoT and embedded engineer', university: 'FST Tunis', city: 'Bizerte',
      bio: 'I connect sensors to the web and build dashboards that make the data useful.',
      skills: ['Arduino', 'MQTT', 'React', 'C++'], rating: 4.5, sales: 1, joined: 'Nov 2026', available: false,
      color: 'linear-gradient(135deg,#DDD5F0,#F1EDFA)' },
  ]);

  projects = signal<Project[]>([
    { id: 1, studentId: 1, title: 'E-commerce Platform', category: 'Web Development', price: 450, rating: 4.8, views: 1240, published: '2026-12-18',
      description: 'A complete online store with a product catalog, cart, secure checkout and an admin panel to manage orders. Built to be restyled with your brand and connected to your payment provider.',
      features: ['Product catalog with search and filters', 'Cart and checkout flow', 'Order management dashboard', 'Responsive on every screen'],
      tech: ['Angular', 'Spring Boot', 'PostgreSQL', 'Docker'], screenshots: shots(1), bg: 'linear-gradient(135deg,#cfe3ff,#eaf2ff)' },
    { id: 2, studentId: 2, title: 'Fitness Tracker App', category: 'Mobile Applications', price: 320, rating: 4.6, views: 860, published: '2026-12-10',
      description: 'A mobile app to log workouts, follow weekly goals and see progress charts. Easy to adapt for gyms, coaches or wellness brands.',
      features: ['Workout and goal tracking', 'Progress charts', 'Push reminders', 'Offline mode'],
      tech: ['Flutter', 'Firebase', 'Dart'], screenshots: shots(2), bg: 'linear-gradient(135deg,#ffe9a8,#fff6d6)' },
    { id: 3, studentId: 3, title: 'AI Study Assistant', category: 'Artificial Intelligence', price: 600, rating: 4.9, views: 2110, published: '2026-12-22',
      description: 'A chat assistant that summarizes course notes, generates quizzes and answers questions about uploaded documents. A strong base for any training or education product.',
      features: ['Document upload and summaries', 'Quiz generation', 'Conversation history', 'Simple REST API'],
      tech: ['Python', 'FastAPI', 'LLM', 'React'], screenshots: shots(3), bg: 'linear-gradient(135deg,#e0d9f7,#f3f0fd)' },
    { id: 4, studentId: 3, title: 'Task Manager', category: 'Web Development', price: 220, rating: 4.7, views: 690, published: '2026-11-30',
      description: 'A kanban-style task manager with projects, due dates and team assignment. Clean dashboard and drag-and-drop boards.',
      features: ['Kanban boards', 'Task assignment', 'Due date reminders', 'Team dashboard'],
      tech: ['React', 'Node.js', 'MongoDB'], screenshots: shots(4), bg: 'linear-gradient(135deg,#d6f0e0,#eefaf2)' },
    { id: 5, studentId: 1, title: 'Portfolio Website', category: 'Web Development', price: 180, rating: 4.5, views: 540, published: '2026-11-18',
      description: 'A modern portfolio website with animated sections, a project gallery and a contact form. Ideal for agencies, freelancers or small studios.',
      features: ['Animated sections', 'Project gallery', 'Contact form', 'SEO ready'],
      tech: ['Angular', 'Tailwind CSS'], screenshots: shots(5), bg: 'linear-gradient(135deg,#cfe3ff,#eaf2ff)' },
    { id: 6, studentId: 4, title: 'Smart Campus Dashboard', category: 'UI/UX & Design', price: 280, rating: 4.8, views: 760, published: '2026-12-15',
      description: 'A dashboard design and prototype for campus life: schedules, rooms, announcements and student services in one place.',
      features: ['Schedule and room views', 'Announcements feed', 'Reusable component library', 'Interactive prototype'],
      tech: ['Figma', 'Framer'], screenshots: shots(6), bg: 'linear-gradient(135deg,#ffe9a8,#fff6d6)' },
    { id: 7, studentId: 5, title: 'Brand Identity Kit', category: 'Multimedia & Creative', price: 150, rating: 4.6, views: 420, published: '2026-12-05',
      description: 'A complete brand kit with logo variations, color palette, typography and social media templates, ready to customize for your company.',
      features: ['Logo and variations', 'Color and type system', 'Social media templates', 'Editable source files'],
      tech: ['Illustrator', 'Photoshop'], screenshots: shots(7), bg: 'linear-gradient(135deg,#ffd9d9,#fff0f0)' },
    { id: 8, studentId: 6, title: 'IoT Plant Monitor', category: 'IoT & Innovation', price: 340, rating: 4.4, views: 380, published: '2026-11-25',
      description: 'Sensors and a web dashboard that track soil moisture, light and temperature, with alerts when plants need attention. Adaptable to greenhouses and smart farming.',
      features: ['Live sensor readings', 'Threshold alerts', 'History charts', 'Open hardware list'],
      tech: ['Arduino', 'MQTT', 'React'], screenshots: shots(8), bg: 'linear-gradient(135deg,#d6f0e0,#eefaf2)' },
  ]);

  requests = signal<ProjectRequest[]>([
    { id: 'REQ-201', projectId: 3, message: 'We would like to adapt the assistant to our internal training content and add French support.',
      budget: 600, deadline: '2027-01-25', date: '2026-12-27', status: 'Pending' },
    { id: 'REQ-199', projectId: 1, message: 'Please restyle the store with our brand colors and connect it to our payment provider.',
      budget: 450, deadline: '2027-01-15', date: '2026-12-20', status: 'Accepted' },
    { id: 'REQ-195', projectId: 4, message: 'We need the boards translated to Arabic and French.',
      budget: 220, deadline: '2026-12-30', date: '2026-12-14', status: 'Declined' },
    { id: 'REQ-190', projectId: 5, message: 'Update the portfolio with our own projects and colors.',
      budget: 180, deadline: '2026-12-10', date: '2026-12-02', status: 'Completed' },
  ]);

  saved = signal<number[]>([2, 3]);

  profile = signal<CompanyProfile>({
    name: 'Atlas Digital', industry: 'Software & IT', size: '11-50', website: '',
    email: 'contact@atlasdigital.example.com', phone: '', address: '',
    about: 'We build digital products for companies across North Africa and look for fresh student talent and ready-made ideas.',
    color: '#FDB913',
  });

  // ---------- derived ----------
  activeRequests = computed(() => this.requests().filter(r => ['Pending', 'Accepted', 'Payment pending'].includes(r.status)));
  needsAction = computed(() => this.requests().filter(r => r.status === 'Accepted').length);
  totalSpent = computed(() => this.requests().filter(r => r.status === 'Completed').reduce((s, r) => s + r.budget, 0));

  completeness = computed(() => {
    const p = this.profile();
    const vals = [p.name, p.industry, p.size, p.website, p.email, p.phone, p.address, p.about];
    return Math.round((vals.filter(v => v.trim()).length / vals.length) * 100);
  });

  notifications = computed(() =>
    this.requests().flatMap(r => {
      const p = this.projectById(r.projectId);
      const s = p ? this.studentById(p.studentId) : undefined;
      if (!p || !s) return [];
      if (r.status === 'Accepted') return [{ icon: 'ph-check-circle', color: 'text-green-600', text: `${s.name} accepted your request on "${p.title}". You can pay now.` }];
      if (r.status === 'Declined') return [{ icon: 'ph-x-circle', color: 'text-red-500', text: `${s.name} declined your request on "${p.title}".` }];
      if (r.status === 'Payment pending') return [{ icon: 'ph-clock', color: 'text-amber-600', text: `Your payment for "${p.title}" is waiting for confirmation.` }];
      return [];
    }),
  );

  // ---------- lookups ----------
  projectById(id: number) { return this.projects().find(p => p.id === id); }
  studentById(id: number) { return this.students().find(s => s.id === id); }
  projectsOf(studentId: number) { return this.projects().filter(p => p.studentId === studentId); }
  requestFor(projectId: number) { return this.requests().find(r => r.projectId === projectId && r.status !== 'Declined'); }
  isSaved(id: number) { return this.saved().includes(id); }

  // ---------- actions ----------
  private nextId = 202;

  toggleSaved(id: number) {
    const was = this.isSaved(id);
    this.saved.update(l => (was ? l.filter(x => x !== id) : [...l, id]));
    this.toast(was ? 'Removed from saved' : 'Saved to your list');
  }

  sendRequest(projectId: number, message: string, budget: number, deadline: string) {
    const req: ProjectRequest = {
      id: `REQ-${this.nextId++}`, projectId, message, budget, deadline,
      date: new Date().toISOString().slice(0, 10), status: 'Pending',
    };
    this.requests.update(l => [req, ...l]);
    this.toast('Request sent. The student will review it.');
  }

  cancelRequest(id: string) {
    this.requests.update(l => l.filter(r => r.id !== id));
    this.toast('Request cancelled');
  }

  payRequest(id: string, method: string) {
    this.requests.update(l => l.map(r => (r.id === id ? { ...r, status: 'Payment pending' as RequestStatus } : r)));
    this.toast(`Payment sent by ${method}. Waiting for confirmation.`);
  }

  saveProfile(p: CompanyProfile) {
    this.profile.set(p);
    this.toast('Company profile saved');
  }

  // ---------- toast ----------
  toastMsg = signal<string | null>(null);
  private timer?: ReturnType<typeof setTimeout>;
  toast(message: string) {
    this.toastMsg.set(message);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.toastMsg.set(null), 2600);
  }

  // ---------- helpers ----------
  badge(status: string): string {
    const base = 'inline-block rounded-full px-3 py-1 text-[12px] font-semibold ';
    const map: Record<string, string> = {
      Pending: 'bg-amber-100 text-amber-700', Accepted: 'bg-sky-100 text-sky-700',
      'Payment pending': 'bg-orange-100 text-orange-700', Completed: 'bg-green-100 text-green-700',
      Declined: 'bg-red-100 text-red-600',
    };
    return base + (map[status] ?? 'bg-gray-100 text-gray-600');
  }

  initials(name: string) { return name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase(); }

  fmtDate(value: string | Date): string {
    const d = typeof value === 'string' ? new Date(+value.slice(0, 4), +value.slice(5, 7) - 1, +value.slice(8, 10)) : value;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
}