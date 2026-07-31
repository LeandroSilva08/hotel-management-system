export class Extra {
  _id!: string;
  name!: string;
  description!: string;
  price!: number;
  __v!: number;

  constructor(
    name: string,
    description: string,
    price: number,
    __v: number = 0
  ) {
    if (!name) {
      throw new Error('Extra name is required.');
    }
    if (price <= 0) {
      throw new Error('Extra price must be greater than zero.');
    }

    this.name = name;
    this.description = description;
    this.price = price;
    this.__v = __v;
  }
}
