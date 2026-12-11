import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { FormsModule } from '@angular/forms';

type TaskStatus = 'To Do' | 'In Progress' | 'In Review' | 'Completed';
type OrderTab = 'overview' | 'tasks' | 'files' | 'activity';

interface Task {
  id: number;
  title: string;
  status: TaskStatus;
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  assignee?: string;
}

interface OrderDetails {
  id: number;
  name: string;
  companyName: string;
  status: 'In Progress' | 'Completed';
  orderDate: string;
  deadline?: string;
  delivered?: string;
  totalAmount: string;
  paymentStatus: 'Pending' | 'Paid';
  image: string;
  description: string;
  requirements: string[];
  tasks: Task[];
  files: { name: string; size: string; type: string }[];
}

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  templateUrl: './order-details.component.html',
})

export class OrderDetailsComponent implements OnInit {
  activeTab: 'overview' | 'tasks' | 'files' | 'activity' = 'overview';
  orderId: number = 0;
  order: OrderDetails | null = null;

  // Stable arrays used by the drag & drop columns
  readonly statuses: TaskStatus[] = ['To Do', 'In Progress', 'In Review', 'Completed'];
  columns: Record<TaskStatus, Task[]> = {
    'To Do': [],
    'In Progress': [],
    'In Review': [],
    'Completed': []
  };

  // Add Ticket Modal
  showAddTicketModal: boolean = false;
  newTicket = {
    title: '',
    description: '',
    priority: 'Medium' as 'Low' | 'Medium' | 'High',
    dueDate: '',
    status: 'To Do' as TaskStatus
  };

  // Mock data for orders
  private mockOrders: OrderDetails[] = [
    {
      id: 1,
      name: 'Website Redesign',
      companyName: 'Tech Corp',
      status: 'In Progress',
      orderDate: 'Oct 20, 2026',
      deadline: 'Nov 15, 2026',
      totalAmount: '250 DT',
      paymentStatus: 'Paid',
      image: 'images/projects/projet1.jpg',
      description: 'Complete redesign of the company website with modern UI/UX principles. Focus on responsive design, accessibility, and performance optimization.',
      requirements: [
        'Modern and clean design',
        'Mobile-responsive layout',
        'SEO optimization',
        'Fast loading times',
        'Accessibility compliance (WCAG 2.1)'
      ],
      tasks: [
        { id: 1, title: 'Create wireframes', status: 'Completed', priority: 'High', dueDate: 'Oct 25, 2026' },
        { id: 2, title: 'Design homepage', status: 'In Progress', priority: 'High', dueDate: 'Nov 1, 2026' },
        { id: 3, title: 'Develop responsive layout', status: 'To Do', priority: 'Medium', dueDate: 'Nov 10, 2026' },
        { id: 4, title: 'Testing and QA', status: 'To Do', priority: 'High', dueDate: 'Nov 14, 2026' }
      ],
      files: [
        { name: 'design-mockups.fig', size: '12.4 MB', type: 'Figma' },
        { name: 'brand-guidelines.pdf', size: '2.1 MB', type: 'PDF' }
      ]
    },
    {
      id: 2,
      name: 'E-commerce App',
      companyName: 'Retail Solutions',
      status: 'Completed',
      orderDate: 'Sep 15, 2026',
      delivered: 'Oct 28, 2026',
      totalAmount: '450 DT',
      paymentStatus: 'Paid',
      image: 'images/projects/projet2.jpg',
      description: 'Development of a full-featured e-commerce mobile application with payment integration, product catalog, and order management system.',
      requirements: [
        'Product catalog with search and filters',
        'Shopping cart functionality',
        'Secure payment integration',
        'Order tracking system',
        'User authentication and profiles'
      ],
      tasks: [
        { id: 1, title: 'Setup project structure', status: 'Completed', priority: 'High', dueDate: 'Sep 20, 2026' },
        { id: 2, title: 'Implement product catalog', status: 'Completed', priority: 'High', dueDate: 'Oct 5, 2026' },
        { id: 3, title: 'Payment integration', status: 'Completed', priority: 'High', dueDate: 'Oct 15, 2026' },
        { id: 4, title: 'Testing and deployment', status: 'Completed', priority: 'High', dueDate: 'Oct 28, 2026' }
      ],
      files: [
        { name: 'app-source-code.zip', size: '45.2 MB', type: 'ZIP' },
        { name: 'api-documentation.pdf', size: '3.8 MB', type: 'PDF' },
        { name: 'deployment-guide.pdf', size: '1.5 MB', type: 'PDF' }
      ]
    },
    {
      id: 3,
      name: 'Marketing Campaign',
      companyName: 'Digital Agency',
      status: 'Completed',
      orderDate: 'Sep 1, 2026',
      delivered: 'Oct 20, 2026',
      totalAmount: '180 DT',
      paymentStatus: 'Paid',
      image: 'images/projects/projet3.jpg',
      description: 'Comprehensive digital marketing campaign including social media content, email templates, and promotional materials.',
      requirements: [
        'Social media graphics (10 designs)',
        'Email newsletter templates (5 designs)',
        'Banner ads for web',
        'Brand consistency across all materials',
        'Source files included'
      ],
      tasks: [
        { id: 1, title: 'Research and planning', status: 'Completed', priority: 'Medium', dueDate: 'Sep 10, 2026' },
        { id: 2, title: 'Create social media content', status: 'Completed', priority: 'High', dueDate: 'Oct 1, 2026' },
        { id: 3, title: 'Design email templates', status: 'Completed', priority: 'High', dueDate: 'Oct 10, 2026' },
        { id: 4, title: 'Final review and delivery', status: 'Completed', priority: 'Medium', dueDate: 'Oct 20, 2026' }
      ],
      files: [
        { name: 'social-media-pack.zip', size: '25.6 MB', type: 'ZIP' },
        { name: 'email-templates.zip', size: '8.9 MB', type: 'ZIP' },
        { name: 'brand-assets.zip', size: '15.3 MB', type: 'ZIP' }
      ]
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.orderId = +params['id'];
      this.loadOrderDetails();
    });
  }

  loadOrderDetails(): void {
    this.order = this.mockOrders.find(o => o.id === this.orderId) || null;
    this.buildColumns();
  }

  private buildColumns(): void {
    this.statuses.forEach(s => (this.columns[s] = []));
    this.order?.tasks.forEach(t => this.columns[t.status].push(t));
  }

  setActiveTab(tab: 'overview' | 'tasks' | 'files' | 'activity'): void {
    this.activeTab = tab;
  }

  getTasksByStatus(status: string): Task[] {
    return this.columns[status as TaskStatus] ?? [];
  }

  getTaskCount(status: string): number {
    return this.getTasksByStatus(status).length;
  }

  getPriorityClass(priority: string): string {
    const map: Record<string, string> = {
      High: 'bg-red-500/15 text-[#dc2626] border-red-500/30',
      Medium: 'bg-[#FF8A1F]/20 text-[#c2410c] border-[#FF8A1F]/30',
      Low: 'bg-slate-400/20 text-slate-600 border-slate-400/30'
    };
    return map[priority] ?? map['Low'];
  }
  getStatusClass(status: string): string {
    return status.toLowerCase().replace(/\s+/g, '-');
  }

  getFileIcon(type: string): string {
    const icons: Record<string, string> = {
      pdf: 'ph-file-pdf',
      zip: 'ph-file-zip',
      figma: 'ph-figma-logo'
    };
    return icons[type.toLowerCase()] ?? 'ph-file';
  }

  private formatDate(iso: string): string {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  readonly tabs: { key: OrderTab; label: string; icon: string }[] = [
  { key: 'overview', label: 'Overview', icon: 'ph-info' },
  { key: 'tasks', label: 'Tasks', icon: 'ph-list-checks' },
  { key: 'files', label: 'Files', icon: 'ph-file' },
  { key: 'activity', label: 'Activity', icon: 'ph-clock-clockwise' }
  ];

  readonly statusIcons: Record<TaskStatus, string> = {
    'To Do': 'ph-circle',
    'In Progress': 'ph-arrow-clockwise',
    'In Review': 'ph-eye',
    'Completed': 'ph-check-circle'
  };

  tabCount(key: OrderTab): string {
    if (key === 'tasks') return ` (${this.order?.tasks.length ?? 0})`;
    if (key === 'files') return ` (${this.order?.files.length ?? 0})`;
    return '';
  }

  downloadFile(file: any): void {
    console.log('Downloading file:', file.name);
  }

  onTaskDrop(event: CdkDragDrop<Task[]>, newStatus: string): void {
    if (event.previousContainer === event.container) {
      // Same column - reorder
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // Different column - transfer and update status
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

      const task = event.container.data[event.currentIndex];
      task.status = newStatus as TaskStatus;
    }

    // Keep order.tasks in sync with the columns
    if (this.order) {
      this.order.tasks = this.statuses.flatMap(s => this.columns[s]);
    }
  }

  backToOrders(): void {
    this.router.navigate(['/my-orders']);
  }

  openAddTicketModal(): void {
    this.showAddTicketModal = true;
  }

  closeAddTicketModal(): void {
    this.showAddTicketModal = false;
    this.resetTicketForm();
  }

  resetTicketForm(): void {
    this.newTicket = {
      title: '',
      description: '',
      priority: 'Medium',
      dueDate: '',
      status: 'To Do'
    };
  }

  submitNewTicket(): void {
    if (!this.order || !this.newTicket.title || !this.newTicket.dueDate) {
      return;
    }

    const newTask: Task = {
      id: Math.max(0, ...this.order.tasks.map(t => t.id)) + 1,
      title: this.newTicket.title,
      status: this.newTicket.status,
      priority: this.newTicket.priority,
      dueDate: this.formatDate(this.newTicket.dueDate)
    };

    this.order.tasks.push(newTask);
    this.columns[newTask.status].push(newTask);
    this.closeAddTicketModal();

    // Switch to tasks tab to show the new ticket
    this.activeTab = 'tasks';

    console.log('New ticket added:', newTask);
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
    console.log('Navigate to messages');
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