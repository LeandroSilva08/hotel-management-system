import { Address } from "./Address";
import { Bedroom } from "./Bedroom";
import { Client } from "./Client";
import { Discount } from "./Discount";
import { Extra } from "./Extra";
import { Package } from "./Package";


export class Reservation {
  _id!: string;
  address!: Address;
  client!: string; // ID reference
  hotel!: string;
  bedroom!: string; // ID reference
  startDate!: string;
  endDate!: string;
  petName!: string;
  petCategory!: string;
  petBreed!: string;
  petPhoto!: string;
  vaccination!: string;
  specialInstructions!: string;
  pricePerDay!: number;
  extras!: string[]; // Array of ID references
  totalPrice!: number;
  status!: 'Pending' | 'Confirmed' | 'Paid' | 'Cancelled';
  selectedBedroomPackages!: string[]; // Array of ID references
  discount!: string; // Array of ID references
  createdAt!: Date;
  updatedAt!: Date;
  __v!: number;

  constructor(
    address: Address,
    client: string,
    hotel: string,
    bedroom: string,
    startDate: string,
    endDate: string,
    petName: string,
    petCategory: string,
    petBreed: string = '',
    specialInstructions: string = '',
    pricePerDay: number,
    extras: string[] = [], // Array of ID references
    totalPrice: number = 0,
    selectedBedroomPackages: string[] = [],
    discount: string,
  ) {
    if (!address) throw new Error('Address is required.');
    if (!client) throw new Error('Client is required.');
    if (!hotel) throw new Error('Hotel is required.');
    if (!bedroom) throw new Error('Bedroom is required.');
    if (!startDate) throw new Error('Start date is required.');
    if (!endDate) throw new Error('End date is required.');
    if (!petName) throw new Error('Pet name is required.');
    if (!petCategory) throw new Error('Pet category is required.');
    if (!pricePerDay) throw new Error('Price per day is required.');

    this.address = address;
    this.hotel = hotel;
    this.client = client;
    this.bedroom = bedroom;
    this.startDate = startDate;
    this.endDate = endDate;
    this.petName = petName;
    this.petCategory = petCategory;
    this.petBreed = petBreed;
    this.specialInstructions = specialInstructions;
    this.pricePerDay = pricePerDay;
    this.extras = extras;
    this.totalPrice = totalPrice;
    this.selectedBedroomPackages = selectedBedroomPackages;
    this.discount = discount;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.__v = 0;
  }
}
