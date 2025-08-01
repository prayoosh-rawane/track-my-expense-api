const Expense = require('../models/Expense');

exports.addExpense = async (req, res) => {
    try {
        const { userId, title, amount, category, date } = req.body;
        const month = new Date(date).toISOString().slice(0, 7); // "YYYY-MM"
        const expense = new Expense({ userId, title, amount, category, date, month });
        const saved = await expense.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
