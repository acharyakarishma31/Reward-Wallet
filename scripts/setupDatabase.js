require('dotenv').config();
const mongoose = require('mongoose');
const Voucher = require('../models/Voucher');
const Logger = require('../utils/logger');

const vouchers = [
  { voucherId: 'AMAZON200', brand: 'Amazon', value: 200, isActive: true },
  { voucherId: 'ZOMATO100', brand: 'Zomato', value: 100, isActive: true },
  { voucherId: 'FLIPKART300', brand: 'Flipkart', value: 300, isActive: true },
  { voucherId: 'MYNTRA250', brand: 'Myntra', value: 250, isActive: true },
  { voucherId: 'SWIGGY150', brand: 'Swiggy', value: 150, isActive: true }
];

const setupDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    Logger.success('Connected to MongoDB');

   
    await Voucher.deleteMany({});
    Logger.info('Cleared existing vouchers');

    await Voucher.insertMany(vouchers);
    Logger.success(`Inserted ${vouchers.length} vouchers`);

    Logger.info('\n=== DATABASE INDEXES ===\n');
    const collections = ['users', 'wallets', 'transactions', 'vouchers', 'redeemedrewards'];

    for (const collectionName of collections) {
      try {
        const collection = mongoose.connection.collection(collectionName);
        const indexes = await collection.indexes();
        Logger.info(`\n${collectionName.toUpperCase()} Indexes:`);
        console.log(JSON.stringify(indexes, null, 2));
      } catch (err) {
        Logger.warn(`Collection ${collectionName} may not exist yet`);
      }
    }

    Logger.success('\n Database setup completed successfully!');
    process.exit(0);
  } catch (error) {
    Logger.error('Database setup failed', { error: error.message });
    process.exit(1);
  }
};

setupDatabase();
