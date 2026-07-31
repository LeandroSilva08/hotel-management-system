const express = require('express');
const router = express.Router();
const packageController = require('../controllers/Package');
const { requireAuth } = require("../controllers/Auth");

// Rota para listar todos os pacotes
router.get('/', requireAuth, packageController.listAll);
router.get('/:id', requireAuth, packageController.getById);
router.post('/create', requireAuth, packageController.create);
router.put('/edit/:id', requireAuth, packageController.update);




router.delete('/delete/:id', requireAuth, packageController.remove);

module.exports = router;
