import { Component, OnInit } from '@angular/core';
import { Client } from '../../../models/Client';
import { RestAPIService } from '../../../services/rest/rest-api.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-client-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeCComponent implements OnInit {
  client: Client | null = null;
  totalReservations: number = 0;
  totalSpent: number = 0;
  totalSaved: number = 0;

  constructor(private apiService: RestAPIService) { }

  ngOnInit(): void {
    const clientId = localStorage.getItem('userId');
    if (clientId) {
      this.apiService.getClientProfile(clientId).subscribe(
        (client: Client) => {
          this.client = client;
          this.calculateClientStats(clientId);
        },
        (error) => {
          console.error('Erro ao obter cliente', error);
        }
      );
    }
  }

  calculateClientStats(clientId: string): void {
    this.apiService.calculateClientStats(clientId).subscribe(
      (stats: any) => {
        this.totalReservations = stats.totalReservations;
        this.totalSpent = stats.totalSpent;
        this.totalSaved = stats.totalSaved;
      },
      (error) => {
        console.error('Erro ao calcular estatísticas do cliente', error);
      }
    );
  }
}
