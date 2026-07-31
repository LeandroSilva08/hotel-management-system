import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Extra } from '../../../../models/Extra';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Hotel } from '../../../../models/Hotel';


@Component({
  selector: 'app-client-extra-dialog',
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
  templateUrl: './extra-dialog.component.html',
  styleUrls: ['./extra-dialog.component.css']
})
export class ExtraDialogComponent implements OnInit {
  displayedColumns: string[] = ['name', 'description', 'price'];
  dataSource: MatTableDataSource<Extra> = new MatTableDataSource<Extra>([]);
  extras: Extra[] = [];
  hotel!: Hotel;
  hotelId!: string;
  hotelExtras: { [key: string]: boolean } = {};
  AllExtras: { [key: string]: boolean } = {};
  SelectedExtras: { [key: string]: boolean } = {};

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { extras: Extra[], mode: 'list' | 'detail' | 'create', hotelId: string},
    private rest: RestAPIService,
    private dialogRef: MatDialogRef<ExtraDialogComponent>
  ) {
    this.hotelId=data.hotelId;
    if(this.isModeList()){
      this.extras = data.extras;
    this.dataSource = new MatTableDataSource<Extra>(data.extras);
    }
    if (this.isModeDetail() || this.isModeCreate()) {
      this.displayedColumns.push('Action');
    }
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.loadExtras();
  }

  loadExtras(): void {
    if (this.data.mode === 'detail' || this.data.mode === 'create') {
    this.rest.getHotel(this.hotelId).subscribe(
      (hotel: Hotel) => {
        this.hotel = hotel;
        this.extras = this.hotel.extras;
        if (this.data.mode === 'detail' || this.data.mode === 'create') {
          this.dataSource.data = this.extras;
          this.initializeSelection();
        }
      },
      (error) => {
        console.error('Error loading features', error);
      }
    )
  }
  }

  initializeSelection(): void {

      this.extras.forEach(extra => {
        this.AllExtras[extra._id] = false;
      });

      const selectedExtraId = this.data.extras.map(extra => extra._id);
      if (selectedExtraId) {
        this.extras.forEach(extra => {
          this.hotelExtras[extra._id] = selectedExtraId.includes(extra._id);
        });
      }  

      // Inicializar SelectedExtras com base na comparação entre AllExtras e hotelExtras
      Object.keys(this.AllExtras).forEach(id => {
        this.SelectedExtras[id] = this.AllExtras[id] || !!this.hotelExtras[id];
      });

      console.log('All Extras:', this.AllExtras);
      console.log('Hotel Extras:', this.hotelExtras);
      console.log('Selected Extras:', this.SelectedExtras);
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

  closeDialog(): void {
    // Encontrar os pacotes selecionados com base nos IDs selecionados em this.SelectedPackages
    const selectedExtrasArray: Extra[] = this.hotel.extras.filter(extra => this.SelectedExtras[extra._id]);
  
    // Fechar o diálogo e retornar os pacotes selecionados
    this.dialogRef.close(selectedExtrasArray);
  }
}
