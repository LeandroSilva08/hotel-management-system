const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const discountSchema = new Schema({
  codigoDesconto: {
    type: String,
    required: true,
    unique: true
  },
  valorDesconto: {
    type: Number,
    required: true
  },
  used:{
    type: Boolean,
    default: false,
  }
});

module.exports = mongoose.model('Discount', discountSchema);
