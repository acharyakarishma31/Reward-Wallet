const mongoose = require('mongoose');
const Logger = require('../utils/logger');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    Logger.success(`MongoDB Connected: ${conn.connection.host}`);
    Logger.info(`Database: ${conn.connection.name}`);
  } catch (error) {
    Logger.error('MongoDB Connection Error', { error: error.message });
    process.exit(1);
  }
};

module.exports = connectDB;
