const express = require('express');
const router = express.Router();
const { addExpense, getExpenses } = require('../controllers/expenseController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth(['fleet_owner', 'admin', 'driver']), addExpense);
router.get('/', auth(['fleet_owner', 'admin']), getExpenses);

module.exports = router;
