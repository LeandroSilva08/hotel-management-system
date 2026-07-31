import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DashboardService } from '../../../services/dashboard/dashboard.service';
import { Chart } from 'chart.js/auto';
import 'chartjs-adapter-date-fns';
import { Reservation } from '../../../models/Reservation';
import { Bedroom } from '../../../models/Bedroom';
import { Package } from '../../../models/Package';
import { Client } from '../../../models/Client';
import { Employee } from '../../../models/Employee';

@Component({
  selector: 'app-employee-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeEmployeeComponent implements OnInit {
  reservations: Reservation[] = [];
  bedrooms: Bedroom[] = [];
  packages: Package[] = [];
  clients: Client[] = [];
  employees: Employee[] = [];
  reservationsCountByDay: Map<string, number> = new Map();
  salesData: any[] = [];
  maxRentalBedroom: Bedroom | null = null;
  maxRentalPackage: Package | null = null;
  recentClients: Client[] = [];
  recentEmployees: Employee[] = [];
  clientsLast7Days: number = 0;
  employeesLast7Days: number = 0;

  constructor(private router: Router, private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData(): void {
    this.dashboardService.show().subscribe(
      (res) => {
        this.reservations = res.reservations;
        this.bedrooms = res.bedrooms;
        this.packages = res.packages;

        this.processReservations();
        this.findMaxRentalBedroom();
        this.findMaxRentalPackage();

        this.salesData = this.generateChartData();
        this.createChart();
      },
      (error) => {
        console.error(error);
        // Implementar lógica de tratamento de erro, se necessário
      }
    );
  }

  processReservations(): void {
    const today = new Date();
    const last7Days = new Date(today);
    last7Days.setDate(today.getDate() - 7);

    this.reservationsCountByDay.clear();

    this.reservations.forEach(reservation => {
      const createDate = new Date(reservation.createdAt);
      if (createDate >= last7Days && createDate <= today) {
        const dateKey = this.getDateKey(createDate);
        if (this.reservationsCountByDay.has(dateKey)) {
          this.reservationsCountByDay.set(dateKey, this.reservationsCountByDay.get(dateKey)! + 1);
        } else {
          this.reservationsCountByDay.set(dateKey, 1);
        }
      }
    });
  }

  getDateKey(date: Date): string {
    return `${date.getFullYear()}-${('0' + (date.getMonth() + 1)).slice(-2)}-${('0' + date.getDate()).slice(-2)}`;
  }

  generateChartData(): any[] {
    return Array.from(this.reservationsCountByDay).map(([dateKey, count]) => ({
      time: new Date(dateKey),
      amount: count
    }));
  }

  createChart(): void {
    const ctx = document.getElementById('reservationsChart') as HTMLCanvasElement;
    const today = new Date();
    const last7Days = new Date(today);
    last7Days.setDate(today.getDate() - 7);

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.salesData.map(data => data.time),
        datasets: [{
          label: 'Reservations',
          data: this.salesData.map(data => data.amount),
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1,
          fill: false
        }]
      },
      options: {
        scales: {
          x: {
            type: 'time',
            time: {
              unit: 'day',
              tooltipFormat: 'dd MMM',
              displayFormats: {
                day: 'dd MMM'
              }
            },
            min: last7Days.getTime(),
            max: today.getTime(),
            title: {
              display: true,
              text: 'Date'
            }
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Number of Reservations'
            },
            ticks: {
              stepSize: 1,
              callback: (value) => Number.isInteger(value) ? value : null
            }
          }
        }
      }
    });
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  findMaxRentalBedroom(): void {
    let maxRentalCount = -1;
  
    this.bedrooms.forEach(bedroom => {
      if (bedroom.rentalCount > maxRentalCount) {
        maxRentalCount = bedroom.rentalCount;
        this.maxRentalBedroom = bedroom; // Corrigido para this.maxRentalBedroom
      }
    });
  
    console.log('Quarto com maior rentalCount:', this.maxRentalBedroom);
  }
  
  findMaxRentalPackage(): void {
    let maxRentalCount = -1;
  
    this.packages.forEach(pkg => {
      if (pkg.rentalCount > maxRentalCount) {
        maxRentalCount = pkg.rentalCount;
        this.maxRentalPackage = pkg; // Corrigido para this.maxRentalPackage
      }
    });
  
    console.log('Pacote com maior rentalCount:', this.maxRentalPackage);
  }

  countRecentEntities() {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - (7 * 24 * 60 * 60 * 1000));

    this.recentClients = this.clients.filter(client => new Date(client.createdAt) >= sevenDaysAgo);
    this.recentEmployees = this.employees.filter(employee => new Date(employee.createdAt) >= sevenDaysAgo);

    this.clientsLast7Days = this.recentClients.length;
    this.employeesLast7Days = this.recentEmployees.length;
  }
}
