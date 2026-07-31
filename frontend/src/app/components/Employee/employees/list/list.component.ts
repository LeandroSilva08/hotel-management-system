import { Component, OnInit, ViewChild } from '@angular/core';
import { Employee } from '../../../../models/Employee';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { Router, RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatButtonModule,RouterLink, MatIconModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {
  employees: Employee[] = [];
  isAdmin: boolean = false;
  displayedColumns: string[] = ['name', 'email', 'admin', 'status', 'Action'];
  dataSource: MatTableDataSource<Employee>;

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  constructor(private apiService: RestAPIService, private router: Router) {
    this.dataSource = new MatTableDataSource<Employee>(this.employees);
  }

  ngOnInit(): void {
    this.loadEmployees();
    this.checkAdminPermission();
    this.dataSource.paginator = this.paginator;
  }

  loadEmployees(): void {
    this.apiService.getEmployees().subscribe(
      (employees: Employee[]) => {
        this.employees = employees;
        this.dataSource.data = this.employees; // Atualiza os dados do dataSource
      },
      (error) => {
        console.error('Error loading employees', error);
      }
    );
  }

  viewDetails(employee: Employee): void {
    this.router.navigate(['/employee/details', employee._id]);
  }

  toggleEmployeeStatus(employee: Employee): void {
    let id = localStorage.getItem('userId');
    this.apiService.changeStatusEmployee(employee._id).subscribe(
      () => {
        console.log('Employee status updated successfully');
        this.loadEmployees();

        // Verifica se o usuário logado mudou seu próprio status
        if (id === employee._id) {
          console.log("User is not active");
          localStorage.removeItem('currentUser');
          localStorage.removeItem('userType');
          localStorage.removeItem('userId');
          this.router.navigate(['/login/employee']);
        }
      },
      (error) => {
        console.error('Error updating employee status', error);
      }
    );
  }  

  private checkAdminPermission(): void {
    const id = localStorage.getItem('userId');
    if (id) {
      this.apiService.getProfile(id).subscribe(
        (data: Employee) => {
          this.isAdmin = data.admin;
          if (!this.isAdmin) {
            this.displayedColumns = this.displayedColumns.filter(col => col !== 'Action');
          }
        },
        (error: any) => {
          console.log('Erro ao carregar perfil:', error);
        }
      );
    } else {
      console.log('ID do usuário não encontrado no localStorage');
    }
  }
}