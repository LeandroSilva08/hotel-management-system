import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Bedroom } from '../../../../models/Bedroom';
import { Client } from '../../../../models/Client';
import { Discount } from '../../../../models/Discount';
import { Extra } from '../../../../models/Extra';
import { Hotel } from '../../../../models/Hotel';
import { Package } from '../../../../models/Package';
import { Reservation } from '../../../../models/Reservation';
import { RestAPIService } from '../../../../services/rest/rest-api.service';
import { BedroomDialogComponent } from '../bedroom-dialog/bedroom-dialog.component';
import { ClientDialogComponent } from '../client-dialog/client-dialog.component';
import { DiscountDialogComponent } from '../discount-dialog/discount-dialog.component';
import { ExtraDialogComponent } from '../extra-dialog/extra-dialog.component';
import { HotelDialogComponent } from '../hotel-dialog/hotel-dialog.component';
import { PackageDialogComponent } from '../package-dialog/package-dialog.component';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatOption } from '@angular/material/core';
import { MatError } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';

@Component({
  selector: 'app-view',
  standalone: true,
  imports: [CommonModule, FormsModule, MatInputModule, MatButtonModule, ReactiveFormsModule, RouterLink, MatOption, MatSelect, MatError, MatIconModule],
  templateUrl: './view.component.html',
  styleUrl: './view.component.css'
})
export class ViewComponent {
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
    });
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
            this.populateForm();
          },
          (error: any) => {
            console.log('Error loading profile:', error);
          }
        );
      } else {
        console.log('User ID not found in route parameters');
      }
    });
  }
  get isDangerousText(): string {
    return this.reservationForm.get('isDangerous')?.value === 'true' ? 'Sim' : 'Não';
  }

  openClientDialog(mode: 'list'): void {

    this.dialog.open(ClientDialogComponent, {
      data: { client: this.client, mode: mode }
    });
  }

  openHotelDialog(mode: 'list'): void {

    this.dialog.open(HotelDialogComponent, {
      data: { hotel: this.hotel, mode: mode }
    });
  }

  openExtraDialog(mode: 'list'): void {
     this.dialog.open(ExtraDialogComponent, {
      data: { extras: this.extras, mode: mode}
    });
  }

  openBedroomDialog(mode: 'list'): void {
    this.dialog.open(BedroomDialogComponent, {
      data: { bedroom: this.bedroom, mode: mode}
    });
  }

  openSelectedPackagesDialog(mode: 'list'): void {
    this.dialog.open(PackageDialogComponent, {
      data: { packages: this.packages, mode: mode}
    });
  }
  openDiscountDialog(mode: 'list'): void {
    this.dialog.open(DiscountDialogComponent, {
      data: { discounts: this.client.discounts, mode: mode }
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

}