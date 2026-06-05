const mongoose = require('mongoose');

const catalogSchema = new mongoose.Schema({
    name: { type: String, required: true }, // Например: "FOR WOMEN"
    subtitle: { type: String },             // Например: "30% OFF"
    discount: { type: Number, default: 0 }
});

module.exports = mongoose.model('Catalog', catalogSchema);