import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Hotel } from '../../../../models/Hotel';
import { Extra } from '../../../../models/Extra';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ExtraDialogComponent } from '../extra-dialog/extra-dialog.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-details',
  standalone:true,
  imports:[RouterLink,CommonModule,FormsModule,MatButtonModule,MatIconModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsHComponent implements OnInit {
  hotel: Hotel | null = null; // Objeto para armazenar o perfil do usuário
  userId: string | null = null; // Variável para armazenar o ID do usuário
  updatedHotel: Hotel = {} as Hotel; // Inicializa o objeto para armazenar as atualizações do perfil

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
        this.profileService.getHotel(this.userId).subscribe(
          (data: Hotel) => {
            this.hotel = data;
            // Inicializa o updatedProfile com os dados atuais do perfil
            this.updatedHotel = { ...data };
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
  updateHotel() {
    if (!this.userId) {
      console.log('ID do usuário não encontrado');
      return; // Retorna se o ID do usuário não estiver presente
    }

    this.profileService.updateHotel(this.userId, this.updatedHotel).subscribe(
      (data: Hotel) => {
        console.log('Perfil atualizado com sucesso:', data);
        this.router.navigate(['/home']);
      },
      (error: any) => {
        console.log('Erro ao atualizar perfil:', error);
      }
    );
  }

  openExtraDialog(extras: Extra[], mode: 'detail', hotelId: string): void {
    const dialogRef = this.dialog.open(ExtraDialogComponent, {
      data: { extras: extras, mode: mode, hotelId: hotelId }
    });
  
    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      // Aqui você pode realizar ações após o fechamento do modal, se necessário
      this.updatedHotel.extras=item;
    });
  }
}  