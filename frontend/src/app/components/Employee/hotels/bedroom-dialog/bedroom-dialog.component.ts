import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Bedroom } from '../../../../models/Bedroom';
import { PackageDialogComponent } from '../package-dialog/package-dialog.component';
import { Package } from '../../../../models/Package';
import { FeaturesDialogComponent } from '../features-dialog/features-dialog.component';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-bedroom-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './bedroom-dialog.component.html',
  styleUrls: ['./bedroom-dialog.component.css']
})
export class BedroomDialogComponent implements OnInit {
  displayedColumns: string[] = ['number', 'type', 'size', 'pricePerNight', 'status', 'packages', 'features'];
  dataSource: MatTableDataSource<Bedroom>;

  constructor(@Inject(MAT_DIALOG_DATA) public data: Bedroom[], private dialog: MatDialog) {
    this.dataSource = new MatTableDataSource<Bedroom>(data);
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
  }
  
  openPackageDialog(packages: Package[], mode: 'listH', bedroomId:string): void {
    console.log(packages);
    const dialogRef = this.dialog.open(PackageDialogComponent, {
      data: {packages: packages, mode:mode, bedroomId:bedroomId} 
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('O modal foi fechado');
      // Aqui você pode realizar ações após o fechamento do modal, se necessário
      if (result === 'updated') {
        // Se o modal retornar 'updated', atualiza os extras do hotel
      }
    });
  }

  openFeatureDialog(features: RoomFeatures, mode: 'listH', bedroomId:string): void {
    const dialogRef = this.dialog.open(FeaturesDialogComponent, {
      data: {features: features, mode:mode, bedroomId:bedroomId }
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
