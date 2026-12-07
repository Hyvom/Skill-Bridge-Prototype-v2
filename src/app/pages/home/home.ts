import { Component, ElementRef, afterNextRender, computed, signal, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, NgTemplateOutlet, Reveal],
  templateUrl: './home.html',
  host: {
    class: 'block',
    '(window:scroll)': 'updateProgress()',
    '(window:resize)': 'updateProgress()',
  },
})
export class Home {
  rings = [420, 640, 860];

  // ---------- Discover section ----------
  galleryTitle = 'Discover 100+ Student Projects';
  projectImages = Array.from({ length: 8 }, (_, i) => ({ src: `/images/project-${i + 1}.jpg`, n: i + 1 }));
  rowTop = this.projectImages;
  rowBottom = [...this.projectImages.slice(4), ...this.projectImages.slice(0, 4)];
  onImgError(e: Event) { (e.target as HTMLImageElement).style.display = 'none'; }

  topics = [
    'Motion Design', 'Web Development', 'Mobile Applications', 'Artificial Intelligence',
    'UI/UX & Design', 'Multimedia & Creative', 'IoT & Innovation', 'Marketing',
  ];

  before = [
    'Projects stay in a classroom folder',
    'Businesses cannot see what students build',
    'No simple way to ask for changes',
    'Contact and payment happen off-platform',
  ];
  after = [
    'Projects live on a student profile',
    'Businesses browse screenshots and descriptions',
    'Request a customized version in one step',
    'Chat and payment stay in one place',
  ];

  services = [
    { n: '01', title: 'Showcase your projects', text: 'Upload screenshots and a short description of your best work. Build a profile that businesses can find.', tags: ['Projects', 'Profile', 'Visibility'] },
    { n: '02', title: 'Discover student talent', text: 'Browse student projects and profiles in one place. See what a student can build before you get in touch.', tags: ['Browse', 'Profiles', 'Contact'] },
    { n: '03', title: 'Request and buy a project', text: 'Ask a student to customize a project. Chat once they accept, then pay through a confirmed transaction.', tags: ['Request', 'Messaging', 'Payment'] },
  ];

  // ---------- Process (scroll-driven wheel) ----------
  steps = [
    { title: 'Share Your Vision', text: 'Students showcase their projects and skills. Businesses share their challenges, needs and ideas.', tags: ['Ideas', 'Skills', 'Needs'], cta: 'Get started', tint: '#c7e3ec' },
    { title: 'Discover the Right Match', text: 'Businesses browse student projects and profiles to find a creator whose work fits.', tags: ['Explore', 'Compare', 'Shortlist'], cta: 'Browse projects', tint: '#fde7ad' },
    { title: 'Send a Request', text: 'Pick a project, then ask the student to customize it for your business.', tags: ['Select', 'Request', 'Customize'], cta: 'Send a request', tint: '#cfe8d5' },
    { title: 'Talk It Through', text: 'Once the student accepts, chat to agree on the changes and the details.', tags: ['Chat', 'Agree', 'Plan'], cta: 'Open messaging', tint: '#f5d3d3' },
    { title: 'Confirm the Payment', text: 'Our team confirms the transaction before the project is handed over.', tags: ['Pay', 'Verify', 'Deliver'], cta: 'Join now', tint: '#ddd5f0' },
  ];
  stepAngle = 45; // degrees between two steps on the wheel
  // scroll distance per step: 70vh  (change 70 to go faster or slower)
  processHeight = `calc(100vh + ${(this.steps.length - 1) * 70}vh)`;

  processEl = viewChild<ElementRef<HTMLElement>>('process');
  progress = signal(0); // 0 .. steps.length - 1
  active = computed(() => Math.round(this.progress()));
  wheelDeg = computed(() => -this.progress() * this.stepAngle);

  constructor() { afterNextRender(() => this.updateProgress()); }

  updateProgress() {
    const el = this.processEl()?.nativeElement;
    if (!el || typeof window === 'undefined') return;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const p = Math.min(Math.max(-el.getBoundingClientRect().top / scrollable, 0), 1);
    this.progress.set(p * (this.steps.length - 1));
  }

  labelOpacity(i: number) { return Math.max(0, 1 - Math.abs(i - this.progress()) * 2.2); }

  goTo(i: number) {
    const el = this.processEl()?.nativeElement;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (i / (this.steps.length - 1)) * scrollable, behavior: 'smooth' });
  }

  // ---------- Pricing / testimonials / FAQ ----------
  studentFeatures = [
    'Publish up to 3 projects',
    'Showcase your skills and portfolio',
    'Get discovered by businesses',
    'Connect with potential collaborators',
    'Work together to adapt existing projects',
  ];
  businessFeatures = [
    'Explore student projects',
    'Discover emerging talent',
    'Connect directly with creators',
    'Request project customization',
    'Explore collaboration opportunities',
  ];

  testimonials = [
    { quote: 'We discovered fresh ideas and talented students through SkillBridge. The platform makes it easier to find creative solutions and connect with emerging talent.', name: 'Amel Ben Amor', role: 'Business Development Manager' },
    { quote: "SkillBridge gave me the opportunity to showcase my projects and share my skills with businesses. It's a great way to turn academic work into real opportunities.", name: 'Fedi Gharbi', role: 'Computer Science Student' },
  ];

  faqs = [
    { q: 'What is SkillBridge.tn?', a: 'SkillBridge connects students and businesses. Students publish their projects, and businesses browse them, send requests and buy the work they need.' },
    { q: 'Who can join SkillBridge?', a: 'Students who want to showcase their projects, and businesses looking for fresh talent and ready-made ideas. Each group signs up with its own account.' },
    { q: 'Is SkillBridge free for students?', a: 'Yes. Students can publish up to 3 projects for free. A Premium plan removes the upload limit.' },
    { q: 'How does buying a project work?', a: 'A business sends a request on a project. If the student accepts, you chat to agree on the changes. Our team confirms the payment before the project is handed over.' },
  ];

  openFaq = signal<number | null>(0);
  toggleFaq(i: number) { this.openFaq.update(c => (c === i ? null : i)); }

  initials(name: string) { return name.split(' ').map(p => p[0]).slice(0, 2).join(''); }
}