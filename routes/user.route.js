const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

router.get('/', userController.getUser);
router.post('/registration', userController.registerUser);

module.exports = router;