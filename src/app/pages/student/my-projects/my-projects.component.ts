import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

interface Project {
  id: number;
  name: string;
  price: string;
  status: 'Active' | 'Sold';
  rating: number;
  image: string;
}

@Component({
  selector: 'app-my-projects',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './my-projects.component.html',
  styleUrl: './my-projects.component.css'
})
export class MyProjectsComponent {
  constructor(private router: Router) {}

  projects: Project[] = [
    {
      id: 1,
      name: 'Online Banking platform',
      price: '250 DT',
      status: 'Sold',
      rating: 4,
      image: 'images/projects/Proj1.jpg'
    },
    {
      id: 2,
      name: 'Design Class',
      price: '180 DT',
      status: 'Active',
      rating: 5,
      image: 'images/projects/Proj2.jpg'
    },
    {
      id: 3,
      name: 'E-commerce Platform',
      price: '300 DT',
      status: 'Active',
      rating: 4,
      image: 'images/projects/Proj3.jpg'
    },
    {
      id: 4,
      name: 'Mobile App Design',
      price: '200 DT',
      status: 'Active',
      rating: 5,
      image: 'images/projects/Proj4.jpg'
    },
    {
      id: 5,
      name: 'Portfolio Website',
      price: '150 DT',
      status: 'Active',
      rating: 4,
      image: 'images/projects/Proj5.jpg'
    },
    {
      id: 6,
      name: 'Social Media Dashboard',
      price: '220 DT',
      status: 'Sold',
      rating: 5,
      image: 'images/projects/Proj6.jpg'
    },
    {
      id: 7,
      name: 'Booking System',
      price: '280 DT',
      status: 'Active',
      rating: 4,
      image: 'images/projects/Proj7.jpg'
    },
    {
      id: 8,
      name: 'CRM Dashboard',
      price: '320 DT',
      status: 'Active',
      rating: 5,
      image: 'images/projects/Proj8.jpg'
    }
  ];

  getTotalProjects(): number {
    return this.projects.length;
  }

  getStars(rating: number): number[] {
    return Array.from({ length: 5 }, (_, i) => i);
  }

  isStarFilled(index: number, rating: number): boolean {
    return index < rating;
  }

  onAddNewProject(): void {
    this.router.navigate(['/add-project']);
  }

  onViewProject(project: Project): void {
    this.router.navigate(['/project-details', project.id]);
  }

  onEditProject(project: Project): void {
    this.router.navigate(['/add-project'], { queryParams: { id: project.id } });
  }

  logout(): void {
    console.log('Logout');
    this.router.navigate(['/login']);
  }
}
