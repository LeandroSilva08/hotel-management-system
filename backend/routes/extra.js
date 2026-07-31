const express = require("express");
const router = express.Router();
const extraController = require("../controllers/Extra");
const { requireAuth } = require("../controllers/Auth");

router.get("/", requireAuth, extraController.listAll);
router.get("/:id", requireAuth, extraController.getById);
router.post("/create", requireAuth, extraController.create);
router.put("/edit/:id", requireAuth, extraController.update);



router.delete("/delete/:id", requireAuth, extraController.remove);

module.exports = router;
