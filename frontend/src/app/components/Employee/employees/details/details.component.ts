import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Employee } from '../../../../models/Employee';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-details',
  standalone:true,
  imports:[RouterLink,CommonModule,FormsModule],
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {
  profile: Employee | null = null; // Objeto para armazenar o perfil do usuário
  isAdmin: boolean = false; // Variável para verificar se o usuário é admin
  userId: string | null = null; // Variável para armazenar o ID do usuário
  updatedProfile: Employee = {} as Employee; // Inicializa o objeto para armazenar as atualizações do perfil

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
        this.profileService.getProfile(this.userId).subscribe(
          (data: Employee) => {
            this.profile = data;
            this.isAdmin = data.admin; // Define se o usuário é admin
            // Inicializa o updatedProfile com os dados atuais do perfil
            this.updatedProfile = { ...data };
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
  updateProfile() {
    if (!this.userId) {
      console.log('ID do usuário não encontrado');
      return; // Retorna se o ID do usuário não estiver presente
    }

    this.profileService.updateProfile(this.userId, this.updatedProfile).subscribe(
      (data: Employee) => {
        console.log('Perfil atualizado com sucesso:', data);
        this.router.navigate(['/home']);
      },
      (error: any) => {
        console.log('Erro ao atualizar perfil:', error);
      }
    );
  }
}
