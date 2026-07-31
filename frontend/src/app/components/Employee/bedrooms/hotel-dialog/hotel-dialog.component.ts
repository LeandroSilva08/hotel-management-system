import { Component, Inject, ViewChild, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Hotel } from '../../../../models/Hotel';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hotel-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    RouterLink,
    MatDialogModule,
    MatCheckboxModule,
    FormsModule,
  ],
  templateUrl: './hotel-dialog.component.html',
  styleUrls: ['./hotel-dialog.component.css'] // Note that styleUrls should be in plural
})
export class HotelDialogComponent implements OnInit {
  hotels: Hotel[] = [];
  displayedColumns: string[] = ['name', 'Address', 'Action'];
  dataSource: MatTableDataSource<Hotel> = new MatTableDataSource();
  selectedHotelId: string | null = null;
  AllHotels: { [key: string]: boolean } = {};

  constructor(
    private rest: RestAPIService,
    private dialogRef: MatDialogRef<HotelDialogComponent>
  ){}

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.loadHotels();
    this.dataSource.paginator = this.paginator;
  }

  getIdAddExtra(extraId: string): string {
    return extraId;
  }

  getIdRemExtra(extraId: string): string {
    return extraId;
  }

  loadHotels(): void {
    this.rest.getHotels().subscribe(
      (hotels: Hotel[]) => {
        this.hotels = hotels;
        this.dataSource.data = this.hotels; // Atualiza os dados do dataSource
        this.initializeSelection(); // Inicializa a seleção após carregar os dados
      },
      (error) => {
        console.error('Error loading hotels', error);
      }
    );
  }

  initializeSelection(): void {
    this.hotels.forEach(hotel => {
      this.AllHotels[hotel._id] = false;
    });
  }

  onCheckboxChange(hotelId: string, event: any): void {
    // Desmarcar todas as checkboxes
    Object.keys(this.AllHotels).forEach(key => {
      this.AllHotels[key] = false;
    });
    // Marcar a checkbox clicada
    this.AllHotels[hotelId] = event.checked;

     // Atualizar o ID do hotel selecionado
     this.selectedHotelId = event.checked ? hotelId : null;
  }

  closeDialog(): void {
    // Filtrar IDs das features selecionadas (true em SelectedFeatures)
    console.log('ID do hotel selecionado antes de fechar o diálogo:', this.selectedHotelId);
    this.dialogRef.close(this.selectedHotelId);
  }
}
