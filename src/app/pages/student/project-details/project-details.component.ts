import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

interface ProjectFile {
  name: string;
  type: string;
  size: string;
}

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-details.component.html',
})

export class ProjectDetailsComponent implements OnInit {
  activeTab: 'overview' | 'requests' | 'activity' = 'overview';
  readonly tabs = [
  { key: 'overview', label: 'Overview' },
  { key: 'requests', label: 'Requests' },
  { key: 'activity', label: 'Activity' }
  ] as const;
  
  project = {
    id: 1,
    name: 'Task Management App',
    category: 'Web Development',
    createdDate: '24 Oct 2026',
    updatedDate: '6 Nov 2026',
    price: '180 DT',
    status: 'Active',
    visibility: 'Public',
    description: 'A responsive task management app for organizing projects, tracking progress, and collaborating with a team. Includes a Kanban board, task assignment, due dates, and a clean dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Responsive'],
    videoUrl: 'images/projects/projet2.jpg',
    files: [
      { name: 'taskflow-source.zip', type: 'ZIP', size: '8.4 MB' },
      { name: 'setup-guide.pdf', type: 'PDF', size: '1.2 MB' }
    ],
    performance: {
      views: 128,
      requests: 2,
      sales: 0
    }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get project ID from route params if needed
    const id = this.route.snapshot.params['id'];
    if (id) {
      // Load project data based on ID
    }
  }

  setActiveTab(tab: 'overview' | 'requests' | 'activity'): void {
    this.activeTab = tab;
  }

  onPreview(): void {
    console.log('Preview project');
  }

  onEdit(): void {
    this.router.navigate(['/add-project']);
  }

  onUnpublish(): void {
    console.log('Unpublish project');
  }

  downloadFile(file: ProjectFile): void {
    console.log('Downloading file:', file.name);
  }

  manageFiles(): void {
    console.log('Manage files');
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
    console.log('Navigate to calendar');
  }

  navigateToOrders(): void {
    console.log('Navigate to orders');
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
