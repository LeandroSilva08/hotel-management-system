import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Client } from '../../../../models/Client';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatRadioModule, MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-client-dialog',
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
    MatRadioModule,
    MatRadioButton,
    MatRadioGroup,
  ],
  templateUrl: './client-dialog.component.html',
  styleUrls: ['./client-dialog.component.css']
})
export class ClientDialogComponent implements OnInit {
  displayedColumns: string[] = ['name', 'email', 'phone', 'address'];
  dataSource: MatTableDataSource<Client>;
  clients: Client[] = [];
  selectedClientId: string | null = null;
  AllClients: { [key: string]: boolean } = {};
  SelectedClients: { [key: string]: boolean } = {};

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { client: Client, mode: 'list' | 'create' | 'detail' },
    private rest: RestAPIService,
    private dialogRef: MatDialogRef<ClientDialogComponent>
  ) {
    this.dataSource = new MatTableDataSource<Client>([data.client]);
    if (this.isModeDetail() || this.isModeCreate()) {
      this.displayedColumns.push('Action');
    }
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    this.loadClients();
  }

  loadClients(): void {
    this.rest.getClients().subscribe(
      (clients: Client[]) => {
        this.clients = clients;
        if (this.data.mode === 'create' || this.data.mode === 'detail') {
          this.dataSource.data = this.clients;
          this.initializeSelection();
        }
      },
      (error) => {
        console.error('Error loading clients', error);
      }
    );
  }

  initializeSelection(): void {
    if (this.data.mode === 'create') {
      this.clients.forEach(client => {
        this.SelectedClients[client._id] = false;
      });
    } else if (this.data.mode === 'detail') {
      this.clients.forEach(client => {
        this.AllClients[client._id] = false;
        if (this.data.client._id === client._id) {
          this.AllClients[client._id] = true;
        }
      });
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

  onCheckboxChange(clientId: string, event: any): void {
    Object.keys(this.AllClients).forEach(key => {
      this.AllClients[key] = false;
      this.SelectedClients[key] = false;
    });
    this.AllClients[clientId] = event.checked;
    this.SelectedClients[clientId] = event.checked;
    this.selectedClientId = event.checked ? clientId : null;
  }

  closeDialog(): void {
    // Encontrar o cliente selecionado com base no ID selecionado
    const selectedClient: Client | undefined = this.clients.find(client => client._id === this.selectedClientId);
  
    // Fechar o diálogo e retornar o cliente selecionado
    this.dialogRef.close(selectedClient);
  }
  
  
}
