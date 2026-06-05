const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');

// :id означает, что сюда можно передать любой номер, например /product/123
router.get('/:id', productController.getProduct);

module.exports = router;