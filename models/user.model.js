const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    gender: { type: String, enum: ['male', 'female'], default: 'male' },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // В будущем пароли нужно будет хэшировать
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);