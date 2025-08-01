const mongoose = require('mongoose');

const incomeSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    amount: { type: Number, required: true },
    month: { type: Number, required: true }, // e.g., "2025-08"
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Income', incomeSchema);
