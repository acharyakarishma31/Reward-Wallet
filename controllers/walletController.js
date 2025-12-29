const { validationResult } = require('express-validator');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');
const { AppError } = require('../middlewares/errorHandler');
const Logger = require('../utils/logger');


const getWallet = async (req, res, next) => {
  try {
    // Use let to allow reassignment if wallet does not exist
    let wallet = await Wallet.findOne({ userId: req.user._id });

    // Auto-create wallet if missing
    if (!wallet) {
      wallet = await Wallet.create({
        userId: req.user._id,
        balance: 0
      });

      Logger.info('Wallet auto-created', { userId: req.user._id });
    }

    // Get recent transactions
    const transactions = await Transaction.find({ userId: req.user._id })
      .sort({ timestamp: -1 })
      .limit(10);

    // Aggregate totals
    const totalCredit = await Transaction.aggregate([
      { $match: { userId: req.user._id, type: 'CREDIT' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const totalDebit = await Transaction.aggregate([
      { $match: { userId: req.user._id, type: 'DEBIT' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.json({
      success: true,
      data: {
        balance: wallet.balance,
        summary: {
          totalCredited: totalCredit[0]?.total || 0,
          totalDebited: totalDebit[0]?.total || 0,
          transactionCount: await Transaction.countDocuments({
            userId: req.user._id
          })
        },
        recentTransactions: transactions
      }
    });
  } catch (error) {
    next(error);
  }
};


const addMoney = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(new AppError(errors.array()[0].msg, 400));
    }

    const { amount } = req.body;

    if (amount <= 0) {
      return next(new AppError('Amount must be greater than 0', 400));
    }

    // Use let to allow reassignment if wallet does not exist
    let wallet = await Wallet.findOne({ userId: req.user._id });

    if (!wallet) {
      wallet = await Wallet.create({
        userId: req.user._id,
        balance: 0
      });
    }

    wallet.balance += amount;
    await wallet.save();

    const transaction = await Transaction.create({
      userId: req.user._id,
      type: 'CREDIT',
      amount,
      description: 'Money added to wallet',
      balanceAfter: wallet.balance
    });

    Logger.success('Money added to wallet', {
      userId: req.user._id,
      amount,
      newBalance: wallet.balance
    });

    res.json({
      success: true,
      message: 'Money added successfully',
      data: {
        balance: wallet.balance,
        transaction: {
          id: transaction._id,
          type: transaction.type,
          amount: transaction.amount,
          timestamp: transaction.timestamp,
          balanceAfter: transaction.balanceAfter
        }
      }
    });
  } catch (error) {
    next(error);
  }
};


const redeemMoney = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(new AppError(errors.array()[0].msg, 400));
    }

    const { amount } = req.body;

    if (amount <= 0) {
      return next(new AppError('Amount must be greater than 0', 400));
    }

    // Use let to allow reassignment if wallet does not exist
    let wallet = await Wallet.findOne({ userId: req.user._id });

    if (!wallet) {
      wallet = await Wallet.create({
        userId: req.user._id,
        balance: 0
      });
    }

    if (wallet.balance < amount) {
      return next(new AppError('Insufficient Balance', 400));
    }

    wallet.balance -= amount;
    await wallet.save();

    const transaction = await Transaction.create({
      userId: req.user._id,
      type: 'DEBIT',
      amount,
      description: 'Money redeemed from wallet',
      balanceAfter: wallet.balance
    });

    Logger.success('Money redeemed from wallet', {
      userId: req.user._id,
      amount,
      newBalance: wallet.balance
    });

    res.json({
      success: true,
      message: 'Money redeemed successfully',
      data: {
        balance: wallet.balance,
        transaction: {
          id: transaction._id,
          type: transaction.type,
          amount: transaction.amount,
          timestamp: transaction.timestamp,
          balanceAfter: transaction.balanceAfter
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWallet,
  addMoney,
  redeemMoney
};
