const express = require("express");
const router = express.Router();
const reservationController = require("../controllers/Reservation");
const { requireAuth} = require('../controllers/Auth');
const discountController = require("../controllers/Discount");

router.get("/",requireAuth, reservationController.list, reservationController.startDateequalsAtualDate);
router.get("/perClient/:id",requireAuth, reservationController.listperClient);
router.get("/:id",requireAuth, reservationController.getReservation);
router.get("/:id/SimpleReservation",requireAuth, reservationController.getSimpleReservation);
router.put('/:id/confirm',requireAuth, reservationController.markAsConfirmed);
router.put('/:id/cancel',requireAuth, reservationController.markAsCanceled);
router.put('/:id/markAsPaid',requireAuth, reservationController.markAsPaid, discountController.createAutomaticDiscount);
router.post('/checkAvailableBedrooms/:id',requireAuth, reservationController.checkAvailableBedrooms);
router.post('/checkAvailableBedroomsExcludingReservation/:id/:reservationId',requireAuth, reservationController.checkAvailableBedroomsExcludingReservation);
router.post('/validateTimeInterval',requireAuth, reservationController.validateTimeInterval);
router.post('/create', requireAuth, reservationController.createReservation);
router.post('/client/create', requireAuth, reservationController.ClientcreateReservation);
router.put('/:id/update', reservationController.updateReservation);
/*
router.get("/filter", reservationController.list_filter);
router.post("/create", reservationController.create);
router.put("/:id", reservationController.update);
*/
module.exports = router;
