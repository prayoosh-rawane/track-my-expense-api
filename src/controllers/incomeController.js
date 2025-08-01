const Income = require('../models/Income');

exports.addIncome = async (req, res) => {
    try {
        const { userId, amount, date } = req.body;

        const isoDate = new Date(date);

        if (isNaN(isoDate.getTime())) {
            return res.status(400).json({ message: 'Invalid date format. Use YYYY-MM-DD.' });
        }
        const month = isoDate.getMonth() + 1;

        const income = new Income({
            userId,
            amount,
            month,      // store month as number (1-12)
            date: isoDate // store full date as Date object
        });

        const saved = await income.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getIncomeByUserAndMonth = async (req, res) => {
    try {
        const { userId, month } = req.query;

        if (!userId || !month) {
            return res.status(400).json({ message: 'userId and month are required' });
        }

        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const monthIndex = monthNames.findIndex(m => m.toLowerCase() === month.toLowerCase());
        if (monthIndex === -1) {
            return res.status(400).json({ message: 'Invalid month format. Use MMM (e.g., Jan, Feb).' });
        }
        const monthNumber = monthIndex + 1;

        const income = await Income.find({ userId, month: monthNumber });

        res.status(200).json(income);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getYearlyIncomeForUser = async (req, res) => {
    try {
        const { userId, year } = req.query;

        if (!userId || !year) {
            return res.status(400).json({ message: 'userId and year are required' });
        }

        // Find all income records for the user where the year of the date matches
        const startDate = new Date(`${year}-01-01T00:00:00.000Z`);
        const endDate = new Date(`${Number(year) + 1}-01-01T00:00:00.000Z`);

        const income = await Income.find({
            userId,
            date: {
                $gte: startDate,
                $lt: endDate
            }
        });

        res.status(200).json(income);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}