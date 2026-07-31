const mongoose = require("mongoose");

const extraSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Extra name is required."],
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    required: [true, "Extra price is required."],
  },
},
{ timestamps: true }
);

const Extra = mongoose.model("Extra", extraSchema);

module.exports = Extra;
