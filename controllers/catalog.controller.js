const Product = require('../models/product.model');

// Получение всех товаров для каталога
exports.getCatalog = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};