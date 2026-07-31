import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Discount } from '../../../../models/Discount';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-client-discount-dialog',
  standalone: true,
  imports:[CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    RouterLink,
    MatDialogModule,
    MatCheckboxModule,
    FormsModule,],
  templateUrl: './discount-dialog.component.html',
  styleUrls: ['./discount-dialog.component.css']
})
export class DiscountDialogComponent implements OnInit {
  displayedColumns: string[] = ['value'];
  dataSource: MatTableDataSource<Discount>;
  discounts: Discount[] = [];
  selectedDiscountId: string | null = null;
  clientDiscounts: { [key: string]: boolean } = {};
  allDiscounts: { [key: string]: boolean } = {};
  selectedDiscounts: { [key: string]: boolean } = {};

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { discount: Discount, mode: 'list' | 'create' | 'detail', clientId: string },
    private rest: RestAPIService,
    private dialogRef: MatDialogRef<DiscountDialogComponent>
  ) {
    this.dataSource = new MatTableDataSource<Discount>([data.discount]);
    this.discounts[0] = data.discount;
    if(this.isModeDetail() || this.isModeCreate()){
      this.displayedColumns.push('Action');
    }
  }

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  ngOnInit(): void {
    this.dataSource.paginator = this.paginator;
    if (!this.isModeList()) {
      // Carregar os quartos apenas se não estiver no modo "list"
      this.loadDiscounts();
  }
  }
  loadDiscounts(): void {
    this.rest.getDiscounts(this.data.clientId).subscribe(
      (discounts: Discount[]) => {
        this.discounts = discounts;
        if (this.data.mode === 'create' || this.data.mode === 'detail') {
          this.dataSource.data = this.discounts;
          this.initializeSelection();
        }
      },
      (error) => {
        console.error('Error loading clients', error);
      }
    );
  }
  
  initializeSelection(): void {
    console.log('Inicializando seleção...');
    this.discounts.forEach(discount => {
      this.allDiscounts[discount._id] = false;
    });
  
    // Inicializar a seleção com base no ID do hotel fornecido em this.data.hotel
    const selectedHotelId = this.data.discount?._id;
    if (selectedHotelId) {
      this.discounts.forEach(discount => {
        this.clientDiscounts[discount._id] = discount._id === selectedHotelId;
      });
  
      // Define o estado dos checkboxes e o selectedHotelId
      Object.keys(this.allDiscounts).forEach(id => {
        this.selectedDiscounts[id] = this.allDiscounts[id] !== this.clientDiscounts[id];
        if (this.clientDiscounts[id]) {
          this.selectedDiscountId = id; // Define o selectedHotelId
        }
      });
  
      console.log('AllDiscounts:', this.allDiscounts);
      console.log('Discounts:', this.clientDiscounts);
      console.log('SelectedDiscounts:', this.selectedDiscounts);
      console.log('selectedDiscountId:', this.selectedDiscountId);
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

  onCheckboxChange(hotelId: string, event: any): void {
    Object.keys(this.allDiscounts).forEach(key => {
      this.allDiscounts[key] = false;
      this.selectedDiscounts[key] = false;
    });
    this.allDiscounts[hotelId] = event.checked;
    this.selectedDiscounts[hotelId] = event.checked;
    this.selectedDiscountId = event.checked ? hotelId : null;
  }

  closeDialog(): void {
    console.log(this.selectedDiscountId);
    const selectedDiscount: Discount | undefined = this.discounts.find(hotel => hotel._id === this.selectedDiscountId);
    this.dialogRef.close(selectedDiscount);
  }
}
