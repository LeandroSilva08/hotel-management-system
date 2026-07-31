import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { RouterLink, Router } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Extra } from '../../../../models/Extra';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateEComponent {
  extraForm: FormGroup;

  constructor(private restAPI: RestAPIService, private formBuilder: FormBuilder, private router: Router) {
    this.extraForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
      price: ['', [Validators.required]],
    });
  }

  save() {
    if (this.extraForm.invalid) {
      return;
    }

    const { name, description, price } = this.extraForm.value;
    const newExtra = new Extra(name, description, price);

    this.restAPI.createExtra(newExtra).subscribe(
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
