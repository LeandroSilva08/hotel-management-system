const express = require('express');
const router = express.Router();
const roomFeaturesController = require('../controllers/RoomFeatures');
const { requireAuth } = require("../controllers/Auth");

router.get('/', requireAuth, roomFeaturesController.listAll);
router.get('/:id', requireAuth, roomFeaturesController.getById);
router.post('/create', requireAuth, roomFeaturesController.create);
router.put('/edit/:id', requireAuth, roomFeaturesController.update);



router.delete('/delete/:id', requireAuth, roomFeaturesController.remove);

module.exports = router;
