import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { RouterLink } from '@angular/router';
import { Bedroom } from '../../../../models/Bedroom';

@Component({
  selector: 'app-client-features-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatCheckboxModule,
    FormsModule,
    MatRadioModule,
    MatDialogModule,
    RouterLink,
  ],
  templateUrl: './features-dialog.component.html',
  styleUrl: './features-dialog.component.css'
})
export class FeaturesDialogComponent implements OnInit {
  displayedColumns: string[] = ['hasHeating', 'features'];
  dataSource: MatTableDataSource<RoomFeatures>; // Certifique-se de que RoomFeatures esteja importado corretamente
  bedroomId!: string;
  bedroom!: Bedroom;
  feature: RoomFeatures | null = null; // Inicializa como null ou um valor padrão dependendo do seu caso

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { bedroomId: string },
    private rest: RestAPIService,
    private dialogRef: MatDialogRef<FeaturesDialogComponent>
  ) {
    this.dataSource = new MatTableDataSource<RoomFeatures>([]); // Inicializa a MatTableDataSource com um array vazio
    this.bedroomId = data.bedroomId; // Atribui o bedroomId vindo dos dados injetados
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator; // Configura o paginator da dataSource
    this.loadFeatures(); // Carrega as features do quarto
  }

  loadFeatures(): void {
    this.rest.getBedroom(this.bedroomId).subscribe(
      (bedroom: Bedroom) => {
        this.bedroom = bedroom;
        this.feature = bedroom.features; // Atribui as features do quarto à variável feature
        if (this.feature) {
          this.dataSource.data = [this.feature]; // Atribui as features do quarto à dataSource como um array
        } else {
          this.dataSource.data = []; // Caso feature seja null ou undefined, inicializa a dataSource com um array vazio
        }
      },
      (error) => {
        console.error('Error loading features', error);
      }
    );
  }
}
