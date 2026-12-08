import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Request {
  id: number;
  companyName: string;
  companyLogo: string;
  projectTitle: string;
  budget: string;
  deadline: string;
  status: 'New' | 'Pending' | 'Accepted' | 'Rejected';
  description?: string;
  createdDate: string;
}

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './requests.component.html',
  styleUrl: './requests.component.css'
})
export class RequestsComponent {
  selectedFilter: 'all' | 'new' | 'pending' | 'accepted' | 'rejected' = 'all';

  requests: Request[] = [
    {
      id: 1,
      companyName: 'Tech Solutions Inc.',
      companyLogo: 'TS',
      projectTitle: 'UI/UX Design for Brand Website',
      budget: '300 DT',
      deadline: 'Nov 15, 2026',
      status: 'New',
      description: 'We need a modern, responsive design for our new brand website. The design should be clean, professional, and user-friendly.',
      createdDate: 'Nov 1, 2026'
    },
    {
      id: 2,
      companyName: 'Digital Creators',
      companyLogo: 'DC',
      projectTitle: '3D Animation for Campaign',
      budget: '500 DT',
      deadline: 'Nov 20, 2026',
      status: 'Pending',
      description: 'Looking for high-quality 3D animation for our upcoming marketing campaign. Should include product visualization and motion graphics.',
      createdDate: 'Oct 28, 2026'
    },
    {
      id: 3,
      companyName: 'StartUp Hub',
      companyLogo: 'SH',
      projectTitle: 'Mobile App Development',
      budget: '800 DT',
      deadline: 'Dec 1, 2026',
      status: 'Accepted',
      description: 'Need a cross-platform mobile app for our startup. Features include user authentication, real-time updates, and payment integration.',
      createdDate: 'Oct 25, 2026'
    },
    {
      id: 4,
      companyName: 'Creative Agency',
      companyLogo: 'CA',
      projectTitle: 'Branding Package Design',
      budget: '350 DT',
      deadline: 'Nov 10, 2026',
      status: 'New',
      description: 'Complete branding package including logo design, business cards, letterheads, and brand guidelines.',
      createdDate: 'Oct 30, 2026'
    },
    {
      id: 5,
      companyName: 'E-Commerce Plus',
      companyLogo: 'EP',
      projectTitle: 'Product Photography',
      budget: '200 DT',
      deadline: 'Nov 5, 2026',
      status: 'Rejected',
      description: 'Professional product photography for our e-commerce store. Need 50+ high-quality images with editing.',
      createdDate: 'Oct 20, 2026'
    }
  ];

  constructor(private router: Router) {}

  get filteredRequests(): Request[] {
    if (this.selectedFilter === 'all') return this.requests;
    return this.requests.filter(r => r.status.toLowerCase() === this.selectedFilter);
  }

  get requestCount(): number {
    return this.filteredRequests.length;
  }

  setFilter(filter: 'all' | 'new' | 'pending' | 'accepted' | 'rejected'): void {
    this.selectedFilter = filter;
  }

  viewRequestDetails(request: Request): void {
    this.router.navigate(['/request-details', request.id]);
  }

  acceptRequest(request: Request, event: Event): void {
    event.stopPropagation();
    request.status = 'Accepted';
    console.log('Request accepted:', request.id);
  }

  rejectRequest(request: Request, event: Event): void {
    event.stopPropagation();
    request.status = 'Rejected';
    console.log('Request rejected:', request.id);
  }

  // Navigation methods
  navigateToHome(): void {
    this.router.navigate(['/student-dashboard']);
  }

  navigateToProjects(): void {
    this.router.navigate(['/my-projects']);
  }

  navigateToRequests(): void {
    this.router.navigate(['/requests']);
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
