import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Package } from '../../../../models/Package';
import { CommonModule } from '@angular/common';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-package-dialog',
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
  templateUrl: './package-dialog.component.html',
  styleUrl: './package-dialog.component.css'
})
export class PackageDialogComponent implements OnInit {
  displayedColumns: string[] = ['name', 'description', 'price', 'type'];
  dataSource: MatTableDataSource<Package>;
  packages: Package[] = [];
  bedroomId!: string;
  bedroomPackages: { [key: string]: boolean } = {};
  AllPackages: { [key: string]: boolean } = {};
  SelectedPackages: { [key: string]: boolean } = {};

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { packages: Package[], mode: 'listH' | 'listB' | 'detail' | 'create', bedroomId: string },
    private rest: RestAPIService,
    private dialogRef: MatDialogRef<PackageDialogComponent>
  ) {
    this.bedroomId = data.bedroomId;
    this.dataSource = new MatTableDataSource<Package>(data.packages);
    if (this.isModeDetail() || this.isModeListB() || this.isModeCreate()) {
      this.displayedColumns.push('Action');
    }
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.loadPackages();
  }

  loadPackages(): void {
    this.rest.getPackages().subscribe(
      (packages: Package[]) => {
        this.packages = packages;
        if (this.data.mode === 'detail' || this.data.mode === 'create') {
          this.dataSource.data = this.packages;
          this.initializeSelection();
        }
      },
      (error) => {
        console.error('Error loading features', error);
      }
    )
  }

  initializeSelection(): void {

    if (this.data.mode === 'create') {
      this.packages.forEach(pkg => {
        this.SelectedPackages[pkg._id] = false;
      });
    } else {
      // Inicializar objeto para todos os pacotes com valor false em AllPackages
      this.packages.forEach(pkg => {
        this.AllPackages[pkg._id] = false;
      });

      // Inicializar bedroomPackages com base nos IDs presentes em this.data.packages
      if (this.data.packages.length > 0) {
        this.packages.forEach(pkg => {
          const isSelected = this.data.packages.some(dataPackage => dataPackage._id === pkg._id);
          this.bedroomPackages[pkg._id] = isSelected;
        });
      } else {
        // Caso não haja pacotes no quarto, selecionar todos os pacotes
        Object.keys(this.AllPackages).forEach(id => {
          this.SelectedPackages[id] = true;
        });
      }

      // Inicializar SelectedPackages com base na comparação entre AllPackages e bedroomPackages
      Object.keys(this.AllPackages).forEach(id => {
        this.SelectedPackages[id] = this.AllPackages[id] !== this.bedroomPackages[id];
      });

      console.log('All Packages:', this.AllPackages);
      console.log('Bedroom Packages:', this.bedroomPackages);
      console.log('Selected Packages:', this.SelectedPackages);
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
    const selectedPackageIds = Object.keys(this.SelectedPackages).filter(id => this.SelectedPackages[id]);
    console.log('IDs dos packages selecionados antes de fechar o diálogo:', selectedPackageIds);
    this.dialogRef.close(selectedPackageIds);
  }

  removePackagesFromBedroom(packageId: string): void {
    if (this.isModeDetail() || this.isModeListB()) {
      this.rest.removeBedroomPackages(this.bedroomId, packageId)
        .subscribe(
          (response) => {
            console.log('Feature removido do quarto com sucesso!', response);
            // Realizar ações adicionais se necessário

            // Emitir 'updated' para informar que os extras foram atualizados
            this.dialogRef.close('updated');
          },
          (error) => {
            console.error('Erro ao remover feature do quarto:', error);
            // Tratar o erro adequadamente
          }
        );
    }
  }
}
