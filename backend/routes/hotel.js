const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/Hotel');
const { requireAuth, requireAdmin } = require('../controllers/Auth');

router.get('/',requireAuth, hotelController.getAllHotels);
router.get('/:id', requireAuth, hotelController.getHotel);
router.post('/create', requireAdmin, hotelController.createHotel);
router.put('/:id', requireAuth, hotelController.updateHotel);
router.delete('/:id/deleteExtra/:extraid',requireAuth, hotelController.deleteExtra);


router.get('/:id/bedrooms', requireAuth, hotelController.listBedrooms);
router.get('/:id/extras', requireAuth, hotelController.listExtras);
router.post('/:id/addExtra/:extraid',requireAuth, hotelController.addExtra);
module.exports = router;
