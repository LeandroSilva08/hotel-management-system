import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Package } from '../../../../models/Package';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Bedroom } from '../../../../models/Bedroom';

@Component({
  selector: 'app-client-package-dialog',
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
  templateUrl: './package-dialog.component.html',
  styleUrls: ['./package-dialog.component.css']
})
export class PackageDialogComponent implements OnInit {
  displayedColumns: string[] = ['name', 'description', 'price', 'type'];
  dataSource: MatTableDataSource<Package> = new MatTableDataSource<Package>([]); // Inicializando com um array vazio
  packages: Package[] = [];
  bedroom!: Bedroom;
  bedroomId!: string;
  bedroomPackages: { [key: string]: boolean } = {};
  AllPackages: { [key: string]: boolean } = {};
  SelectedPackages: { [key: string]: boolean } = {};

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { packages: Package[], mode: 'list' | 'detail' | 'create', bedroomId: string },
    private rest: RestAPIService,
    private dialogRef: MatDialogRef<PackageDialogComponent>
  ) {
    this.bedroomId = data.bedroomId;
    if(this.isModeList()){
      this.packages = data.packages;
    this.dataSource = new MatTableDataSource<Package>(data.packages); 
    }
    if (this.isModeDetail() || this.isModeCreate()) {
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
    if (this.isModeDetail() || this.isModeCreate()) {
    this.rest.getBedroom(this.bedroomId).subscribe(
      (bedroom: Bedroom) => {
        this.bedroom = bedroom;
        this.packages = this.bedroom.packages;
        if (this.isModeDetail() || this.isModeCreate()) {
          this.dataSource.data = this.packages;
          this.initializeSelection();
        }
      },
      (error) => {
        console.error('Error loading features', error);
      }
    );
  }
  }

  initializeSelection(): void {
    console.log(this.data.packages);
    // Inicializar objeto para todos os pacotes com valor false em AllPackages
    this.packages.forEach(pkg => {
      this.AllPackages[pkg._id] = false;
    });

    // Inicializar a seleção com base no ID do hotel fornecido em this.data.hotel
    const selectedBedroomId = this.data.packages.map(pkg => pkg._id);
    if (selectedBedroomId) {
      this.packages.forEach(pkg => {
        this.bedroomPackages[pkg._id] = selectedBedroomId.includes(pkg._id);
      });
    }    
  
    // Inicializar SelectedPackages com base na comparação entre AllPackages e bedroomPackages
    Object.keys(this.AllPackages).forEach(id => {
      this.SelectedPackages[id] = this.AllPackages[id] || !!this.bedroomPackages[id];
    });
    
    console.log('All Packages:', this.AllPackages);
    console.log('Bedroom Packages:', this.bedroomPackages);
    console.log('Selected Packages:', this.SelectedPackages);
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
    const selectedPackagesArray: Package[] = this.dataSource.data.filter(pkg => this.SelectedPackages[pkg._id]);

    // Fechar o diálogo e retornar os pacotes selecionados
    this.dialogRef.close(selectedPackagesArray);
  }
}
