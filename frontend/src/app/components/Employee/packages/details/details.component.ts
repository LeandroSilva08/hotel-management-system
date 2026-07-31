import { Component, OnInit } from '@angular/core';
import { Package } from '../../../../models/Package';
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
export class DetailsPComponent implements OnInit {
  package: Package | null = null; // Objeto para armazenar o perfil do usuário
  isAdmin: boolean = false; // Variável para verificar se o usuário é admin
  userId: string | null = null; // Variável para armazenar o ID do usuário
  updatedPackage: Package = {} as Package; // Inicializa o objeto para armazenar as atualizações do perfil

  constructor(
    private packageService: RestAPIService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Obtém o ID do usuário a partir dos parâmetros da rota
    this.route.params.subscribe(params => {
      this.userId = params['id'];

      if (this.userId) {
        // Carrega o perfil do usuário com base no ID fornecido
        this.packageService.getPackage(this.userId).subscribe(
          (data: Package) => {
            this.package = data;
            // Inicializa o updatedProfile com os dados atuais do perfil
            this.updatedPackage = { ...data };
          },
          (error: any) => {
            console.log('Erro ao carregar package:', error);
          }
        );
      } else {
        console.log('ID do package não encontrado nos parâmetros da rota');
      }
    });
  }

  // Método para atualizar o perfil do usuário
  updatePackage() {
    if (!this.userId) {
      console.log('ID do package não encontrado');
      return; // Retorna se o ID do usuário não estiver presente
    }

    this.packageService.updatePackage(this.userId, this.updatedPackage).subscribe(
      (data: Package) => {
        console.log('Perfil atualizado com sucesso:', data);
        this.router.navigate(['/home']);
      },
      (error: any) => {
        console.log('Erro ao atualizar perfil:', error);
      }
    );
  }
}
