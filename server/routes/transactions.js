const express = require('express');
const { body } = require('express-validator');
const {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getChartData,
} = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const { CATEGORIES } = require('../models/Transaction');

const router = express.Router();

// All routes are protected
router.use(protect);

const transactionValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }),
  body('amount').isNumeric().withMessage('Amount must be a number').custom((v) => v !== 0).withMessage('Amount cannot be zero'),
  body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense'),
  body('category').isIn(CATEGORIES).withMessage('Invalid category'),
  body('date').optional().isISO8601().withMessage('Invalid date format'),
  body('notes').optional().trim().isLength({ max: 300 }),
];

router.get('/', getTransactions);
router.get('/charts', getChartData);
router.post('/', transactionValidation, createTransaction);
router.put('/:id', transactionValidation, updateTransaction);
router.delete('/:id', deleteTransaction);

module.exports = router;
