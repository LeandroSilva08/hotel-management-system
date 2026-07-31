import { Component, OnInit, ViewChild } from '@angular/core';
import { Package } from '../../../../models/Package';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatButtonModule,RouterLink,MatIconModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListPComponent implements OnInit {
  extras: Package[] = [];
  displayedColumns: string[] = ['name', 'description', 'price', 'type', 'Action'];
  dataSource: MatTableDataSource<Package>;

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  constructor(private apiService: RestAPIService, private router: Router) {
    this.dataSource = new MatTableDataSource<Package>(this.extras);
  }

  ngOnInit(): void {
    this.loadEmployees();
    this.dataSource.paginator = this.paginator;
  }

  loadEmployees(): void {
    this.apiService.getPackages().subscribe(
      (extras: Package[]) => {
        this.extras = extras;
        this.dataSource.data = this.extras; // Atualiza os dados do dataSource
      },
      (error) => {
        console.error('Error loading employees', error);
      }
    );
  }

  viewDetails(extra: Package): void {
    this.router.navigate(['/package/details', extra._id]);
  }

}