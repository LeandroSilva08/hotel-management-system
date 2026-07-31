const express = require("express");
const router = express.Router();
const { requireAuth } = require("../controllers/Auth");
const bedroomController = require("../controllers/Bedroom");

router.get("/", requireAuth, bedroomController.list);
router.get("/:id", requireAuth, bedroomController.view);
router.put("/edit/:id", requireAuth, bedroomController.update);
router.post('/status/:id', requireAuth, bedroomController.status);
router.post("/:hotelId/create", requireAuth, bedroomController.create);
router.delete('/:id/package/:packageId/delete', requireAuth, bedroomController.deletePackage);
router.delete('/:id/feature/:featureId/delete', requireAuth, bedroomController.deleteFeature);

router.delete("/delete/:id", requireAuth, bedroomController.delete);
router.post("/filter", requireAuth, bedroomController.list_filter);

router.post('/:id/package/:packageId/add', requireAuth, bedroomController.addPackage);
router.post('/:id/features/add', requireAuth, bedroomController.addFeatures);


module.exports = router;
