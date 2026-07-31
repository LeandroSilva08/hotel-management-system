import { Component, OnInit, ViewChild } from '@angular/core';
import { Client } from '../../../../models/Client';
import { Router, RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule,RouterLink],
  styleUrls: ['./list.component.css'],
  templateUrl: './list.component.html'
})
export class ListCComponent implements OnInit {
  clients: Client[] = [];
  displayedColumns: string[] = ['name', 'email', 'phone', 'Address', 'status', 'Action'];
  dataSource: MatTableDataSource<Client>;

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  constructor(private apiService: RestAPIService, private router: Router) {
    this.dataSource = new MatTableDataSource<Client>(this.clients);
  }

  ngOnInit(): void {
    this.loadClients();
    this.checkAdminPermission();
    this.dataSource.paginator = this.paginator;
  }

  loadClients(): void {
    this.apiService.getClients().subscribe(
      (clients: Client[]) => {
        this.clients = clients;
        this.dataSource.data = this.clients; // Atualiza os dados do dataSource
      },
      (error) => {
        console.error('Error loading clients', error);
      }
    );
  }

  viewDetails(client: Client): void {
    this.router.navigate(['/client/details', client._id]);
  }

  toggleClientStatus(client: Client): void {
    let id = localStorage.getItem('userId');
    this.apiService.changeStatusClient(client._id).subscribe(
      () => {
        console.log('Client status updated successfully');
        this.loadClients();

        // Verifica se o usuário logado mudou seu próprio status
        if (id === client._id) {
          console.log("User is not active");
          localStorage.removeItem('currentUser');
          localStorage.removeItem('userType');
          localStorage.removeItem('userId');
          this.router.navigate(['/login/employee']);
        }
      },
      (error) => {
        console.error('Error updating client status', error);
      }
    );
  }

  private checkAdminPermission(): void {
    const id = localStorage.getItem('userId');
    if (id) {
      this.apiService.getClientProfile(id).subscribe(
        (data: Client) => {
          // Aqui você pode implementar lógica adicional conforme necessário
        },
        (error: any) => {
          console.log('Erro ao carregar perfil:', error);
        }
      );
    } else {
      console.log('ID do usuário não encontrado no localStorage');
    }
  }
}

