const Cart = require('../models/cart.model');

// Получение всех корзин (в будущем будем фильтровать по ID юзера)
exports.getCart = async (req, res) => {
    try {
        // .populate() автоматически подтягивает данные о товаре по его ID
        const carts = await Cart.find().populate('items.product');
        res.json(carts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Добавление в корзину (каркас)
exports.addToCart = async (req, res) => {
    try {
        // Логику добавления мы пропишем на следующих этапах
        res.json({ message: 'Товар успешно добавлен в корзину (тест)' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};