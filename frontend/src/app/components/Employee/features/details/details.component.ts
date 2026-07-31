import { Component, OnInit } from '@angular/core';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsFComponent implements OnInit {
  feature: RoomFeatures | null = null; // Objeto para armazenar o perfil do usuário
  isAdmin: boolean = false; // Variável para verificar se o usuário é admin
  userId: string | null = null; // Variável para armazenar o ID do usuário
  updatedFeature: RoomFeatures = {} as RoomFeatures; // Inicializa o objeto para armazenar as atualizações do perfil

  constructor(
    private profileService: RestAPIService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Obtém o ID do usuário a partir dos parâmetros da rota
    this.route.params.subscribe(params => {
      this.userId = params['id'];

      if (this.userId) {
        // Carrega o perfil do usuário com base no ID fornecido
        this.profileService.getFeature(this.userId).subscribe(
          (data: RoomFeatures) => {
            this.feature = data;
            // Inicializa o updatedProfile com os dados atuais do perfil
            this.updatedFeature = { ...data };
          },
          (error: any) => {
            console.log('Erro ao carregar extra:', error);
          }
        );
      } else {
        console.log('ID do extra não encontrado nos parâmetros da rota');
      }
    });
  }

  // Método para atualizar o perfil do usuário
  updateFeature() {
    if (!this.userId) {
      console.log('ID do extra não encontrado');
      return; // Retorna se o ID do usuário não estiver presente
    }

    this.profileService.updateFeature(this.userId, this.updatedFeature).subscribe(
      (data: RoomFeatures) => {
        console.log('Perfil atualizado com sucesso:', data);
        this.router.navigate(['/home']);
      },
      (error: any) => {
        console.log('Erro ao atualizar perfil:', error);
      }
    );
  }
}
