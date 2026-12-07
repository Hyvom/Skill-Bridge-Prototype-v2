import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';
  rememberMe = false;
  showPassword = false;

  onSubmit() {
    if (!this.email || !this.password) {
      alert('Please enter your email and password.');
      return;
    }

    console.log('Login submitted:', this.email);
  }
}