import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Project {
  id: number;
  name: string;
  companyName: string;
  status: 'In Progress' | 'Completed';
  deadline?: string;
  delivered?: string;
  image: string;
  tasksCount: {
    todo: number;
    inProgress: number;
    inReview: number;
    completed: number;
  };
}

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-orders.component.html',
  styleUrl: './my-orders.component.css'
})
export class MyOrdersComponent {
  selectedFilter: 'all' | 'in-progress' | 'completed' = 'all';

  projects: Project[] = [
    {
      id: 1,
      name: 'Website Redesign',
      companyName: 'Tech Corp',
      status: 'In Progress',
      deadline: 'Nov 15, 2026',
      image: 'images/projects/projet1.jpg',
      tasksCount: { todo: 0, inProgress: 1, inReview: 0, completed: 0 }
    },
    {
      id: 2,
      name: 'E-commerce App',
      companyName: 'Retail Solutions',
      status: 'Completed',
      delivered: 'Oct 28, 2026',
      image: 'images/projects/projet2.jpg',
      tasksCount: { todo: 0, inProgress: 0, inReview: 0, completed: 2 }
    },
    {
      id: 3,
      name: 'Marketing Campaign',
      companyName: 'Digital Agency',
      status: 'Completed',
      delivered: 'Oct 20, 2026',
      image: 'images/projects/projet3.jpg',
      tasksCount: { todo: 0, inProgress: 0, inReview: 0, completed: 1 }
    }
  ];

  constructor(private router: Router) {}

  get filteredProjects(): Project[] {
    if (this.selectedFilter === 'all') return this.projects;
    if (this.selectedFilter === 'in-progress') {
      return this.projects.filter(p => p.status === 'In Progress');
    }
    if (this.selectedFilter === 'completed') {
      return this.projects.filter(p => p.status === 'Completed');
    }
    return this.projects;
  }

  setFilter(filter: 'all' | 'in-progress' | 'completed'): void {
    this.selectedFilter = filter;
  }

  viewProjectDetails(project: Project): void {
    this.router.navigate(['/order-details', project.id]);
  }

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
    console.log('Navigate to calendar');
  }

  navigateToOrders(): void {
    this.router.navigate(['/my-orders']);
  }

  navigateToEarnings(): void {
    console.log('Navigate to earnings');
  }

  navigateToSettings(): void {
    console.log('Navigate to settings');
  }

  logout(): void {
    console.log('Logout');
    this.router.navigate(['/login']);
  }
}
