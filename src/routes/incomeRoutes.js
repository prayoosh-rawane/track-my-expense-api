const express = require('express');
const router = express.Router();
const { addIncome, getIncomeByUserAndMonth, getYearlyIncomeForUser } = require('../controllers/incomeController');

router.post('/add-income', addIncome);

router.get('/', getIncomeByUserAndMonth);
router.get('/yearly-income', getYearlyIncomeForUser)

module.exports = router;
