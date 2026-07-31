import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Employee } from '../../../../models/Employee';
import { AuthService } from '../../../../services/auth/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateComponent {
  employeeForm: FormGroup;

  constructor(private authService: AuthService, private formBuilder: FormBuilder, private router: Router) {
    this.employeeForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  save() {
    if (this.employeeForm.invalid) {
      return;
    }

    const { username, email, password } = this.employeeForm.value;
    const newEmployee = new Employee(username, email, password);

    this.authService.registerEmployeeLoggedIn(newEmployee).subscribe(
      (res) => {
        console.log(res);  // Handle successful registration response
        this.router.navigate(['/home']);
      },
      (error) => {
        console.error(error);  // Handle error response
        // Show error message
      }
    );

  }
}
