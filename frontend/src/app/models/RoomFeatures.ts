export class RoomFeatures {
  _id!: string;
  hasHeating: boolean = true;
  features!: string[];

  constructor(features: string[], hasHeating: boolean = true) {
    if (features.length === 0) {
      throw new Error('Features are required.');
    }

    this.hasHeating = hasHeating;
    this.features = features;
  }
}
