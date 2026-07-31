export class Address {
    country!: string;
    city!: string;
    street!: string;
    postalCode!: string;
  
    constructor(country: string, city: string, street: string, postalCode: string) {
      // Validação para garantir que os campos sejam preenchidos corretamente
      if (!/^[a-zA-Z\s]*$/.test(country)) {
        throw new Error('Country name should contain only letters.');
      }
      if (!/^[a-zA-Z\s]*$/.test(city)) {
        throw new Error('City name should contain only letters.');
      }
      if (!/^\d{4}-\d{3}$/.test(postalCode)) {
        throw new Error('Postal code should be in the format XXXX-XXX.');
      }
  
      this.country = country;
      this.city = city;
      this.street = street;
      this.postalCode = postalCode;
    }
  }
  