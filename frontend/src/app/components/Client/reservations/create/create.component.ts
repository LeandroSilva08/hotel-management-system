import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router, RouterLink } from '@angular/router';
import { Extra } from '../../../../models/Extra';
import { Hotel } from '../../../../models/Hotel';
import { Package } from '../../../../models/Package';
import { Client } from '../../../../models/Client';
import { Bedroom } from '../../../../models/Bedroom';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { ExtraDialogComponent } from '../extra-dialog/extra-dialog.component';
import { BedroomDialogComponent } from '../bedroom-dialog/bedroom-dialog.component';
import { PackageDialogComponent } from '../package-dialog/package-dialog.component';
import { Discount } from '../../../../models/Discount';
import { MatButtonModule } from '@angular/material/button';
import { MatOption } from '@angular/material/core';
import { MatError, MatInputModule } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { HotelDialogComponent } from '../hotel-dialog/hotel-dialog.component';
import { CommonModule } from '@angular/common';
import { Reservation } from '../../../../models/Reservation';
import { Address } from '../../../../models/Address';
import { DiscountDialogComponent } from '../discount-dialog/discount-dialog.component';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [CommonModule, MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule, RouterLink, MatOption, MatSelect, MatError],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateRComponent implements OnInit {
  reservation!: Reservation;
  reservationForm: FormGroup;
  packages: Package[] | null = [];
  extras: Extra[] | null = [];
  client!: Client;
  bedroom!: Bedroom | null;
  hotel!: Hotel | null;
  pricePerDay!: number;
  totalPrice!: number;
  discount!: Discount;
  isDangerousBreed = false;

  vaccinationImageFile: File | null = null;
  petPhotoFile: File | null = null;

  constructor(private restAPI: RestAPIService,
    private formBuilder: FormBuilder,
    private router: Router,
    private dialog: MatDialog,
    private dialogRef: MatDialogRef<CreateRComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) {
    this.reservationForm = this.formBuilder.group({
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      petName: ['', [Validators.required]],
      petCategory: ['', [Validators.required]],
      petBreed: [''],
      vaccinationImage: [''],
      specialInstructions: [''],
      petPhoto: ['', [Validators.required]],
      isDangerous: ['false'],
    }, {
      validators: this.dateRangeValidator // Adiciona o validador customizado
    });

    this.reservationForm.get('startDate')!.valueChanges.subscribe(() => {
      this.handleDateChange();
    });
    this.reservationForm.get('endDate')!.valueChanges.subscribe(() => {
      this.handleDateChange();
    });

    if (data && data.reservation) {
      this.reservation = data.reservation;
      this.populateForm(data.reservation, data.vaccinationImageFile, data.petPhotoFile);
    }
  }

  ngOnInit(): void {
   const clientId = localStorage.getItem('userId');
    
    if (!clientId) {
      console.log('userId não encontrado no localStorage. Não é possível obter o perfil do cliente.');
      return;
    }
    
    this.restAPI.getClientProfile(clientId).subscribe(
      (client) => {
        this.client = client;
        // Aqui você pode fazer qualquer operação adicional com o perfil do cliente
        console.log('Perfil do cliente obtido:', this.client);
      },
      (error) => {
        console.error('Erro ao obter perfil do cliente:', error);
        // Trate o erro conforme necessário
      }
    );
  }

  handleDateChange() {
    const startDate = this.reservationForm.get('startDate')!.value;
    const endDate = this.reservationForm.get('endDate')!.value;

    if (startDate && endDate) {
      this.hotel = null;
      this.packages = [];
      this.extras = [];
      this.bedroom = null;
    }
  }

  dateRangeValidator(formGroup: FormGroup) {
    const startDate = formGroup.get('startDate')!.value;
    const endDate = formGroup.get('endDate')!.value;
  
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const today = new Date(); // Obtém a data atual
  
      // Limpar erros anteriores
      formGroup.get('startDate')!.setErrors(null);
      formGroup.get('endDate')!.setErrors(null);
  
      if (start >= end) {
        formGroup.get('endDate')!.setErrors({ dateRange: true });
      } else if (start < today) {
        formGroup.get('startDate')!.setErrors({ datePast: true });
      } else if (end < today) {
        formGroup.get('endDate')!.setErrors({ datePast: true });
      } else {
        formGroup.get('startDate')!.setErrors(null);
        formGroup.get('endDate')!.setErrors(null);
      }
    }
  }

  save() {
    if (this.reservationForm.invalid) {
      return;
    }

    const { startDate, endDate } = this.reservationForm.value;

    this.validateTimeInterval(startDate, endDate);
  }

  validateTimeInterval(startDate: string, endDate: string) {
    const startDateObj = new Date(startDate);
    const endDateObj = new Date(endDate);

    this.restAPI.validateTimeInterval(startDateObj, endDateObj).subscribe(
      (validationResult) => {
        if (validationResult.valid) {
          this.proceedWithSave();
        } else {
          console.error('Time interval is invalid');
        }
      },
      (error) => {
        console.error('Error during time interval validation', error);
      }
    );
  }

  onFileChange(event: any, field: 'vaccinationImage' | 'petPhoto') {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      if (field === 'vaccinationImage') {
        this.vaccinationImageFile = file;
      } else {
        this.petPhotoFile = file;
      }
      this.reservationForm.patchValue({ [field]: file.name });
    }
  }

  changePetImage() {
    this.petPhotoFile = null; // Limpa o arquivo atual para permitir a seleção de um novo
  }

  changeVaccinationImage() {
    this.vaccinationImageFile = null; // Limpa o arquivo atual para permitir a seleção de um novo
  }

  proceedWithSave() {
    this.calculateTotalPrice();
    this.calculatePricePerDay();

    const { startDate, endDate, petName, petCategory, petBreed, specialInstructions } = this.reservationForm.value;

    let reservationextras: string[] = [];
    if (this.extras) {
      reservationextras = this.extras.map(extra => extra._id);
    }

    let reservationpackages: string[] = [];
    if (this.packages) {
      reservationpackages = this.packages.map(pkg => pkg._id);
    }
    if (this.bedroom && this.hotel) {
      let discountId = this.discount ? this.discount._id : '';
    
      this.reservation = new Reservation(
        this.hotel.address ? this.hotel.address : new Address('', '', '', ''),
        this.hotel._id,
        this.client._id,
        this.bedroom._id,
        startDate,
        endDate,
        petName,
        petCategory,
        petBreed,
        specialInstructions,
        this.pricePerDay,
        reservationextras,
        this.totalPrice,
        reservationpackages,
        discountId
      );
    }    
}

  populateForm(reservation: Reservation, vaccinationImageFile: File, petPhotoFile: File): void {
    // Populate vaccinationImageFile if it exists
    this.vaccinationImageFile = vaccinationImageFile || null;
    // Populate petPhotoFile if it exists
    this.petPhotoFile = petPhotoFile || null;

    // Set form values for images
    this.reservationForm.patchValue({
      vaccinationImage: vaccinationImageFile ? vaccinationImageFile.name : '',
      petPhoto: petPhotoFile ? petPhotoFile.name : ''
    });
    // Supondo que reservationForm seja o FormGroup do seu formulário
    console.log(this.reservationForm.value);

    // Set form values for reservation details
    this.reservationForm.patchValue({
      startDate: reservation.startDate,
      endDate: reservation.endDate,
      petName: reservation.petName,
      petCategory: reservation.petCategory,
      petBreed: reservation.petBreed,
      specialInstructions: reservation.specialInstructions
    });
    console.log(this.reservationForm.value);

    // Set isDangerousBreed based on conditions
    this.isDangerousBreed = !!this.reservationForm.get('petBreed')?.value && !!this.vaccinationImageFile?.name;
    // Update reservationForm with isDangerous value
    if (this.isDangerousBreed === true) {
      this.reservationForm.patchValue({
        isDangerous: 'true',
      });
    }

    // Fetch bedroom details
    this.restAPI.getBedroom(reservation.bedroom).subscribe(bedroom => {
      this.bedroom = bedroom;
    });

    // Fetch client details
    this.restAPI.getClientProfile(reservation.client).subscribe(client => {
      this.client = client;
    });

    // Fetch hotel details and check if the reservation's bedroom is in the hotel
    this.restAPI.getHotels().subscribe(hotels => {
      this.hotel = hotels.find(hotel => hotel.bedrooms.some(b => b._id === reservation.bedroom)) || null;
    });
    this.restAPI.getPackages().subscribe(allPackages => {
      if (this.reservation?.selectedBedroomPackages) {
        this.packages = allPackages.filter(pkg => reservation?.selectedBedroomPackages.includes(pkg._id));
      }
    });

    // Buscar todos os extras e filtrar os extras selecionados
    this.restAPI.getExtras().subscribe(allExtras => {
      if (this.reservation?.extras) {
        this.extras = allExtras.filter(extra => reservation?.extras.includes(extra._id));
      }
    });
    if(reservation.discount){
    this.restAPI.getDiscount(reservation.discount).subscribe(discount => {
      this.discount = discount;
    })
  }
    // Assign other reservation details
    this.pricePerDay = reservation.pricePerDay;
    this.totalPrice = reservation.totalPrice;
  }

  closeDialog(): void {
    console.log('Tentando fechar o dialog...');
    this.calculateTotalPrice();
    this.calculatePricePerDay();

    const clientId = localStorage.getItem('userId');
  if (!clientId) {
    console.log('userId não encontrado no localStorage. Não é possível criar a reserva.');
    return;
  }
  
    if (this.reservationForm.invalid || !this.isFormComplete) {
      console.log('Formulário inválido ou incompleto. Não é possível criar a reserva.');
        return;
    }
    console.log('Tentando fechar...');
    console.log(this.reservation);
      const { startDate, endDate, petName, petCategory, petBreed, specialInstructions } = this.reservationForm.value;
    
      let reservationextras: string[] = [];
      if (this.extras) {
        reservationextras = this.extras.map(extra => extra._id);
      }
      console.log('Tentando dialog...');
      let reservationpackages: string[] = [];
      if (this.packages) {
        reservationpackages = this.packages.map(pkg => pkg._id);
      }
      if (this.bedroom && this.hotel) {
        let discountId = this.discount ? this.discount._id : '';
        console.log('Tentando...');
        this.reservation = new Reservation(
          this.hotel.address ? this.hotel.address : new Address('', '', '', ''),
          clientId,
          this.hotel._id,
          this.bedroom._id,
          startDate,
          endDate,
          petName,
          petCategory,
          petBreed,
          specialInstructions,
          this.pricePerDay,
          reservationextras,
          this.totalPrice,
          reservationpackages,
          discountId
        );
      }      console.log('Result')
    const dialogResult = {
      reservation: this.reservation,
      vaccinationImageFile: this.vaccinationImageFile,
      petPhotoFile: this.petPhotoFile
    };

    this.dialogRef.close(dialogResult);
}

  openHotelDialog(mode: 'create'): void {
    const dialogRef = this.dialog.open(HotelDialogComponent, {
      data: { hotel: this.hotel, mode: mode }
    });
    dialogRef.afterClosed().subscribe((item: Hotel | undefined) => {
      if (item) {
        this.hotel = item;
        this.bedroom = null;
        this.extras = null;
        this.packages = null;
        console.log('O modal foi fechado', item);
        this.calculateTotalPrice();
      }
    });
  }

  openExtraDialog(mode: 'create'): void {
    if (!this.hotel) {
      // handle case where hotel is not selected yet
      return;
    }
    console.log('ID' + this.hotel._id);
    const dialogRef = this.dialog.open(ExtraDialogComponent, {
      data: { extras: this.extras, mode: mode, hotelId: this.hotel._id }
    });
    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      this.extras = item as Extra[];
      this.calculateTotalPrice(); // Calculate total price when extras dialog closes
    });
  }

  openBedroomDialog(mode: 'create'): void {
    const startDateControl = this.reservationForm.get('startDate');
    const endDateControl = this.reservationForm.get('endDate');

    if (startDateControl?.invalid || endDateControl?.invalid) {
      startDateControl?.markAsTouched();
      endDateControl?.markAsTouched();
      return;
    }

    const { startDate, endDate } = this.reservationForm.value;
    const dialogRef = this.dialog.open(BedroomDialogComponent, {
      data: { bedroom: this.bedroom, mode: mode, hotelId: this.hotel?._id, startDate: startDate, endDate: endDate }
    });

    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      this.bedroom = item as Bedroom;
      this.packages = null;
      console.log(this.bedroom);
      this.calculateTotalPrice(); // Calculate total price when bedroom dialog closes
    });
  }

  openSelectedPackagesDialog(mode: 'create'): void {
    if (!this.bedroom) {
      // handle case where bedroom is not selected yet
      return;
    }

    const dialogRef = this.dialog.open(PackageDialogComponent, {
      data: { packages: this.packages, mode: mode, bedroomId: this.bedroom?._id }
    });
    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      this.packages = item as Package[];
      this.calculateTotalPrice(); // Calculate total price when packages dialog closes
    });
  }

  calculateTotalPrice(): number {
    let totalPrice = 0;
  
    if (this.bedroom) {
      const { startDate, endDate } = this.reservationForm.value;
      const start = new Date(startDate);
      const end = new Date(endDate);
      const intervalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  
      // Calcular o preço total do quarto baseado no número de noites
      const bedroomPrice = this.bedroom.pricePerNight * intervalDays;
      totalPrice += bedroomPrice;
    }
  
    if (this.extras) {
      this.extras.forEach(extra => {
        totalPrice += extra.price;
      });
    }
  
    if (this.packages) {
      this.packages.forEach(pkg => {
        totalPrice += pkg.price;
      });
    }
  
    if (this.discount) {
      totalPrice -= this.discount.valorDesconto;
    }
  
    this.totalPrice = totalPrice;
    return totalPrice;
  } 

  calculatePricePerDay(): number {
    const { startDate, endDate } = this.reservationForm.value;
    const start = new Date(startDate);
    const end = new Date(endDate);

    const intervalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

    const pricePerDay = this.totalPrice / intervalDays;
    this.pricePerDay = pricePerDay;
    return pricePerDay;
  }

  get isFormComplete(): boolean {
    const isBasicFormValid = this.reservationForm.valid && !!this.client && !!this.hotel && !!this.bedroom;

    if (this.reservationForm.get('isDangerous')?.value === 'true') {
      return isBasicFormValid && !!this.vaccinationImageFile;
    }

    return isBasicFormValid;
  }

  openDiscountDialog(mode: 'create'): void {

    const dialogRef = this.dialog.open(DiscountDialogComponent, {
      data: { mode:mode, clientId: this.client._id}
    });

    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      this.discount = item as Discount;
      console.log(this.discount);
      this.calculateTotalPrice();
    });
  }
}
