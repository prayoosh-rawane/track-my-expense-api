const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String },
    date: { type: Date, default: Date.now },
    month: { type: String } // e.g., "2025-08"
});

module.exports = mongoose.model('Expense', expenseSchema);
