const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const addressSchema = require("./Address");

// Schema for reservation
const reservationSchema = new Schema(
  {
    address: {
      type: addressSchema,
      required: [true, "Address is required."],
    },
    hotel: {
      type: Schema.Types.ObjectId,
      ref: "Hotel",
      required: true,
    },
    client: {
      type: Schema.Types.ObjectId,
      ref: "Client",
      required: true,
    },
    bedroom: {
      type: Schema.Types.ObjectId,
      ref: "Bedroom",
      required: true,
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required."],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required."],
    },
    petName: {
      type: String,
      required: [true, "Pet name is required."],
    },
    petCategory: {
      type: String,
      required: [true, "Pet category is required."],
    },
    petBreed: {
      type: String,
      default: "",
    },
    petPhoto: {
      type: String,
      required: [true, "Pet Photo is required."],
    },
    vaccination: {
        type: String,
        default: "",
    },
    specialInstructions: {
      type: String,
      default: "",
    },
    pricePerDay: {
      type: Number,
      required: [true, "Price per day is required."],
    },
    extras: [
      {
        type: Schema.Types.ObjectId,
        ref: "Extra",
      },
    ],
    totalPrice: {
      type: Number,
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Paid", "Canceled"],
      default: "Pending",
    },
    selectedBedroomPackages: [
      { type: Schema.Types.ObjectId,
        ref: 'Package' 
      }
    ],
    discount: {
      type: Schema.Types.ObjectId,
      ref: 'Discount'
    }
  },
  { timestamps: true }
);

const Reservation = mongoose.model("Reservation", reservationSchema);
module.exports = Reservation;
