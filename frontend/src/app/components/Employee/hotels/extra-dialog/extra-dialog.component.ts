import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Extra } from '../../../../models/Extra';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-extra-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    MatDialogModule,
    MatCheckboxModule,
    FormsModule,
  ],
  templateUrl: './extra-dialog.component.html',
  styleUrl: './extra-dialog.component.css'
})
export class ExtraDialogComponent implements OnInit {
  displayedColumns: string[] = ['name', 'description', 'price'];
  dataSource: MatTableDataSource<Extra>;
  extras: Extra[] = [];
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
    this.dataSource = new MatTableDataSource<Extra>(data.extras);
    if (this.isModeDetail() || this.isModeList() || this.isModeCreate()) {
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
    this.rest.getExtras().subscribe(
      (extras: Extra[]) => {
        this.extras = extras;
        if(this.data.mode==='detail' || this.data.mode==='create'){
        this.dataSource.data = this.extras;
        this.initializeSelection(); // Atualiza os dados do dataSource
        }
      },
      (error) => {
        console.error('Error loading extras', error);
      }
    );
  }

  initializeSelection(): void {

    if (this.data.mode === 'create') {
      this.extras.forEach(extra => {
        this.SelectedExtras[extra._id] = false;
      });
    } else {
      // Inicializar objeto para todos os pacotes com valor false em AllPackages
      this.extras.forEach(extra => {
        this.AllExtras[extra._id] = false;
      });

      // Inicializar bedroomPackages com base nos IDs presentes em this.data.packages
      if (this.data.extras.length > 0) {
        this.extras.forEach(extra => {
          const isSelected = this.data.extras.some(dataExtra => dataExtra._id === extra._id);
          this.hotelExtras[extra._id] = isSelected;
        });
      } else {
        // Caso não haja pacotes no quarto, selecionar todos os pacotes
        Object.keys(this.AllExtras).forEach(id => {
          this.SelectedExtras[id] = true;
        });
      }

      // Inicializar SelectedPackages com base na comparação entre AllPackages e bedroomPackages
      Object.keys(this.AllExtras).forEach(id => {
        this.SelectedExtras[id] = this.AllExtras[id] !== this.hotelExtras[id];
      });

      console.log('All Packages:', this.AllExtras);
      console.log('Bedroom Packages:', this.hotelExtras);
      console.log('Selected Packages:', this.SelectedExtras);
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

  closeDialog(): void {
    // Filtrar IDs das features selecionadas (true em SelectedFeatures)
    const selectedPackageIds = Object.keys(this.SelectedExtras).filter(id => this.SelectedExtras[id]);
    console.log('IDs dos extras selecionados antes de fechar o diálogo:', selectedPackageIds);
    this.dialogRef.close(selectedPackageIds);
  }

  addExtraToHotel(extraId: string): void {
    if (this.isModeDetail()) {
      this.rest.addHotelExtra(this.hotelId, extraId)
        .subscribe(
          (response) => {
            console.log('Extra adicionado ao hotel com sucesso!', response);
            // Realizar ações adicionais se necessário
  
            // Emitir 'updated' para informar que os extras foram atualizados
            this.dialogRef.close('updated');
          },
          (error) => {
            console.error('Erro ao adicionar extra ao hotel:', error);
            // Tratar o erro adequadamente
          }
        );
    }
  }
  
  removeExtraFromHotel(extraId: string): void {
    if (this.isModeDetail()||this.isModeList()) {
      this.rest.removeHotelExtra(this.hotelId, extraId)
        .subscribe(
          (response) => {
            console.log('Extra removido do hotel com sucesso!', response);
            // Realizar ações adicionais se necessário
  
            // Emitir 'updated' para informar que os extras foram atualizados
            this.dialogRef.close('updated');
          },
          (error) => {
            console.error('Erro ao remover extra do hotel:', error);
            // Tratar o erro adequadamente
          }
        );
    }
  }
}  