const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const AutoIncrement = require('mongoose-sequence')(mongoose);



// Crie um esquema para o seu modelo Bedroom
const bedroomSchema = new Schema(
  {
    number: {
      type: Number,
      unique: true, // Garante que cada número seja único
      sequence: { type: String, default: 'bedroom_sequence' },
    },
    type: {
      type: String,
      required: [true, "Type is required."],
      enum: ["Standard","Deluxe", "Premium", "Luxury"], // Exemplos de tipos de quartos
    },
    size: {
      type: Number,
      validate: {
        validator: function(v) {
          return v > 0;
        },
        message: 'Size should be a positive number.',
      },
    },
    pricePerNight: {
      type: Number,
      required: [true, "Price per night is required."],
    },
    active: {
      type: Boolean,
      default: true,
    },
    packages: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Package",
      },
    ],
    features: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RoomFeatures",
    },
    rentalCount: { type: Number, default: 0 },
  },
  { timestamps: true } // Inclui timestamps para createdAt e updatedAt
);

// Plugin para gerar sequências automáticas no campo 'number'
bedroomSchema.plugin(AutoIncrement, { inc_field: 'number' });

// Validação para o campo 'type'
bedroomSchema.path('type').validate(function (value) {
  return ["Standard", "Deluxe", "Premium", "Luxury"].includes(value);
}, 'Invalid bedroom type.');

// Crie o modelo Bedroom
const Bedroom = mongoose.model("Bedroom", bedroomSchema);

module.exports = Bedroom;
