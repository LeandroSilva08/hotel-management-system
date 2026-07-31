import { Package } from './Package';
import { RoomFeatures } from './RoomFeatures';

export class Bedroom {
  _id!: string;
  number!: number;
  type!: string;
  size!: number;
  pricePerNight!: number;
  active: boolean = true;
  packages: Package[] = [];
  features!: RoomFeatures;
  rentalCount!: number;
  createdAt!: Date;
  updatedAt!: Date;
  __v!: number;

  constructor(
    type: string,
    size: number,
    pricePerNight: number,
    packages: Package[] = [],
    features: RoomFeatures,
  ) {
    // Validação para garantir que os campos sejam preenchidos corretamente
    if (!["Standard","Deluxe", "Premium", "Luxury"].includes(type)) {
      throw new Error('Invalid bedroom type.');
    }
    if (size <= 0) {
      throw new Error('Size should be a positive number.');
    }
    if (pricePerNight <= 0) {
      throw new Error('Price per night should be a positive number.');
    }

    this.type = type;
    this.size = size;
    this.pricePerNight = pricePerNight;
    this.packages = packages;
    this.features = features;
  }
}
