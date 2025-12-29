const mongoose = require('mongoose');

const redeemedRewardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  voucherId: {
    type: String, 
    required: true
  },
  voucherValue: {
    type: Number,
    required: true
  },
  voucherBrand: {
    type: String,
    required: true
  },
  redeemedAt: {
    type: Date,
    default: Date.now
  }
});

// Indexes
redeemedRewardSchema.index({ userId: 1 });
redeemedRewardSchema.index({ userId: 1, redeemedAt: -1 });

module.exports = mongoose.model('RedeemedReward', redeemedRewardSchema);
