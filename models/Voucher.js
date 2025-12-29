const mongoose = require('mongoose');

const voucherSchema = new mongoose.Schema({
  voucherId: {
    type: String,
    required: true,
    unique: true
  },
  brand: {
    type: String,
    required: [true, 'Brand name is required']
  },
  value: {
    type: Number,
    required: [true, 'Voucher value is required'],
    min: [1, 'Value must be at least 1']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster lookups
voucherSchema.index({ voucherId: 1 }, { unique: true });
voucherSchema.index({ isActive: 1 });

module.exports = mongoose.model('Voucher', voucherSchema);