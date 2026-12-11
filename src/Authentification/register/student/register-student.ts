import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register-student',
  imports: [CommonModule, RouterLink],
  templateUrl: './register-student.html',
})
export class RegisterStudent {
  showPassword = signal(false);
  showConfirmPassword = signal(false);

  togglePassword() { this.showPassword.update(v => !v); }
  toggleConfirmPassword() { this.showConfirmPassword.update(v => !v); }
}
