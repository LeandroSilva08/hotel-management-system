import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Employee } from '../../../../models/Employee';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Extra } from '../../../../models/Extra';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink,CommonModule,FormsModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsEComponent implements OnInit {
  extra: Extra | null = null; // Objeto para armazenar o perfil do usuário
  isAdmin: boolean = false; // Variável para verificar se o usuário é admin
  userId: string | null = null; // Variável para armazenar o ID do usuário
  updatedExtra: Extra = {} as Extra; // Inicializa o objeto para armazenar as atualizações do perfil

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
        this.profileService.getExtraById(this.userId).subscribe(
          (data: Extra) => {
            this.extra = data;
            // Inicializa o updatedProfile com os dados atuais do perfil
            this.updatedExtra = { ...data };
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
  updateExtra() {
    if (!this.userId) {
      console.log('ID do extra não encontrado');
      return; // Retorna se o ID do usuário não estiver presente
    }

    this.profileService.updateExtra(this.userId, this.updatedExtra).subscribe(
      (data: Extra) => {
        console.log('Perfil atualizado com sucesso:', data);
        this.router.navigate(['/home']);
      },
      (error: any) => {
        console.log('Erro ao atualizar perfil:', error);
      }
    );
  }
}
