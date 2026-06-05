const express = require('express');
const app = express();
const PORT = 3000; // Порт нашего сервера

// Позволяем серверу понимать JSON формат
app.use(express.json());

// Импортируем наши роуты
const userRoutes = require('./routes/user.route');
const catalogRoutes = require('./routes/catalog.route');
const productRoutes = require('./routes/product.route');
const cartRoutes = require('./routes/cart.route');

// Подключаем роуты к базовым адресам (добавляем префикс /api)
app.use('/api/user', userRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api/product', productRoutes);
app.use('/api/cart', cartRoutes);

// Базовый роут для проверки работы сервера
app.get('/', (req, res) => {
    res.send('API Сервер работает! Добро пожаловать.');
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер успешно запущен на порту ${PORT}`);
    console.log(`Доступные пути: http://localhost:${PORT}/api/...`);
});