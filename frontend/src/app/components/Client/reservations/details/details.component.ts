import { Component, OnInit } from '@angular/core';
import { Reservation } from '../../../../models/Reservation';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Extra } from '../../../../models/Extra';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { ExtraDialogComponent } from '../extra-dialog/extra-dialog.component';
import { Client } from '../../../../models/Client';
import { HotelDialogComponent } from '../hotel-dialog/hotel-dialog.component';
import { Bedroom } from '../../../../models/Bedroom';
import { Package } from '../../../../models/Package';
import { BedroomDialogComponent } from '../bedroom-dialog/bedroom-dialog.component';
import { PackageDialogComponent } from '../package-dialog/package-dialog.component';
import { Hotel } from '../../../../models/Hotel';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatOption } from '@angular/material/core';
import { MatError, MatFormFieldControl, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { Discount } from '../../../../models/Discount';
import { DiscountDialogComponent } from '../discount-dialog/discount-dialog.component';

@Component({
  selector: 'app-client-details',
  standalone: true,
  imports: [CommonModule, FormsModule, MatInputModule, MatButtonModule, ReactiveFormsModule, RouterLink, MatOption, MatSelect, MatError, MatIconModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsCRComponent implements OnInit{
  Pending = 'Pending';
  Confirmed = 'Confirmed';
  Canceled = 'Canceled';
  reservation: Reservation | null = null; // Object to store the user profile
  reservationForm: FormGroup;
  reservationId: string | null = null; // Variable to store the user ID
  client!: Client;
  hotel!: Hotel;
  discount!: Discount;
  extras: Extra[] = []; // Added for extras dialog interaction
  bedroom: Bedroom | null = null; // Added for bedroom dialog interaction
  packages: Package[] | null = null; // Added for package dialog interaction
  isDangerousBreed = false;
  pricePerDay!: number;
  totalPrice!: number;
  vaccinationImageFile!: File;
  petPhotoFile!: File;
  vaccinationImageName: string | null = null;
  petPhotoName: string | null = null;

  constructor(
    private profileService: RestAPIService,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog
  ) {
    this.reservationForm = this.formBuilder.group({
      startDate: ['', [Validators.required]],
      endDate: ['', [Validators.required]],
      status: ['', [Validators.required]],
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
  }

  handleDateChange() {
    const startDate = this.reservationForm.get('startDate')!.value;
    const endDate = this.reservationForm.get('endDate')!.value;

    if (startDate && endDate) {
      this.packages = [];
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

    this.profileService.validateTimeInterval(startDateObj, endDateObj).subscribe(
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
    this.petPhotoName = null; // Limpa o arquivo atual para permitir a seleção de um novo
  }

  changeVaccinationImage() {
    this.vaccinationImageName = null; // Limpa o arquivo atual para permitir a seleção de um novo
  }

  ngOnInit(): void {
    // Get the user ID from the route parameters
    this.route.params.subscribe(params => {
      this.reservationId = params['id'];

      if (this.reservationId) {
        // Load the user profile based on the provided ID
        this.profileService.getSimpleReservation(this.reservationId).subscribe(
          (data: Reservation) => {
            this.reservation = data;
            console.log(this.reservation);
            this.populateForm();
            console.log(this.reservationForm.value);
    console.log(this.client);
    console.log(this.bedroom);
    console.log(this.hotel);
          },
          (error: any) => {
            console.log('Error loading profile:', error);
          }
        );
      } else {
        console.log('User ID not found in route parameters');
      }
    });
    const clientId = localStorage.getItem('userId');
    
    if (!clientId) {
      console.log('userId não encontrado no localStorage. Não é possível obter o perfil do cliente.');
      return;
    }
    
    this.profileService.getClientProfile(clientId).subscribe(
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

  openHotelDialog(mode: 'list'): void {

    this.dialog.open(HotelDialogComponent, {
      data: { hotel: this.hotel, mode: mode }
    });
  }

  openExtraDialog(mode: 'detail'): void {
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

  openBedroomDialog(mode: 'detail'): void {
    const startDateControl = this.reservationForm.get('startDate');
    const endDateControl = this.reservationForm.get('endDate');

    if (startDateControl?.invalid || endDateControl?.invalid) {
      startDateControl?.markAsTouched();
      endDateControl?.markAsTouched();
      return;
    }
    console.log(this.hotel);
    const { startDate, endDate } = this.reservationForm.value;
    const dialogRef = this.dialog.open(BedroomDialogComponent, {
      data: { bedroom: this.bedroom, mode: mode, hotelId: this.hotel?._id, reservationId: this.reservationId, startDate: startDate, endDate: endDate }
    });

    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      this.bedroom = item as Bedroom;
      this.packages = null;
      console.log(this.bedroom);
      this.calculateTotalPrice(); // Calculate total price when bedroom dialog closes
    });
  }

  openSelectedPackagesDialog(mode: 'detail'): void {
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
  openDiscountDialog(mode: 'detail'): void {

    const dialogRef = this.dialog.open(DiscountDialogComponent, {
      data: { mode: mode, clientId: this.client._id }
    });

    dialogRef.afterClosed().subscribe(item => {
      console.log('O modal foi fechado', item);
      this.discount = item as Discount;
      console.log(this.discount);
      this.calculateTotalPrice();
    });
  }

  showImage(imagePath: string | undefined): void {
    if (imagePath) {
      const imageUrl = `http://localhost:3000/public/images/${imagePath}`;
      window.open(imageUrl, '_blank');
    }
  }

  formatDate(date: string): string {
    return date.split('T')[0];
  }

  populateForm(): void {
    if (!this.reservation) return;

    this.reservationForm.patchValue({
      vaccinationImage: this.reservation.vaccination,
      petPhoto: this.reservation.petPhoto
    });
    this.vaccinationImageName = this.reservation.vaccination,
      this.petPhotoName = this.reservation.petPhoto

    this.reservationForm.patchValue({
      startDate: this.formatDate(this.reservation.startDate),
      endDate: this.formatDate(this.reservation.endDate),
      petName: this.reservation.petName,
      petCategory: this.reservation.petCategory,
      petBreed: this.reservation.petBreed,
      specialInstructions: this.reservation.specialInstructions,
      status: this.reservation.status,
    });

    this.isDangerousBreed = !!this.reservationForm.get('petBreed')?.value && !!this.reservation.vaccination;
    if (this.isDangerousBreed) {
      this.reservationForm.patchValue({
        isDangerous: 'true',
      });
    }

    this.profileService.getBedroom(this.reservation.bedroom).subscribe(bedroom => {
      this.bedroom = bedroom;
    });

    // Fetch client details
    this.profileService.getClientProfile(this.reservation.client).subscribe(client => {
      this.client = client;
    });

    // Fetch hotel details and check if the reservation's bedroom is in the hotel
    // Fetch hotel details
    if (this.reservation.hotel) {
      this.profileService.getHotel(this.reservation.hotel).subscribe(
        hotel => {
          this.hotel = hotel;
        },
        error => {
          console.error('Error fetching hotel details:', error);
          // Trate o erro de maneira apropriada, por exemplo, mostrando uma mensagem de erro para o usuário
        }
      );
    }
    this.profileService.getPackages().subscribe(allPackages => {
      if (this.reservation?.selectedBedroomPackages) {
        this.packages = allPackages.filter(pkg => this.reservation?.selectedBedroomPackages.includes(pkg._id));
      }
    });

    // Buscar todos os extras e filtrar os extras selecionados
    this.profileService.getExtras().subscribe(allExtras => {
      if (this.reservation?.extras) {
        this.extras = allExtras.filter(extra => this.reservation?.extras.includes(extra._id));
      }
    });
    // Fetch discount details
    if (this.reservation.discount) {
      this.profileService.getDiscount(this.reservation.discount).subscribe(
        discount => {
          this.discount = discount;
        },
        error => {
          console.error('Error fetching discount details:', error);
          // Trate o erro de maneira apropriada, por exemplo, mostrando uma mensagem de erro para o usuário
        }
      );
    }


    this.pricePerDay = this.reservation.pricePerDay;
    this.totalPrice = this.reservation.totalPrice;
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
    return isBasicFormValid;
  }

  proceedWithSave() {
    this.calculateTotalPrice();
    this.calculatePricePerDay();

    const formData = new FormData();
    const { startDate, endDate, petName, petCategory, petBreed, specialInstructions, status } = this.reservationForm.value;

    if (this.hotel) {
      const { street, country, city, postalCode } = this.hotel.address;

      formData.append('address[street]', street);
      formData.append('address[country]', country);
      formData.append('address[city]', city);
      formData.append('address[postalCode]', postalCode);
    }

    formData.append('startDate', startDate);
    formData.append('endDate', endDate);
    formData.append('petName', petName);
    formData.append('petCategory', petCategory);
    formData.append('petBreed', petBreed);
    formData.append('specialInstructions', specialInstructions);
    formData.append('client', this.client._id);
    formData.append('hotel', this.hotel._id);
    if (this.discount) {
      formData.append('discount', this.discount._id);
    }
    formData.append('status', status);

    if (this.bedroom) {
      formData.append('bedroom', this.bedroom._id);
    }

    formData.append('pricePerDay', this.pricePerDay.toString());

    if (this.extras) {
      this.extras.forEach((extra) => {
        formData.append('extras', extra._id);
      });
    }

    if (this.packages) {
      this.packages.forEach((pkg) => {
        formData.append('selectedBedroomPackages', pkg._id);
      });
    }

    formData.append('totalPrice', this.totalPrice.toString());
    if (this.vaccinationImageFile) {
      formData.append('vaccinationImage', this.vaccinationImageFile);
    }
    if (this.petPhotoFile) {
      formData.append('petPhoto', this.petPhotoFile);
    }

    this.profileService.createReservation(formData).subscribe(
      (res) => {
        console.log(res);
        this.router.navigate(['/home']);
      },
      (error) => {
        console.error(error);
      }
    );
  }
}