const mongoose = require("mongoose");
const addressSchema = require("./Address");

const hotelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Hotel name is required."],
  },
  address: {
    type: addressSchema,
    required: [true, "Address is required."],
  },
  bedrooms: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bedroom",
    },
  ],
  extras: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Extra",
    },
  ],
},
{ timestamps: true }
);

const Hotel = mongoose.model("Hotel", hotelSchema);

module.exports = Hotel;
