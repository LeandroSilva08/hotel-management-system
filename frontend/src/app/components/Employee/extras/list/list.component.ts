import { Component, OnInit, ViewChild } from '@angular/core';
import { Extra } from '../../../../models/Extra';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Router, RouterLink } from '@angular/router';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatButtonModule,MatIconModule,RouterLink],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListEComponent implements OnInit {
  extras: Extra[] = [];
  displayedColumns: string[] = ['name', 'description', 'price', 'Action'];
  dataSource: MatTableDataSource<Extra>;

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  constructor(private apiService: RestAPIService, private router: Router) {
    this.dataSource = new MatTableDataSource<Extra>(this.extras);
  }

  ngOnInit(): void {
    this.loadExtras();
    this.dataSource.paginator = this.paginator;
  }

  loadExtras(): void {
    this.apiService.getExtras().subscribe(
      (extras: Extra[]) => {
        this.extras = extras;
        this.dataSource.data = this.extras; // Atualiza os dados do dataSource
      },
      (error) => {
        console.error('Error loading extras', error);
      }
    );
  }

  viewDetails(extra: Extra): void {
    this.router.navigate(['/extra/details', extra._id]);
  }

}
