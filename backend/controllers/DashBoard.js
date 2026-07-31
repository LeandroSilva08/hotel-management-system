const mongoose = require("mongoose");
const Bedroom = require("../models/Bedroom");
const Client = require("../models/Client");
const Package = require("../models/Package");
const Reservation = require("../models/Reservation");
const Extra = require("../models/Extra");
const RoomFeatures = require("../models/RoomFeatures");
const Hotel = require("../models/Hotel"); 
let dashboardController = {};

/* List Reservations */
dashboardController.show = async (req, res) => {
  try {
    let bedrooms = await Bedroom.find({ active: true })
      .populate('packages')
      .populate('features')
      .exec();
      
    let clients = await Client.find().exec();
    let packages = await Package.find().exec();
    let extras = await Extra.find().exec();
    let roomFeatures = await RoomFeatures.find().exec();
    let hotel = await Hotel.findOne()
    .sort({ createdAt: -1 })
    .populate({
      path: 'bedrooms',
      populate: [
        { path: 'packages' },
        { path: 'features' }
      ]
    })
    .populate('extras')
    .exec();
    let reservations = await Reservation.find()
      .sort({ createdAt: -1 })
      .populate({
        path: 'bedroom',
        populate: [
          { path: 'packages' },
          { path: 'features' }
        ]
      })
      .populate('client')
      .populate('selectedBedroomPackages')
      .populate('extras')
      .exec();

    res.json({
      title: "Dashboard",
      reservations,
      clients,
      bedrooms,
      packages,
      extras,
      roomFeatures,
      hotel
    });
  } catch (err) {
    console.log("Error: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = dashboardController;
