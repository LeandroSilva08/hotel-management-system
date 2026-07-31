export class Package {
  _id!: string;
  name!: string;
  description!: string;
  price!: number;
  type!: string;
  rentalCount!: number;
  __v!: number;
  updatedAt!: Date;

  constructor(
    name: string,
    description: string,
    price: number,
    type: string,

  ) {
    const validTypes = ["deluxe", "premium", "standard", "basic", "luxury"];
    if (!name) {
      throw new Error('Package name is required.');
    }
    if (!price) {
      throw new Error('Package price is required.');
    }
    if (!type || !validTypes.includes(type)) {
      throw new Error('Package type is required and must be one of deluxe, premium, standard, basic, luxury.');
    }

    this.name = name;
    this.description = description;
    this.price = price;
    this.type = type;
  }
}
