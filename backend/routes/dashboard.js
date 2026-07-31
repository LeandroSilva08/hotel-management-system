var express = require("express");
const dashboardController = require("../controllers/DashBoard");
const { requireAuth } = require("../controllers/Auth");
var router = express.Router();

router.get("/", requireAuth, dashboardController.show);

module.exports = router;
