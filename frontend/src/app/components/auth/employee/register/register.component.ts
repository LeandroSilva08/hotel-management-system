import { Component } from '@angular/core';
import { AuthService } from '../../../../services/auth/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerData = {
    username: '',
    email: '',
    password: ''
  };

  constructor(private authService: AuthService) { }

  register(): void {
    this.authService.registerEmployee(this.registerData).subscribe(
      (res) => {
        console.log(res);  // Handle successful registration response
        // Redirect or show success message
      },
      (error) => {
        console.error(error);  // Handle error response
        // Show error message
      }
    );
  }
}
