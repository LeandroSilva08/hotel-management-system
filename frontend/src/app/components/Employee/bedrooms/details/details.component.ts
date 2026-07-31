import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Bedroom } from '../../../../models/Bedroom';
import { Package } from '../../../../models/Package';
import { FeaturesDialogComponent } from '../../hotels/features-dialog/features-dialog.component';
import { PackageDialogComponent } from '../../hotels/package-dialog/package-dialog.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { MatIconModule } from '@angular/material/icon';
import {  MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink,CommonModule,FormsModule, MatIconModule, MatButtonModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsBComponent implements OnInit {
  bedroom: Bedroom | null = null; // Objeto para armazenar o perfil do usuário
  userId: string | null = null; // Variável para armazenar o ID do usuário
  updatedBedroom: Bedroom = {} as Bedroom; // Inicializa o objeto para armazenar as atualizações do perfil

  constructor(
    private profileService: RestAPIService,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    // Obtém o ID do usuário a partir dos parâmetros da rota
    this.route.params.subscribe(params => {
      this.userId = params['id'];

      if (this.userId) {
        // Carrega o perfil do usuário com base no ID fornecido
        this.profileService.getBedroom(this.userId).subscribe(
          (data: Bedroom) => {
            this.bedroom = data;
            // Inicializa o updatedProfile com os dados atuais do perfil
            this.updatedBedroom = { ...data };
          },
          (error: any) => {
            console.log('Erro ao carregar perfil:', error);
          }
        );
      } else {
        console.log('ID do usuário não encontrado nos parâmetros da rota');
      }
    });
  }

  // Método para atualizar o perfil do usuário
  updateBedroom() {
    if (!this.userId) {
      console.log('ID do usuário não encontrado');
      return; // Retorna se o ID do usuário não estiver presente
    }

    this.profileService.updateBedroom(this.userId, this.updatedBedroom).subscribe(
      (data: Bedroom) => {
        console.log('Perfil atualizado com sucesso:', data);
        this.router.navigate(['/home']);
      },
      (error: any) => {
        console.log('Erro ao atualizar perfil:', error);
      }
    );
  }

  openPackageDialog(packages: Package[], mode: 'detail', bedroomId:string): void {
    const dialogRef = this.dialog.open(PackageDialogComponent, {
      data: {packages: packages, mode:mode, bedroomId:bedroomId} 
    });
    dialogRef.afterClosed().subscribe(item=>{
      console.log('O modal foi fechado', item);
      this.updatedBedroom.packages=item;
    });
  }

  openFeatureDialog(features: RoomFeatures, mode: 'detail', bedroomId: string): void {
    console.log(features);
    const dialogRef = this.dialog.open(FeaturesDialogComponent, {
      data: { features: features, mode: mode, bedroomId: bedroomId }
    });
  
    dialogRef.afterClosed().subscribe(item=>{
      console.log('O modal foi fechado', item);
      this.updatedBedroom.features=item;
    });
  } 
}
