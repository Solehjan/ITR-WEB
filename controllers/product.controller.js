const Product = require('../models/product.model');

// Получение одного товара по ID
exports.getProduct = async (req, res) => {
    try {
        // req.params.id берется из URL: /api/product/12345
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Товар не найден' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};