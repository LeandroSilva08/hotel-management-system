import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Employee } from '../../../../models/Employee';
import { Hotel } from '../../../../models/Hotel';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Bedroom } from '../../../../models/Bedroom';
import { Extra } from '../../../../models/Extra';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { BedroomDialogComponent } from '../bedroom-dialog/bedroom-dialog.component';
import { ExtraDialogComponent } from '../extra-dialog/extra-dialog.component';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [MatTableModule,
            MatPaginatorModule, 
            MatButtonModule, 
            MatIconModule,
            RouterLink, 
            MatDialogModule,
            MatSortModule, 
            CommonModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListHComponent implements OnInit {
  hotels: Hotel[] = [];
  isAdmin: boolean=false;
  displayedColumns: string[] = ['name', 'Address', 'bedrooms', 'extras', 'Action'];
  dataSource: MatTableDataSource<Hotel>;
  hotel: Hotel | null = null; // Objeto para armazenar o perfil do usuário
  userId: string | null = null; // Variável para armazenar o ID do usuário
  updatedHotel: Hotel = {} as Hotel;

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;
  
  @ViewChild(MatSort, { static: true })
  sort!: MatSort;

  constructor(private apiService: RestAPIService, private router: Router, private dialog: MatDialog) {
    this.dataSource = new MatTableDataSource<Hotel>(this.hotels);
  }

  ngOnInit(): void {
    this.loadHotels();
    this.checkAdminPermission();
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadHotels(): void {
    this.apiService.getHotels().subscribe(
      (hotels: Hotel[]) => {
        this.hotels = hotels;
        this.dataSource.data = this.hotels; // Atualiza os dados do dataSource
      },
      (error) => {
        console.error('Error loading hotels', error);
      }
    );
  }

  viewDetails(hotel: Hotel): void {
    console.log(hotel._id);
    this.router.navigate(['/hotel/details', hotel._id]);
  }

  openBedroomDialog(bedrooms: Bedroom[]): void {
    this.dialog.open(BedroomDialogComponent, {
      width: '1000px',
      data: bedrooms
    });
  }

  openExtraDialog(extras: Extra[], mode: 'list', hotelId: string): void {
    const dialogRef = this.dialog.open(ExtraDialogComponent, {
      width: '1000px',
      data: { extras: extras, mode: mode, hotelId: hotelId }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('O modal foi fechado');
      // Aqui você pode realizar ações após o fechamento do modal, se necessário
      if (result === 'updated') {
        // Se o modal retornar 'updated', atualiza os extras do hotel
        this.loadHotels();
      }
    });
  }

  private checkAdminPermission(): void {
    const id = localStorage.getItem('userId');
    if (id) {
      this.apiService.getProfile(id).subscribe(
        (data: Employee) => {
          this.isAdmin = data.admin;
          if (!this.isAdmin) {
            this.displayedColumns = this.displayedColumns.filter(col => col !== 'Action');
          }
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
