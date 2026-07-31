import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Bedroom } from '../../../../models/Bedroom';
import { Package } from '../../../../models/Package';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { FeaturesDialogComponent } from '../../hotels/features-dialog/features-dialog.component';
import { PackageDialogComponent } from '../../hotels/package-dialog/package-dialog.component';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { ExtraDialogComponent } from '../../hotels/extra-dialog/extra-dialog.component';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, MatButtonModule, RouterLink, MatDialogModule, MatIconModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListBComponent implements OnInit {
  displayedColumns: string[] = ['number', 'type', 'size', 'pricePerNight', 'status', 'packages', 'features', 'Action'];
  dataSource: MatTableDataSource<Bedroom>;
  bedrooms: Bedroom[] = [];
  bedroom: Bedroom | null = null; // Objeto para armazenar o perfil do usuário
  userId: string | null = null; // Variável para armazenar o ID do usuário

  constructor(private apiService: RestAPIService, private router: Router, private dialog: MatDialog) {
    this.dataSource = new MatTableDataSource<Bedroom>(this.bedrooms);
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  @ViewChild(MatSort, { static: true })
  sort!: MatSort;

  ngOnInit(): void {
    this.loadBedrooms();
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadBedrooms(): void {
    this.apiService.getBedrooms().subscribe(
      (bedrooms: Bedroom[]) => {
        this.bedrooms = bedrooms;
        this.dataSource.data = this.bedrooms; // Atualiza os dados do dataSource
      },
      (error) => {
        console.error('Error loading hotels', error);
      }
    );
  }

  viewDetails(bedroom: Bedroom): void {
    console.log(bedroom._id);
    this.router.navigate(['/bedroom/details', bedroom._id]);
  }
  
  openPackageDialog(packages: Package[], mode: 'listB', bedroomId: string): void {
    console.log(packages);
    const dialogRef = this.dialog.open(PackageDialogComponent, {
      data: { packages: packages, mode: mode, bedroomId: bedroomId }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('O modal foi fechado');
      // Aqui você pode realizar ações após o fechamento do modal, se necessário
      if (result === 'updated') {
        // Se o modal retornar 'updated', atualiza os extras do hotel
        this.loadBedrooms();
      }
    });
  }

  openFeatureDialog(features: RoomFeatures, mode: 'listB', bedroomId: string): void {
    console.log(features);
    const dialogRef = this.dialog.open(FeaturesDialogComponent, {
      data: { features: features, mode: mode, bedroomId: bedroomId }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('O modal foi fechado');
      // Aqui você pode realizar ações após o fechamento do modal, se necessário
      if (result === 'updated') {
        // Se o modal retornar 'updated', atualiza os extras do hotel
        this.loadBedrooms();
      }
    });
  }

  toggleBedroomStatus(bedroom: Bedroom): void {
    this.apiService.changeStatusBedroom(bedroom._id).subscribe(
      () => {
        console.log('Employee status updated successfully');
        this.loadBedrooms();
      },
      (error) => {
        console.error('Error updating employee status', error);
      }
    );
  } 
}
