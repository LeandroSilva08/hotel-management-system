import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Package } from '../../../../models/Package';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule, RouterLink, MatOptionModule, MatSelectModule],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreatePComponent {
  packageForm: FormGroup;

  constructor(private restAPI: RestAPIService, private formBuilder: FormBuilder, private router: Router) {
    this.packageForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
      price: ['', [Validators.required]],
      type:['', [Validators.required]],
    });
  }

  save() {
    if (this.packageForm.invalid) {
      return;
    }

    const { name, description, price, type } = this.packageForm.value;
    const newPackage = new Package(name, description, price , type);

    this.restAPI.createPackage(newPackage).subscribe(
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