import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule, MatLabel } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule, RouterLink, MatFormFieldModule, MatLabel,CommonModule, MatSelectModule],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateFComponent { // Corrigido o nome do componente
  featureForm: FormGroup;

  constructor(private restAPI: RestAPIService, private formBuilder: FormBuilder, private router: Router) {
    this.featureForm = this.formBuilder.group({
      hasHeating: [null, [Validators.required]], // Corrigido o valor inicial para null
      features: ['', [Validators.required]],
    });
  }

  save() {
    if (this.featureForm.invalid) {
      return;
    }

    const { hasHeating, features } = this.featureForm.value;
    const newFeature = new RoomFeatures(hasHeating, features);

    this.restAPI.createFeature(newFeature).subscribe(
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
