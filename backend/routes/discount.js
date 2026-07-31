var express = require("express");
var router = express.Router();
const discountController = require("../controllers/Discount");
const { requireAuth } = require("../controllers/Auth");

router.get("/:id", requireAuth, discountController.getDiscount);
router.post("/:id/markAsUsed", requireAuth, discountController.markDiscountAsUsed);
router.get("/discounts/:clientId" ,requireAuth, discountController.getClientDiscounts);

module.exports = router;