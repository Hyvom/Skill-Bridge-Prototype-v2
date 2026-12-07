import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface UserSettings {
  fullName: string;
  email: string;
  bio: string;
  emailNotifications: boolean;
  newRequestAlerts: boolean;
  marketingUpdates: boolean;
  twoFactorAuth: boolean;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent {
  constructor(private router: Router) {}

  settings: UserSettings = {
    fullName: 'Nour Ben Ali',
    email: 'nour.benali@isamm.tn',
    bio: 'Passionate about design and UI/UX.',
    emailNotifications: true,
    newRequestAlerts: true,
    marketingUpdates: false,
    twoFactorAuth: false
  };

  saveChanges(): void {
    console.log('Settings saved:', this.settings);
    // Add your save logic here
    alert('Changes saved successfully!');
  }

  changePassword(): void {
    console.log('Change password clicked');
    // Navigate to change password flow
  }

  changePhoto(): void {
    console.log('Change photo clicked');
    // Trigger file upload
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
