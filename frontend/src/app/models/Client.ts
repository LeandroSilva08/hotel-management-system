import { Address } from './Address';

export class Client {
  _id!: string;
  name!: string;
  email!: string;
  phone!: string;
  password!: string;
  address!: Address;
  active: boolean = true;
  createdAt!: Date;
  updatedAt!: Date;
  __v!: number;
  discounts: string[] = []; // Array de IDs de descontos
  reservations: string[] = []; // Array de IDs de reservas

  constructor(
    name: string,
    email: string,
    phone: string,
    password: string,
    address: Address
  ) {
    if (!name) {
      throw new Error('Name is required.');
    }
    if (!email) {
      throw new Error('Email is required.');
    }
    if (!phone) {
      throw new Error('Phone number is required.');
    }
    if (!password) {
      throw new Error('Password is required.');
    }
    if (!address) {
      throw new Error('Address is required.');
    }

    this.name = name;
    this.email = email;
    this.phone = phone;
    this.password = password;
    this.address = address;
  }
}
