var express = require('express');
const clientscontroller = require('../controllers/Client');
const { requireAuth } = require('../controllers/Auth');
var router = express.Router();


/* Clients */
router.get('/', requireAuth, clientscontroller.clients_get);
router.get('/profile/:id', requireAuth, clientscontroller.client_get);
//router.post('/create/clients', requireAuth, clientscontroller.create_post);
router.post('profile/:id', requireAuth, clientscontroller.update_post);
router.post('/status/:id', requireAuth, clientscontroller.status);
router.get('/calculateStats/:id', requireAuth, clientscontroller.calculateStats);

module.exports = router;