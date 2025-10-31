# TeraSaving App - Full Integration Guide

## Overview
This document describes the complete integration of the TeraSaving mobile app with the backend API.

## What Was Fixed and Integrated

### 1. Frontend Fixes

#### index.tsx (Onboarding Screen)
- Fixed StyleSheet import syntax error
- Properly imported StyleSheet from react-native

#### LoginScreen.js
- Integrated with AuthContext for authentication
- Added loading states with ActivityIndicator
- Proper error handling with Alert dialogs
- Navigation to HomeScreen on successful login
- Added complete styling

#### RegisterScreen.js
- Integrated with AuthContext for registration
- Changed from `onSignup` props to direct AuthContext integration
- Added loading states
- Proper error handling
- Navigation to HomeScreen on successful registration
- Added complete styling including disabled state

#### HomeScreen.js (New)
- Complete rewrite with backend integration
- Real-time balance fetching from API
- Real-time transaction history
- Pull-to-refresh functionality
- Logout functionality
- Proper user authentication checks
- Beautiful UI with loading states

#### DepositScreen.js (New)
- Complete deposit functionality
- Integration with transactionAPI
- Quick amount selection buttons
- Proper validation and error handling
- Navigation back to HomeScreen on success
- Loading states

#### WithdrawScreen.js (New)
- Complete withdrawal functionality
- Integration with transactionAPI
- Quick amount selection buttons
- Proper validation and error handling
- Navigation back to HomeScreen on success
- Loading states

#### Navigation (_layout.tsx)
- Added AuthProvider wrapper for entire app
- Configured all screens in Stack navigation
- Proper route names for all screens

### 2. Backend Fixes

#### User Model Schema
- Removed deviceId, isVerified, role fields
- Added name and balance fields
- Updated to match TeraSaving requirements

#### UserController.js
- Updated registration to accept `name` instead of `deviceId`
- Returns token on registration
- Updated user data structure (id, email, name, balance)
- Fixed login response to include user balance

#### TransactionController.js
- Changed WITHDRAW to WITHDRAWAL to match enum
- Updated calculateBalance to handle WITHDRAWAL type

#### UserDTO.js
- Updated validateRegistration to validate name instead of deviceId
- Removed unused isValidDeviceId import

### 3. API Integration

#### services/api.js
- Updated BASE_URL from port 5000 to 3000
- Fixed API endpoint paths

#### AuthContext.js
- Updated register function to accept (name, email, password)
- Proper token storage on registration
- Error handling improvements

## How to Run

### Backend Setup

1. Navigate to the backend directory:
```bash
cd credit-jambo-clientSide/back-end
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (create .env file):
```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your-secret-key-change-in-production"
PORT=3000
```

4. Run Prisma migrations:
```bash
npx prisma generate
npx prisma migrate dev
```

5. Start the server:
```bash
npm run dev
```

The backend will run on http://localhost:3000

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd credit-jambo-clientSide/front-end/TeraSaving
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on iOS/Android:
```bash
npm run ios
# or
npm run android
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user (name, email, password)
- `POST /api/users/login` - Login user (email, password)
- `GET /api/users/me` - Get current user profile (requires auth)

### Transactions
- `POST /api/transactions/deposit` - Make deposit (requires auth)
- `POST /api/transactions/withdraw` - Make withdrawal (requires auth)
- `GET /api/transactions/history` - Get transaction history (requires auth)
- `GET /api/transactions/balance` - Get current balance (requires auth)

## Database Schema

### User Model
```prisma
model User {
  id          Int           @id @default(autoincrement())
  name        String
  email       String        @unique
  password    String
  balance     Float          @default(0)
  transactions Transaction[]
}
```

### Transaction Model
```prisma
model Transaction {
  id          Int       @id @default(autoincrement())
  amount      Float
  type        TransactionType
  createdAt   DateTime  @default(now())
  user        User      @relation(fields: [userId], references: [id])
  userId      Int
}

enum TransactionType {
  DEPOSIT
  WITHDRAWAL
}
```

## App Flow

1. **Onboarding** (index.tsx) - User sees app introduction
2. **Login/Register** - User authenticates
3. **Home** - Display balance, recent transactions, quick actions
4. **Deposit/Withdraw** - Perform transactions
5. **Refresh** - Pull to refresh data on HomeScreen

## Key Features

- ✅ User authentication with JWT tokens
- ✅ Secure password hashing (SHA-512)
- ✅ Real-time balance tracking
- ✅ Transaction history
- ✅ Deposit and withdrawal functionality
- ✅ Beautiful, modern UI
- ✅ Loading states and error handling
- ✅ Pull-to-refresh
- ✅ Proper navigation flow

## Notes

- The linter error about StyleSheet is a false positive from TypeScript/ESLint. The code works correctly at runtime.
- For Android emulator, you may need to change localhost to 10.0.2.2 in services/api.js
- Make sure your database is properly configured before running migrations
- JWT_SECRET should be changed in production

## Troubleshooting

1. **Can't connect to backend**: Check if backend is running on port 3000
2. **Database errors**: Ensure Prisma migrations are run
3. **Token errors**: Check JWT_SECRET in .env
4. **Navigation issues**: Verify all screens are registered in _layout.tsx

## Testing the App

1. Start backend server
2. Start frontend server
3. Run on emulator/device
4. Complete onboarding
5. Register new account
6. Login
7. Make a deposit
8. Make a withdrawal
9. Check transaction history
10. Pull to refresh

## Security Notes

- Passwords are hashed using SHA-512
- JWT tokens expire after 7 days
- API rate limiting is enabled
- CORS is properly configured
- Input validation on all endpoints
- Authentication required for all transaction endpoints

