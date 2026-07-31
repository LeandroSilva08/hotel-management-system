import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Router, RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { RoomFeatures } from '../../../../models/RoomFeatures';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatButtonModule,RouterLink,MatIconModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListFComponent implements OnInit {
  features: RoomFeatures[] = [];
  displayedColumns: string[] = ['hasHeating', 'features', 'Action'];
  dataSource: MatTableDataSource<RoomFeatures>;

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  constructor(private apiService: RestAPIService, private router: Router) {
    this.dataSource = new MatTableDataSource<RoomFeatures>(this.features);
  }

  ngOnInit(): void {
    this.loadFeatures();
    this.dataSource.paginator = this.paginator;
  }

  loadFeatures(): void {
    this.apiService.getFeatures().subscribe(
      (features: RoomFeatures[]) => {
        this.features = features;
        this.dataSource.data = this.features; // Atualiza os dados do dataSource
      },
      (error) => {
        console.error('Error loading features', error);
      }
    );
  }

  viewDetails(feature: RoomFeatures): void {
    this.router.navigate(['/feature/details', feature._id]);
  }

}
