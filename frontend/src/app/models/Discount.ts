export class Discount {
    _id!: string;
    codigoDesconto!: string;
    valorDesconto!: number;
    used!: boolean;
  
    constructor(
      codigoDesconto: string,
      valorDesconto: number,
      used: boolean = false
    ) {
      if (!codigoDesconto) throw new Error('Discount code is required.');
      if (valorDesconto === undefined || valorDesconto === null) {
        throw new Error('Discount value is required.');
      }
  
      this.codigoDesconto = codigoDesconto;
      this.valorDesconto = valorDesconto;
      this.used = used;
    }
  }
  