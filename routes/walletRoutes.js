const express = require('express');
const { body } = require('express-validator');
const { getWallet, addMoney, redeemMoney } = require('../controllers/walletController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

// Validation rules
const amountValidation = [
  body('amount')
    .isNumeric()
    .withMessage('Amount must be a number')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be greater than 0')
];

// All routes are protected
router.use(protect);

// Routes
router.get('/', getWallet);
router.post('/add-money', amountValidation, addMoney);
router.post('/redeem', amountValidation, redeemMoney);

module.exports = router;