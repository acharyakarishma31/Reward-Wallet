const Voucher = require('../models/Voucher');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');
const RedeemedReward = require('../models/RedeemedReward');
const { AppError } = require('../middlewares/errorHandler');
const Logger = require('../utils/logger');


const getVouchers = async (req, res, next) => {
  try {
    const vouchers = await Voucher.find({ isActive: true }).sort({ value: 1 });

    res.json({
      success: true,
      count: vouchers.length,
      data: vouchers
    });
  } catch (error) {
    next(error);
  }
};


const redeemVoucher = async (req, res, next) => {
  try {
    const { voucherId } = req.params;

    const voucher = await Voucher.findOne({ voucherId });

    if (!voucher) {
      return next(new AppError('Voucher not found', 404));
    }

    if (!voucher.isActive) {
      return next(new AppError('Voucher is not active', 400));
    }

    // Find user's wallet
    const wallet = await Wallet.findOne({ userId: req.user._id });
    if (!wallet) {
      return next(new AppError('Wallet not found', 404));
    }

    // Check balance
    if (wallet.balance < voucher.value) {
      return next(new AppError(
        `Insufficient Balance. Required: ₹${voucher.value}, Available: ₹${wallet.balance}`,
        400
      ));
    }

    // Deduct balance
    wallet.balance -= voucher.value;
    await wallet.save();

    // Create transaction
    const transaction = await Transaction.create({
      userId: req.user._id,
      type: 'DEBIT',
      amount: voucher.value,
      description: `Voucher redeemed: ${voucher.brand} ₹${voucher.value}`,
      balanceAfter: wallet.balance
    });

    // Record redeemed reward
    const redeemedReward = await RedeemedReward.create({
      userId: req.user._id,
      voucherId: voucher.voucherId, // string, not ObjectId
      voucherValue: voucher.value,
      voucherBrand: voucher.brand
    });

    Logger.success('Voucher redeemed', { 
      userId: req.user._id, 
      voucherBrand: voucher.brand,
      voucherValue: voucher.value,
      remainingBalance: wallet.balance
    });

    res.json({
      success: true,
      message: 'Voucher redeemed successfully',
      data: {
        voucher: {
          brand: voucher.brand,
          value: voucher.value
        },
        redeemedAt: redeemedReward.redeemedAt,
        remainingBalance: wallet.balance,
        transaction: {
          id: transaction._id,
          amount: transaction.amount,
          balanceAfter: transaction.balanceAfter
        }
      }
    });
  } catch (error) {
    next(error);
  }
};


const getRewardHistory = async (req, res, next) => {
  try {
    const rewardsRaw = await RedeemedReward.find({ userId: req.user._id }).sort({ redeemedAt: -1 });

    // Include voucher details
    const rewards = await Promise.all(rewardsRaw.map(async (r) => {
      const voucher = await Voucher.findOne({ voucherId: r.voucherId });
      return {
        ...r.toObject(),
        voucher: voucher ? { brand: voucher.brand, value: voucher.value } : null
      };
    }));

    res.json({
      success: true,
      count: rewards.length,
      data: rewards
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getVouchers, redeemVoucher, getRewardHistory };
