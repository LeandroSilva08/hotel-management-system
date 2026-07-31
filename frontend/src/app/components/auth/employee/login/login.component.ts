import { Component } from '@angular/core';
import { AuthService } from '../../../../services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(    private router: Router,
  private authService: AuthService) { }

  login(): void {
    console.log('Trying to login with:', this.email, this.password); // Verifica se o método é chamado corretamente

    this.authService.loginEmployee(this.email, this.password).subscribe(
      (res) => {
        console.log('Login successful:', res);  // Handle successful login response
        this.router.navigate(['/']);
      },
      (error) => {
        console.error('Login error:', error);  // Handle error response
        // Show error message
      }
    );
  }
}
