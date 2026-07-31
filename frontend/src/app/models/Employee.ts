export class Employee {
  _id!: string;
  username!: string;
  email!: string;
  password!: string;
  admin: boolean = false;
  active: boolean = true;
  createdAt!: Date;
  updatedAt!: Date;
  __v!: number;

  constructor(
    username: string,
    email: string,
    password: string,
  ) {
    if (!username) {
      throw new Error('Username is required.');
    }
    if (!email) {
      throw new Error('Email is required.');
    }
    if (!password) {
      throw new Error('Password is required.');
    }

    this.username = username;
    this.email = email;
    this.password = password;
  }
}
