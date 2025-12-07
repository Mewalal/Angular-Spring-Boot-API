import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  loginData = { email: '', password: '' };
  message = '';

  constructor(private authService: AuthService) {}

  login() {
    this.authService.login(this.loginData).subscribe({
      next: (res) => {
        this.message = res;
        console.log('Login response:', res);
      },
      error: (err) => {
        this.message = 'Login failed!';
        console.error('Error:', err);
      }
    });
  }
}
