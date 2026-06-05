const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    desc: { type: String, required: true },
    price: { type: Number, required: true },
    collectionName: { type: String, default: 'NEW ARRIVALS' },
    color: { type: String },
    size: { type: String },
    image: { type: String } // Сюда можно будет сохранять ссылку на картинку
});

module.exports = mongoose.model('Product', productSchema);