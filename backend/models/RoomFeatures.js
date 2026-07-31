const mongoose = require("mongoose");

const roomFeaturesSchema = new mongoose.Schema({
  hasHeating: {
    type: Boolean,
    default: true,
  },
  features: {
    type: [String], // Lista de características do quarto
    default: [],
    required: [true, "Features type is required."],
  },
},
{ timestamps: true }
);

const RoomFeatures = mongoose.model("RoomFeatures", roomFeaturesSchema);

module.exports = RoomFeatures;
