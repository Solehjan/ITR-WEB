const User = require('../models/user.model');

// Получение всех пользователей
exports.getUser = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Регистрация (создание) пользователя
exports.registerUser = async (req, res) => {
    try {
        // req.body содержит данные, которые мы будем отправлять из Vue или Postman
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json(newUser); // 201 - статус "Создано"
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};