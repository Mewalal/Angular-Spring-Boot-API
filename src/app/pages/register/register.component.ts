import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  user = {
    fullName: '',
    phone: '',
    address: '',
    email: '',
    password: ''
  };

  message = '';

  constructor(private authService: AuthService) {}

  register() {
    this.authService.register(this.user).subscribe({
      next: (res) => {
        this.message = 'Registered successfully!';
        console.log(res);
      },
      error: (err) => {
        this.message = 'Registration failed!';
        console.error(err);
      }
    });
  }
}
