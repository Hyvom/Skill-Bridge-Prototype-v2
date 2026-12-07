import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-project',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-project.component.html',
  styleUrl: './add-project.component.css'
})
export class AddProjectComponent {
  projectName: string = '';
  description: string = '';
  category: string = '';
  price: number = 0;
  videoFile: File | null = null;
  supportingFiles: File[] = [];
  
  maxDescriptionLength = 2000;

  categories = [
    'Web Development',
    'Mobile Development',
    'UI/UX Design',
    'Graphic Design',
    'Video Editing',
    'Content Writing',
    'Digital Marketing',
    'Other'
  ];

  constructor(private router: Router) {}

  get descriptionLength(): number {
    return this.description.length;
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

  onVideoSelect(event: any): void {
    const file = event.target.files[0];
    if (file && file.type.startsWith('video/')) {
      this.videoFile = file;
    }
  }

  onVideoDropped(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];
    if (file && file.type.startsWith('video/')) {
      this.videoFile = file;
    }
  }

  onSupportingFilesSelect(event: any): void {
    const files = Array.from(event.target.files) as File[];
    this.supportingFiles.push(...files);
  }

  removeFile(index: number): void {
    this.supportingFiles.splice(index, 1);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onCancel(): void {
    this.router.navigate(['/my-projects']);
  }

  onSaveDraft(): void {
    console.log('Saving draft...');
    // Add save draft logic
  }

  onPublish(): void {
    console.log('Publishing project...', {
      projectName: this.projectName,
      description: this.description,
      category: this.category,
      price: this.price,
      videoFile: this.videoFile,
      supportingFiles: this.supportingFiles
    });
    // Add publish logic
  }
}
