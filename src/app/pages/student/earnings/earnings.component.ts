import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Transaction {
  projectName: string;
  date: string;
  amount: string;
  icon: string;
}

@Component({
  selector: 'app-earnings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './earnings.component.html',
  styleUrls: ['./earnings.component.css']
})
export class EarningsComponent {
  constructor(private router: Router) {}

  totalEarnings = '750 DT';
  earningsGrowth = '42';
  completedOrders = '05';
  pendingOrders = '02';
  
  // Color scheme matching dashboard
  statColors = {
    earnings: '#7BBDE8',      // Blue
    completed: '#FDB913',     // Amber
    pending: '#FF8A1F'        // Orange
  };
  
  chartMonths = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  
  // 11 points for the earnings chart
  chartPoints = [27.5, 36.8, 47.2, 53.9, 56.5, 65.9, 70.3, 64.3, 74.1, 76.4, 84.7];

  get linePoints(): string {
    return this.chartPoints.map((p, i) => `${i * 10},${100 - p}`).join(' ');
  }

  transactions: Transaction[] = [
    { projectName: 'Project Name', date: 'Jun 28, 2026', amount: '+40 DT', icon: 'ph-image' },
    { projectName: 'Project Name', date: 'Jul 1, 2026', amount: '+80 DT', icon: 'ph-image' },
    { projectName: 'Project Name', date: 'Sep 19, 2026', amount: '+150 DT', icon: 'ph-image' },
    { projectName: 'Project Name', date: 'Oct 28, 2026', amount: '+180 DT', icon: 'ph-image' }
  ];

  // Transaction colors (cycling through theme colors)
  transactionColors = ['#FDB913', '#DDE05A', '#7BBDE8', '#FF8A1F'];

  getTransactionColor(index: number): string {
    return this.transactionColors[index % this.transactionColors.length];
  }

  selectedPeriod = 'Last 6 Months';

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
    console.log('Navigate to messages');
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
