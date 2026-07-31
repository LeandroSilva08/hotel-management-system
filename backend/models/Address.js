const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const addressSchema = new Schema({
  country: {
    type: String,
    required: [true, "Country is required."],
  },
  city: {
    type: String,
    required: [true, "City is required."],
  },
  street: {
    type: String,
    required: [true, "Street is required."],
  },
  postalCode: {
    type: String,
    required: [true, "Postal code is required."],
  },
},{ _id: false });

// Validações para o esquema Address
addressSchema.path('country').validate(function (value) {
  return /^[a-zA-Z\s]*$/.test(value);
}, 'Country name should contain only letters.');

addressSchema.path('city').validate(function (value) {
  return /^[a-zA-Z\s]*$/.test(value);
}, 'City name should contain only letters.');

addressSchema.path('postalCode').validate(function (value) {
  return /^\d{4}-\d{3}$/.test(value);
}, 'Postal code should be in the format XXXX-XXX.');

// Não exporte o modelo Address, apenas o esquema
module.exports = addressSchema;
