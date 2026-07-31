import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Address } from '../../../../models/Address';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Hotel } from '../../../../models/Hotel';
import { Extra } from '../../../../models/Extra';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatDialog } from '@angular/material/dialog';
import { ExtraDialogComponent } from '../extra-dialog/extra-dialog.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule, RouterLink, MatOption,MatSelect, MatIconModule],
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateHComponent {
  hotelForm: FormGroup;
  extras: Extra[] = [];

  constructor(private restAPI: RestAPIService,
    private formBuilder: FormBuilder, 
    private router: Router,
    private dialog: MatDialog,
  ) {
    this.hotelForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      country: ['', [Validators.required]],
      city: ['', [Validators.required]],
      street: ['', [Validators.required]],
      postalCode: ['', [Validators.required]]
    });
  }

  save() {

    if (this.hotelForm.invalid) {
      return;
    }

    const { name, country, city, street, postalCode } = this.hotelForm.value;
    const address = new Address(country, city, street, postalCode);
    const newHotel = new Hotel(name, address, this.extras);

    this.restAPI.createHotel(newHotel).subscribe(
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

  openExtraDialog(extras: Extra[], mode: 'create', hotelId: string): void {
    const dialogRef = this.dialog.open(ExtraDialogComponent, {
      data: { extras: extras, mode: mode, hotelId: hotelId }
    });
  
    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      // Aqui você pode realizar ações após o fechamento do modal, se necessário
      this.extras=item;
    });
  }
}
