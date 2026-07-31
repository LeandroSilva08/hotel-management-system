import { Address } from './Address';
import { Bedroom } from './Bedroom';
import { Extra } from './Extra';

export class Hotel {
  _id!: string;
  name!: string;
  address!: Address;
  bedrooms!: Bedroom[];
  extras!: Extra[];
  __v!: number;
  updatedAt!: Date;

  constructor(
    name: string,
    address: Address,
    extras: Extra[] = [],
    __v: number = 0,
    updatedAt?: Date
  ) {
    if (!name) {
      throw new Error('Hotel name is required.');
    }
    if (!address) {
      throw new Error('Address is required.');
    }

    this.name = name;
    this.address = address;
    this.extras = extras;
    this.__v = __v;
    this.updatedAt = updatedAt || new Date();
  }
}
