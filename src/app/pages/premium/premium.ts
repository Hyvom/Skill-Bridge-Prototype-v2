import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type PlanKey = 'student' | 'business';

@Component({
  selector: 'app-premium',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './premium.html',
})
export class Premium {
  selectedPlan = signal<PlanKey | null>(null);
  paymentDone = signal(false);

  selectPlan(plan: PlanKey) {
    this.selectedPlan.set(plan);
    // scroll to form
    setTimeout(() => {
      document.getElementById('payment-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  submit(e: Event) {
    e.preventDefault();
    this.paymentDone.set(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  back() {
    this.selectedPlan.set(null);
    this.paymentDone.set(false);
  }

  get plan() {
    return this.selectedPlan();
  }

  plans = {
    student: {
      name: 'Student Premium',
      price: '9',
      period: 'month',
      icon: 'fa-graduation-cap',
      color: 'from-[#b5af36] to-[#e2e05f]',
      badge: 'Most Popular',
      perks: [
        { icon: 'fa-infinity',      text: 'Unlimited project uploads' },
        { icon: 'fa-palette',       text: 'Premium profile customization' },
        { icon: 'fa-star',          text: 'Featured in search results' },
        { icon: 'fa-badge-check',   text: 'Verified student badge' },
        { icon: 'fa-chart-line',    text: 'Profile analytics & insights' },
        { icon: 'fa-comments',      text: 'Priority business messages' },
      ],
      limit: 'Free plan is limited to 3 project uploads and a basic profile.',
    },
    business: {
      name: 'Business Premium',
      price: '29',
      period: 'month',
      icon: 'fa-briefcase',
      color: 'from-[#13222f] to-[#2E5E97]',
      badge: 'Full Access',
      perks: [
        { icon: 'fa-magnifying-glass', text: 'Browse & explore all student projects' },
        { icon: 'fa-envelope-open-text', text: 'Contact any student directly' },
        { icon: 'fa-sliders',           text: 'Request project customizations' },
        { icon: 'fa-building',          text: 'Company profile & branding' },
        { icon: 'fa-chart-pie',         text: 'Hiring analytics dashboard' },
        { icon: 'fa-headset',           text: 'Dedicated support' },
      ],
      limit: 'Free plan restricts browsing and blocks direct student contact.',
    },
  };
}
