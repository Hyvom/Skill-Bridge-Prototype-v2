
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;
  showPassword = false;

  onSubmit() {
    if (!this.email || !this.password) {
      return;
    }

    console.log('Login submitted:', this.email);

    // Backend authentication will be connected here.
  }
}
