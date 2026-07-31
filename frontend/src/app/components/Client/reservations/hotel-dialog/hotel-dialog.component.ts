// hotel-dialog.component.ts
import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { Hotel } from '../../../../models/Hotel';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-client-hotel-dialog',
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
  styleUrls: ['./hotel-dialog.component.css']
})
export class HotelDialogComponent implements OnInit {
  displayedColumns: string[] = ['name', 'address'];
  dataSource: MatTableDataSource<Hotel>;
  hotels: Hotel[] = [];
  selectedHotelId: string | null = null;
  Hotels: { [key: string]: boolean } = {};
  AllHotels: { [key: string]: boolean } = {};
  SelectedHotels: { [key: string]: boolean } = {};

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { hotel: Hotel, mode: 'list' | 'create' | 'detail' },
    private rest: RestAPIService,
    private dialogRef: MatDialogRef<HotelDialogComponent>
  ) {
    this.dataSource = new MatTableDataSource<Hotel>([data.hotel]);
    if(this.isModeDetail() || this.isModeCreate()){
      this.displayedColumns.push('Action');
    }
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.loadClients();
  }

  loadClients(): void {
    this.rest.getHotels().subscribe(
      (hotels: Hotel[]) => {
        this.hotels = hotels;
        if (this.data.mode === 'create' || this.data.mode === 'detail') {
          this.dataSource.data = this.hotels;
          this.initializeSelection();
        }
      },
      (error) => {
        console.error('Error loading clients', error);
      }
    );
  }


  initializeSelection(): void {
    console.log('Inicializando seleção...');
    this.hotels.forEach(hotel => {
      this.AllHotels[hotel._id] = false;
    });
  
    // Inicializar a seleção com base no ID do hotel fornecido em this.data.hotel
    const selectedHotelId = this.data.hotel?._id;
    if (selectedHotelId) {
      this.hotels.forEach(hotel => {
        this.Hotels[hotel._id] = hotel._id === selectedHotelId;
      });
  
      // Define o estado dos checkboxes e o selectedHotelId
      Object.keys(this.AllHotels).forEach(id => {
        this.SelectedHotels[id] = this.AllHotels[id] !== this.Hotels[id];
        if (this.Hotels[id]) {
          this.selectedHotelId = id; // Define o selectedHotelId
        }
      });
  
      console.log('AllHotels:', this.AllHotels);
      console.log('Hotels:', this.Hotels);
      console.log('SelectedHotels:', this.SelectedHotels);
      console.log('selectedHotelId:', this.selectedHotelId);
    }
  }  

  isModeDetail(): boolean {
    return this.data.mode === 'detail';
  }

  isModeList(): boolean {
    return this.data.mode === 'list';
  }

  isModeCreate(): boolean {
    return this.data.mode === 'create';
  }

  onCheckboxChange(hotelId: string, event: any): void {
    Object.keys(this.AllHotels).forEach(key => {
      this.AllHotels[key] = false;
      this.SelectedHotels[key] = false;
    });
    this.AllHotels[hotelId] = event.checked;
    this.SelectedHotels[hotelId] = event.checked;
    this.selectedHotelId = event.checked ? hotelId : null;
  }

  closeDialog(): void {
    console.log(this.selectedHotelId);
    const selectedHotel: Hotel | undefined = this.hotels.find(hotel => hotel._id === this.selectedHotelId);
    this.dialogRef.close(selectedHotel);
  }
    
}
