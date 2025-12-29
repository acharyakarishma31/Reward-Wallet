const express = require('express');
const { getVouchers, redeemVoucher, getRewardHistory } = require('../controllers/rewardsController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

// All routes are protected
router.use(protect);

// Routes
router.get('/vouchers', getVouchers);
router.post('/redeem/:voucherId', redeemVoucher);
router.get('/history', getRewardHistory);

module.exports = router;