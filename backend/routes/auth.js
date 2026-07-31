const express = require('express');
const router = express.Router();
const { authController, doubleLoginPrevention, requireAuth, requireAdmin } = require('../controllers/Auth');

router.post('/login/employee', doubleLoginPrevention, authController.loginEmployee);
router.get('/logout/employee', authController.logoutEmployee);
router.post('/register/employee', doubleLoginPrevention, authController.registerEmployee);
router.post('/register/employee/loggedIn', requireAdmin, authController.registerEmployeeWhileLoggedIn);

router.post('/login/client', doubleLoginPrevention, authController.loginClient);
router.get('/logout/client', authController.logoutClient);
router.post('/register/client', doubleLoginPrevention, authController.registerClient);
router.post('/register/client/staff', requireAuth, authController.registerClientAdmin);

module.exports = router;
