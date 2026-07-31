import { Component } from '@angular/core';
import { Reservation } from '../../../../models/Reservation';
import { CreateRComponent } from '../create/create.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Client } from '../../../../models/Client';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { MatAccordion, MatExpansionModule } from '@angular/material/expansion';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-create-main',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    FormsModule, // Importe FormsModule aqui
    MatExpansionModule,
    MatButtonModule,
  ],
  templateUrl: './create-main.component.html',
  styleUrl: './create-main.component.css'
})
export class CreateMainComponent {
  reservations: Reservation[] = [];
  files: (File | null)[][] = []; // Double array to store arrays of files
  totalPrice!: number; 
  errorMessage: string = ''; // Adiciona a propriedade errorMessage

  constructor(private dialog: MatDialog, private cdr: ChangeDetectorRef, private router: Router, private restAPI: RestAPIService) {}

  openCreateDialog(reservationToEdit?: Reservation, fileIndex?: number): void {
    const dialogRef = this.dialog.open(CreateRComponent, {
      data: {
        reservation: reservationToEdit,
        vaccinationImageFile: fileIndex !== undefined ? this.files[fileIndex][1] : null,
        petPhotoFile: fileIndex !== undefined ? this.files[fileIndex][0] : null,
        mode: 'create'
      }
    });
  
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result && result.reservation) {
        const newReservation = result.reservation;
  
        // Verifica se há conflito de datas para o mesmo quarto
        const conflict = this.reservations.some(reservation => {
          // Verifica se é o mesmo quarto e se há conflito de datas, mas não inclui a própria reserva sendo editada
          if (reservationToEdit && reservationToEdit._id === reservation._id) {
            return false; // Não compara a própria reserva sendo editada
          }
  
          return (
            reservation.bedroom === newReservation.bedroom &&
            (
              // Verifica se há sobreposição de datas
              (newReservation.startDate >= reservation.startDate && newReservation.startDate <= reservation.endDate) ||
              (newReservation.endDate >= reservation.startDate && newReservation.endDate <= reservation.endDate) ||
              (newReservation.startDate <= reservation.startDate && newReservation.endDate >= reservation.endDate)
            )
          );
        });
  
        if (conflict) {
          // Mostrar caixa de erro na página
          this.showErrorMessage('Existe um conflito de datas para o quarto selecionado na última reserva com alguma reserva previamente feita. Por favor, escolha outra data ou quarto.');
          return;
        }
  
        if (reservationToEdit) {
          // Update existing reservation
          const index = this.reservations.findIndex(reservation => reservation._id === reservationToEdit._id);
          if (index !== -1) {
            this.reservations[index] = newReservation;
  
            // Update files
            if (fileIndex !== undefined) {
              const fileArray: (File | null)[] = [];
              fileArray.push(result.petPhotoFile || null);
              fileArray.push(result.vaccinationImageFile || null);
              this.files[index] = fileArray;
              console.log(this.files[index]);
            }
          }
        } else {
          // Add new reservation
          this.reservations.push(newReservation);
  
          const fileArray: File[] = [];
          if (result.petPhotoFile) {
            fileArray.push(result.petPhotoFile);
          }
          if (result.vaccinationImageFile) {
            fileArray.push(result.vaccinationImageFile);
          }
          console.log(fileArray);
          this.files.push(fileArray);
          console.log(this.files);
          
        }
        this.calculateTotalCost();
      }
  
      console.log('O modal foi fechado', result);
      // Atualiza a detecção de mudanças após fechar o modal
      this.cdr.detectChanges();
    });
  } 

  showErrorMessage(message: string): void {
    this.errorMessage = message;
  }

  deleteReservation(reservation: Reservation): void {
    const index = this.reservations.indexOf(reservation);
    if (index !== -1) {
      this.reservations.splice(index, 1);
      this.files.splice(index, 1);
      this.calculateTotalCost(); // Remove também os arquivos correspondentes se necessário
    }
  }

  reserveAll(): void {
    // Verifica se há reservas para salvar
    if (this.reservations.length === 0) {
      console.log('Não há reservas para salvar.');
      return;
    }
  
    // Itera sobre cada reserva para enviar ao serviço REST
    this.reservations.forEach((reservation, index) => {
      const formData = new FormData();
  
      formData.append('address[street]', reservation.address.street);
      formData.append('address[country]', reservation.address.country);
      formData.append('address[city]', reservation.address.city);
      formData.append('address[postalCode]', reservation.address.postalCode);
      formData.append('hotel', reservation.hotel);
      formData.append('startDate', reservation.startDate.toString());
      formData.append('endDate', reservation.endDate.toString());
      formData.append('petName', reservation.petName);
      formData.append('petCategory', reservation.petCategory);
      formData.append('petBreed', reservation.petBreed);
      formData.append('specialInstructions', reservation.specialInstructions);
      formData.append('client', reservation.client);
      if(reservation.discount!=''){
      formData.append('discount', reservation.discount);
      }
      if (reservation.bedroom) {
        formData.append('bedroom', reservation.bedroom);
      }
  
      formData.append('pricePerDay', reservation.pricePerDay.toString());
  
      if (Array.isArray(reservation.extras) && reservation.extras.length > 0) {
        reservation.extras.forEach((extraId) => {
            formData.append('extras', extraId);
        });
    }
    
    if (Array.isArray(reservation.selectedBedroomPackages) && reservation.selectedBedroomPackages.length > 0) {
        reservation.selectedBedroomPackages.forEach((pkgId) => {
            formData.append('selectedBedroomPackages', pkgId);
        });
    }
    
  
      formData.append('totalPrice', reservation.totalPrice.toString());

      const filesForReservation = this.files[index];
    console.log('Arquivos para reserva:', filesForReservation);
    if (filesForReservation && filesForReservation.length > 0) {
      if (filesForReservation[0]) { // Verifica se há foto do animal de estimação
        formData.append('petPhoto', filesForReservation[0], filesForReservation[0].name);
        console.log('Foto do animal adicionada:', filesForReservation[0].name);
      }
      if (filesForReservation[1]) { // Verifica se há arquivo de vacinação
        formData.append('vaccinationImage', filesForReservation[1], filesForReservation[1].name);
        console.log('Arquivo de vacinação adicionado:', filesForReservation[1].name);
      }
    }

    console.log('Conteúdo do FormData:');
    formData.forEach((value, key) => {
      console.log(`${key}: ${value}`);
    });
  
      // Envie formData para o serviço REST
      this.restAPI.createReservation(formData).subscribe(
        (res) => {
          console.log('Reserva salva com sucesso:', res);
          // Após salvar, você pode adicionar lógica adicional aqui, se necessário
        },
        (error) => {
          console.error('Erro ao salvar reserva:', error);
        }
      );
    });
  
    // Após salvar todas as reservas, navegue para a página inicial
    this.router.navigate(['/home']);
  }
  

  calculateTotalCost() {
    let totalCost = 0;
    this.reservations.forEach(reservation => {
      totalCost += reservation.totalPrice;
    });
    this.totalPrice=totalCost;
    return totalCost;
  }
  

}