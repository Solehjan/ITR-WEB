exports.getCart = (req, res) => {
    res.send('Endpoint: Получение корзины (Cart)');
};

exports.addToCart = (req, res) => {
    res.send('Endpoint: Добавление товара в корзину (Cart Add)');
};