import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Bedroom } from '../../../../models/Bedroom';
import { MatDialog } from '@angular/material/dialog';
import { Package } from '../../../../models/Package';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { FeaturesDialogComponent } from '../../hotels/features-dialog/features-dialog.component';
import { PackageDialogComponent } from '../../hotels/package-dialog/package-dialog.component';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { HotelDialogComponent } from '../hotel-dialog/hotel-dialog.component';
import { MatOption } from '@angular/material/core';
import { MatSelect } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule, RouterLink, MatOption,MatSelect,MatIconModule],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateBComponent {
  bedroomForm: FormGroup;
  packages: Package[] = [];
  features!: RoomFeatures; // features como string

  hotelId: string | null = null; // Inicializado como null

  constructor(
    private restService: RestAPIService,
    private formBuilder: FormBuilder,
    private router: Router,
    private dialog: MatDialog
  ) {
    this.bedroomForm = this.formBuilder.group({
      type: ['', [Validators.required]],
      size: ['', [Validators.required]],
      pricePerNight: ['', [Validators.required]]
    });
  }

  save() {
    if (!this.hotelId) {
      console.error('Hotel ID não está definido.');
      // Tornar o formulário inválido
      this.bedroomForm.markAllAsTouched(); // Marca todos os campos como tocados para exibir mensagens de erro
      return;
    }
  
    if (this.bedroomForm.invalid) {
      console.error('Formulário inválido.');
      return;
    }
  
    const { type, size, pricePerNight } = this.bedroomForm.value;
    const newBedroom = new Bedroom(type, size, pricePerNight, this.packages, this.features); // Passa features como string
  
    this.restService.createBedroom(this.hotelId, newBedroom).subscribe(
      (res) => {
        console.log('Quarto criado com sucesso:', res);
        this.router.navigate(['/home']);
      },
      (error) => {
        console.error('Erro ao criar quarto:', error);
        // Tratar a resposta de erro e mostrar mensagem adequada ao usuário
      }
    );
  }
  
  openPackageDialog(packages: Package[], mode: 'create', bedroomId: string): void {
    const dialogRef = this.dialog.open(PackageDialogComponent, {
      data: { packages: packages, mode: mode, bedroomId: bedroomId }
    });
  
    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      if (item === undefined) {
        this.openPackageDialog(packages, mode, bedroomId); // Reabre o modal
      } else {
        this.packages = item;
      }
    });
  }
  
  openFeatureDialog( mode: 'create', bedroomId: string): void {
    const dialogRef = this.dialog.open(FeaturesDialogComponent, {
      data: { features: null,mode: mode, bedroomId: bedroomId }
    });
  
    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      if (item === undefined) {
        this.openFeatureDialog( mode, bedroomId); // Reabre o modal
      } else {
        this.features = item;
      }
    });
  }
  
  openHotelDialog(): void {
    const dialogRef = this.dialog.open(HotelDialogComponent);
  
    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      if (item === undefined || item === null) {
        this.openHotelDialog(); // Reabre o modal
      } else {
        this.hotelId = item; // Atualiza o hotelId
      }
    });
  }
}
