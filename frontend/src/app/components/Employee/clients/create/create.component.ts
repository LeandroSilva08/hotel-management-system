import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../services/auth/auth.service';
import { Client } from '../../../../models/Client';
import { Address } from '../../../../models/Address';  // Certifique-se de que o caminho do Address está correto
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']  // Corrigido para styleUrls com 's'
})
export class CreateCComponent {
  clientForm: FormGroup;

  constructor(private authService: AuthService, private formBuilder: FormBuilder, private router:Router) {
    this.clientForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      country: ['', [Validators.required]],
      city: ['', [Validators.required]],
      street: ['', [Validators.required]],
      'postal-code': ['', [Validators.required]]
    });
  }

  save() {
    if (this.clientForm.invalid) {
      return;
    }

    const { name, email, password, phone, country, city, street, 'postal-code': postalCode } = this.clientForm.value;
    const address = new Address(country, city, street, postalCode);
    const newClient = new Client(name, email, password, phone, address);

    this.authService.registerClientStaff(newClient).subscribe(
      (res) => {
        console.log(res);  // Trate a resposta de registro bem-sucedido
        this.router.navigate(['/home']);
      },
      (error) => {
        console.error(error);  // Trate a resposta de erro
        // Mostre uma mensagem de erro
      }
    );
  }
}
