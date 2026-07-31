import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Bedroom } from '../../../../models/Bedroom';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Hotel } from '../../../../models/Hotel';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule, MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { RouterLink } from '@angular/router';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { FeaturesDialogComponent } from '../features-dialog/features-dialog.component';

@Component({
  selector: 'app-client-bedroom-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatPaginatorModule,
    MatButtonModule,
    RouterLink,
    MatDialogModule,
    MatCheckboxModule,
    FormsModule,
    MatRadioModule,
    MatRadioButton,
    MatRadioGroup,
  ],
  templateUrl: './bedroom-dialog.component.html',
  styleUrls: ['./bedroom-dialog.component.css']
})
export class BedroomDialogComponent implements OnInit {
  displayedColumns: string[] = ['number', 'type', 'size', 'pricePerNight'];
  dataSource: MatTableDataSource<Bedroom> = new MatTableDataSource<Bedroom>([]);
  bedrooms: Bedroom[] = [];
  selectedBedroomId: string | null = null;
  hotelBedrooms: { [key: string]: boolean } = {};
  AllBedrooms: { [key: string]: boolean } = {};
  SelectedBedrooms: { [key: string]: boolean } = {};
  startDate!: Date;
  endDate!: Date;

  constructor(@Inject(MAT_DIALOG_DATA) public data: { bedroom: Bedroom, mode: 'list' | 'create' | 'detail', hotelId: string, reservationId:string, startDate: string, endDate: string },
    private rest: RestAPIService,
    private dialog: MatDialog,
    private dialogRef: MatDialogRef<BedroomDialogComponent>
  ) {
    if(this.isModeList()){
    this.dataSource = new MatTableDataSource<Bedroom>([data.bedroom]);
    this.bedrooms[0] = data.bedroom;
    }
    if (this.isModeDetail() || this.isModeCreate()) {
      this.displayedColumns.push('features');
      this.displayedColumns.push('Action');
      // Inicializando startDate e endDate como objetos Date
    this.startDate = new Date(this.data.startDate);
    this.endDate = new Date(this.data.endDate);
    console.log(this.startDate)
    console.log(this.endDate)
    }
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;

    if (!this.isModeList()) {
      // Carregar os quartos apenas se não estiver no modo "list"
      this.loadBedrooms();
    }
  }
  loadBedrooms(): void {
    if (this.isModeDetail()) {
      this.rest.checkAvailableBedroomsExcludingReservation(this.data.hotelId, this.data.reservationId, this.startDate, this.endDate).subscribe(
        (bedrooms: Bedroom[]) => {
          this.bedrooms = bedrooms; // Certifique-se de que a resposta contém os dados de quartos e os atribua a `this.bedrooms`
          if (this.data.mode === 'detail') {
            this.dataSource.data = this.bedrooms;
            this.initializeSelection();
          }
        },
        (error) => {
          console.error('Error loading bedrooms', error); // Mensagem de erro corrigida para "bedrooms"
        }
      );
    } else {
      this.rest.checkAvailableBedrooms(this.data.hotelId, this.startDate, this.endDate).subscribe(
        (bedrooms: Bedroom[]) => {
          this.bedrooms = bedrooms; // Certifique-se de que a resposta contém os dados de quartos e os atribua a `this.bedrooms`
          if (this.data.mode === 'create') {
            this.dataSource.data = this.bedrooms;
            this.initializeSelection();
          }
        },
        (error) => {
          console.error('Error loading bedrooms', error); // Mensagem de erro corrigida para "bedrooms"
        }
      );
    }
  }
  
  initializeSelection(): void {
    console.log('Inicializando seleção...');
    this.bedrooms.forEach(bedroom => {
      this.AllBedrooms[bedroom._id] = false;
    });
  
    // Inicializar a seleção com base no ID do hotel fornecido em this.data.hotel
    const selectedBedroomId = this.data.bedroom?._id;
    if (selectedBedroomId) {
      this.bedrooms.forEach(hotel => {
        this.hotelBedrooms[hotel._id] = hotel._id === selectedBedroomId;
      });
  
      // Define o estado dos checkboxes e o selectedHotelId
      Object.keys(this.AllBedrooms).forEach(id => {
        this.SelectedBedrooms[id] = this.AllBedrooms[id] !== this.hotelBedrooms[id];
        if (this.hotelBedrooms[id]) {
          this.selectedBedroomId = id; // Define o selectedHotelId
        }
      });
  
      console.log('AllHotels:', this.AllBedrooms);
      console.log('Hotels:', this.hotelBedrooms);
      console.log('SelectedHotels:', this.SelectedBedrooms);
      console.log('selectedHotelId:', this.selectedBedroomId);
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

  onCheckboxChange(bedroomId: string, event: any): void {
    // Desmarcar todas as checkboxes
    Object.keys(this.AllBedrooms).forEach(key => {
      this.AllBedrooms[key] = false;
      this.SelectedBedrooms[key] = false;
    });
    // Marcar a checkbox clicada
    this.AllBedrooms[bedroomId] = event.checked;
    this.SelectedBedrooms[bedroomId] = event.checked;

    // Atualizar o ID do cliente selecionado
    this.selectedBedroomId = event.checked ? bedroomId : null;
  }

  closeDialog(): void {
    // Encontrar o quarto selecionado com base no ID selecionado
    const selectedBedroom: Bedroom | undefined = this.bedrooms.find(bedroom => bedroom._id === this.selectedBedroomId);

    // Fechar o diálogo e retornar o quarto selecionado
    this.dialogRef.close(selectedBedroom);
  }



  openFeatureDialog(bedroomId: string): void {
    const dialogRef = this.dialog.open(FeaturesDialogComponent, {
      data: { bedroomId: bedroomId }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('O modal foi fechado');
      // Aqui você pode realizar ações após o fechamento do modal, se necessário
      if (result === 'updated') {
        // Se o modal retornar 'updated', atualiza os extras do hotel
      }
    });
  }
}