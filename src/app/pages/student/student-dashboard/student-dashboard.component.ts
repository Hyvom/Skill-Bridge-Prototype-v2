import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface StatCard {
  icon: string;
  count: string;
  label: string;
  countColor: string;
}

interface Activity {
  icon: string;
  title: string;
  company: string;
  time: string;
  badge?: string;
}

interface Project {
  title: string;
  price: string;
  status: string;
  image: string;
}

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.css']
})
export class StudentDashboardComponent {
  constructor(private router: Router) {}

  statCards: StatCard[] = [
    { icon: 'ph-folder',       count: '08',     label: 'My Projects',      countColor: '#FDB913' },
    { icon: 'ph-chat-circle',  count: '03',     label: 'New Requests',     countColor: '#DDE05A' },
    { icon: 'ph-wallet',       count: '750 DT', label: 'Total Earnings',   countColor: '#7BBDE8' },
    { icon: 'ph-shopping-bag', count: '05',     label: 'Completed Orders', countColor: '#FF8A1F' },
  ];

  recentActivities: Activity[] = [
    { icon: 'ph-bell',          title: 'New customization request',    company: 'Company Name', time: '10 min ago', badge: 'New' },
    { icon: 'ph-check-circle',  title: 'Project successfully delivered', company: 'Company Name', time: '1 hour ago' },
    { icon: 'ph-calendar-dots', title: 'Project Meeting',              company: 'Company Name', time: '1 hour ago' },
  ];

  currentEarnings = '750 DT';
  chartMonths = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];

  // 11 points, each = value as % of 750 (y axis max)
  chartPoints = [27.5, 36.8, 47.2, 53.9, 56.5, 65.9, 70.3, 64.3, 74.1, 76.4, 84.7];

  get linePoints(): string {
    return this.chartPoints.map((p, i) => `${i * 10},${100 - p}`).join(' ');
  }

  projects: Project[] = [
    { title: 'Online Banking platform', price: '250 DT', status: 'Active', image: 'images/projects/projet1.jpg' },
    { title: 'Design Class',            price: '500 DT', status: 'Active', image: 'images/projects/projet2.jpg' },
    { title: 'Project Name',            price: '250 DT', status: 'Active', image: 'images/projects/projet3.jpg' },
  ];

  // Navigation methods
  navigateToHome(): void {
    this.router.navigate(['/student-dashboard']);
  }

  navigateToProjects(): void {
    this.router.navigate(['/my-projects']);
  }

  navigateToRequests(): void {
    console.log('Navigate to requests');
  }

  navigateToMessages(): void {
    this.router.navigate(['/messages']);
  }

  navigateToCalendar(): void {
    this.router.navigate(['/calendar']);
  }

  navigateToOrders(): void {
    this.router.navigate(['/my-orders']);
  }

  navigateToEarnings(): void {
    this.router.navigate(['/earnings']);
  }

  navigateToSettings(): void {
    this.router.navigate(['/settings']);
  }

  logout(): void {
    console.log('Logout');
    this.router.navigate(['/login']);
  }
}
