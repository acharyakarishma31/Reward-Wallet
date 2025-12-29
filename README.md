# Wallet & Rewards Management System

A comprehensive backend system built with Node.js, Express, and MongoDB for managing user wallets and reward redemptions.

## Quick Start

### 1. Install Dependencies
```bash
npm install
npm install express mongoose bcryptjs jsonwebtoken dotenv express-validator
npm install --save-dev nodemon
```

### 2. Setup Environment
Create a `.env` file:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/wallet_rewards_db
JWT_SECRET=zpn4DLIz+LCElea/kN/JwxV4PFihJjtkZPpo
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Initialize Database
```bash
node scripts/setupDatabase.js
```

### 4. Start Server
```bash
npm start
```

## API Endpoints

### Authentication
- POST /api/auth/signup - Register new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get profile (Protected)

### Wallet
-GET /api/wallet - Get wallet details (Protected)
- POST /api/wallet/add-money - Add money (Protected)
- POST /api/wallet/redeem - Redeem money (Protected)

### Rewards
- GET /api/rewards/vouchers - Get all vouchers (Protected)
- POST /api/rewards/redeem/voucherId - Redeem voucher (Protected)
- GET /api/rewards/history - Get redemption history (Protected)

## Features

JWT Authentication
Password Hashing
Input Validation
MongoDB Indexing
Custom Logging
Error Handling
Transaction Tracking
Balance Validation

## Project Structure

wallet-rewards-backend/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── walletController.js
│   └── rewardsController.js
├── middlewares/
│   ├── auth.js
│   ├── errorHandler.js
│   └── requestLogger.js
├── models/
│   ├── User.js
│   ├── Wallet.js
│   ├── Transaction.js
│   ├── Voucher.js
│   └── RedeemedReward.js
├── routes/
│   ├── authRoutes.js
│   ├── walletRoutes.js
│   └── rewardsRoutes.js
├── scripts/
│   └── setupDatabase.js
├── utils/
│   └── logger.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md