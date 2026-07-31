import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { CommonModule } from '@angular/common';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { MatRadioButton, MatRadioGroup, MatRadioModule } from '@angular/material/radio';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-features-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    FormsModule,
    MatRadioModule,
    MatDialogModule,
    RouterLink,
  ],
  templateUrl: './features-dialog.component.html',
  styleUrls: ['./features-dialog.component.css']
})
export class FeaturesDialogComponent implements OnInit {
  displayedColumns: string[] = ['hasHeating', 'features'];
  dataSource: MatTableDataSource<RoomFeatures>;
  features: RoomFeatures[] = [];
  bedroomId!: string;
  selectedFeatureId: string | null = null;
  bedroomFeatures: { [key: string]: boolean } = {};
  AllFeatures: { [key: string]: boolean } = {};
  SelectedFeatures: { [key: string]: boolean } = {};

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { features: RoomFeatures, mode: 'listH' | 'listB' | 'detail' | 'create', bedroomId: string },
    private rest: RestAPIService,
    private dialogRef: MatDialogRef<FeaturesDialogComponent>
  ) {
    this.bedroomId = data.bedroomId;
    this.dataSource = new MatTableDataSource<RoomFeatures>([data.features]);
    if (this.isModeDetail() || this.isModeListB() || this.isModeCreate()) {
      this.displayedColumns.push('Action');
    }
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.loadFeatures();
  }

  loadFeatures(): void {
    this.rest.getFeatures().subscribe(
      (features: RoomFeatures[]) => {
        this.features = features;
        if (this.data.mode === 'detail' || this.data.mode === 'create') {
          this.dataSource.data = this.features;
          this.initializeSelection();
        }
      },
      (error) => {
        console.error('Error loading features', error);
      }
    );
  }

  initializeSelection(): void {
    if (this.data.mode === 'create') {
      this.features.forEach(feature => {
        this.SelectedFeatures[feature._id] = false;
      });
    } else {
      // Inicializar objeto para todas as features com valor false em AllFeatures
      this.features.forEach(feature => {
        this.AllFeatures[feature._id] = false;
      });
  
      // Inicializar bedroomFeatures com base no ID presente em this.data.features
      const selectedFeatureId = this.data.features._id;
  
      this.features.forEach(feature => {
        this.bedroomFeatures[feature._id] = feature._id === selectedFeatureId;
      });
  
      // Inicializar SelectedFeatures com base na comparação entre AllFeatures e bedroomFeatures
      Object.keys(this.AllFeatures).forEach(id => {
        this.SelectedFeatures[id] = this.AllFeatures[id] !== this.bedroomFeatures[id];
      });
  
      console.log('All Features:', this.AllFeatures);
      console.log('Bedroom Features:', this.bedroomFeatures);
      console.log('Selected Features:', this.SelectedFeatures);
    }
  }
  

  isModeDetail(): boolean {
    return this.data.mode === 'detail';
  }

  isModeListH(): boolean {
    return this.data.mode === 'listH';
  }

  isModeListB(): boolean {
    return this.data.mode === 'listB';
  }

  isModeCreate(): boolean {
    return this.data.mode === 'create';
  }

  closeDialog(): void {
    // Filtrar IDs das features selecionadas (true em SelectedFeatures)
    this.dialogRef.close(this.selectedFeatureId);
  }

  removeFeaturesFromBedroom(featureId: string): void {
    if (this.isModeDetail() || this.isModeListB()) {
      console.log(this.bedroomId, featureId);
      this.rest.removeBedroomFeatures(this.bedroomId, featureId)
        .subscribe(
          (response) => {
            console.log('Feature removida do quarto com sucesso!', response);
            this.dialogRef.close('updated');
          },
          (error) => {
            console.error('Erro ao remover feature do quarto:', error);
          }
        );
    }
  }

  onCheckboxChange(featureId: string, event: any): void {
    // Desmarcar todas as checkboxes
    Object.keys(this.AllFeatures).forEach(key => {
      this.AllFeatures[key] = false;
      this.SelectedFeatures[key] = false;
    });
    // Marcar a checkbox clicada
    this.AllFeatures[featureId] = event.checked;
    this.SelectedFeatures[featureId] = event.checked;

    // Atualizar o ID do hotel selecionado
    this.selectedFeatureId = event.checked ? featureId : null;
  }
}
