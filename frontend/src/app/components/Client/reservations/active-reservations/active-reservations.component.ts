import { Component, ViewChild } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Router, RouterLink } from '@angular/router';
import { Bedroom } from '../../../../models/Bedroom';
import { Extra } from '../../../../models/Extra';
import { Package } from '../../../../models/Package';
import { Reservation } from '../../../../models/Reservation';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { BedroomDialogComponent } from '../bedroom-dialog/bedroom-dialog.component';
import { ExtraDialogComponent } from '../extra-dialog/extra-dialog.component';
import { PackageDialogComponent } from '../package-dialog/package-dialog.component';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-active-reservations',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    RouterLink,
    MatDialogModule,
    CommonModule,
    MatSortModule,
    MatIconModule,
  ],
  templateUrl: './active-reservations.component.html',
  styleUrl: './active-reservations.component.css'
})
export class ActiveReservationsComponent {
  reservations: Reservation[] = [];
  isAdmin: boolean = false;
  displayedColumns: string[] = ['Address', 'bedroom', 'startDate', 'endDate', 'petPhoto', 'totalPrice', 'status', 'extras', 'packages', 'discounts', 'Action'];
  dataSource: MatTableDataSource<Reservation>;
  reservation: Reservation | null = null;
  userId: string | null = null;
  updatedReservation: Reservation = {} as Reservation;
  clientId!: string | null;

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  @ViewChild(MatSort, { static: true })
  sort!: MatSort;

  constructor(private apiService: RestAPIService, private router: Router, private dialog: MatDialog) {
    this.dataSource = new MatTableDataSource<Reservation>(this.reservations);
  }

  ngOnInit(): void {
    this.loadReservations();
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadReservations(): void {
    const clientId = localStorage.getItem('userId');
    if (!clientId) {
      console.error('Client ID not found in localStorage');
      return;
    }
  
    this.apiService.getReservationsPerClient(clientId).subscribe(
      (reservations: Reservation[]) => {
        const currentDate = new Date();
        this.reservations = reservations
          .filter(reservation => new Date(reservation.endDate) > currentDate);
        this.dataSource.data = this.reservations;
      },
      (error) => {
        console.error('Error loading reservations', error);
      }
    );
  }  
  
  viewDetails(reservation: Reservation): void {
    if (reservation.status === 'Pending') { // Verifica se o estado da reserva é 'Pending'
      console.log(reservation._id);
      this.router.navigate(['/client/reservation/details', reservation._id]);
    } else {
      // Aqui você pode adicionar uma lógica para lidar com o caso em que o estado não é 'Pending'
      console.log('A reserva não está pendente e não pode ser visualizada.');
      // Por exemplo, exibir uma mensagem para o usuário informando que a reserva não pode ser visualizada
    }
  }

  view(reservation: Reservation): void {
      this.router.navigate(['/client/reservation/view', reservation._id]);
  }

  openBedroomDialog(bedroom: Bedroom, mode: 'list'): void {
    this.dialog.open(BedroomDialogComponent, {
      data: {bedroom: bedroom, mode : mode}
    });
  }

  openExtraDialog(extras: Extra[], mode: 'list'): void {
    this.dialog.open(ExtraDialogComponent, {
      data: {extras: extras, mode: mode}
    });
  }

  openSelectedPackagesDialog(packages: Package[], mode: 'list'): void {
    this.dialog.open(PackageDialogComponent, {
      data: {packages: packages, mode: mode}
    });
  }

  showImage(imagePath: string): void {
    const imageUrl = `http://localhost:3000/public/images/${imagePath}`;
    window.open(imageUrl, '_blank');
  }
  
  markAsConfirmed(reservationId: string): void {
    this.apiService.markAsConfirmed(reservationId).subscribe(
      (response) => {
        console.log('Reservation confirmed successfully', response);
        // Atualizar a lista de reservas após a confirmação
        this.loadReservations();
      },
      (error) => {
        console.error('Error confirming reservation', error);
      }
    );
  }

  markAsPaid(reservationId: string): void {
    this.apiService.markAsPaid(reservationId).subscribe(
      (response) => {
        console.log('Reservation marked as paid successfully', response);
        // Atualizar a lista de reservas após marcar como pago
        this.loadReservations();
      },
      (error) => {
        console.error('Error marking reservation as paid', error);
      }
    );
  }

  markAsCanceled(reservationId: string): void {
    this.apiService.markAsCanceled(reservationId).subscribe(
      (response) => {
        console.log('Reservation canceled successfully', response);
        // Atualizar a lista de reservas após o cancelamento
        this.loadReservations();
      },
      (error) => {
        console.error('Error canceling reservation', error);
      }
    );
  }
}