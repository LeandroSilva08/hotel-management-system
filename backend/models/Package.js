const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Package name is required."],
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: [true, "Package price is required."],
  },
  type: {
    type: String,
    required: [true, "Package type is required."],
    enum: ["deluxe", "premium", "standard", "basic", "luxury"],
  },
  rentalCount: { type: Number, default: 0 },
},{ timestamps: true }
);

const Package = mongoose.model("Package", packageSchema);

module.exports = Package;
