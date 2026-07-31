var express = require('express');
const employeeController = require('../controllers/Employee');
const clientscontroller = require('../controllers/Client');
const { requireAuth, requireAdmin } = require('../controllers/Auth');
var router = express.Router();

/* Employees */
router.get('/', requireAuth, employeeController.employees_get);
//router.get('/:id', requireAdmin, employeeController.get);
router.get('/profile/:id', requireAuth, employeeController.profile_get); // Nova rota para obter perfil do usuário logado
router.post('/profile/:id', requireAuth, employeeController.profile_update_post); // Nova rota para atualizar perfil do usuário logado
//router.post('/:id', requireAdmin, employeeController.edit_post);
router.post('/status/:id', requireAdmin, employeeController.status);

module.exports = router;
