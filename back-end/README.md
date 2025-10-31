# Tera Savings App - Backend API

A Node.js + Express backend with Prisma for the Tera Savings App. This API provides user authentication, transaction management, and balance tracking.

## Features

- ✅ User registration with email, password (SHA-512 hashed), and device ID
- ✅ JWT authentication for secure login
- ✅ Deposit and withdraw endpoints
- ✅ Transaction history with pagination
- ✅ Balance calculation
- ✅ Input validation middleware
- ✅ Rate limiting and security headers
- ✅ PostgreSQL database via Prisma ORM

## Tech Stack

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT (jsonwebtoken)
- SHA-512 password hashing
- Helmet (security)
- Express Rate Limit
- CORS

## Project Structure

```
back-end/
├── server.js                    # Main server file
├── prisma/
│   └── schema.prisma           # Database schema
├── src/
│   ├── controllers/            # Business logic
│   │   ├── userController.js
│   │   └── transactionController.js
│   ├── routes/                 # API routes
│   │   ├── userRoutes.js
│   │   └── transactionRoutes.js
│   ├── middlewares/            # Middleware functions
│   │   ├── auth.js
│   │   └── validation.js
│   ├── utils/                  # Utility functions
│   │   ├── hash.js
│   │   ├── jwt.js
│   │   ├── prisma.js
│   │   └── validators.js
│   └── dtos/                   # Data Transfer Objects
│       ├── userDTO.js
│       └── transactionDTO.js
├── package.json
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/tera_savings_db?schema=public"

# Server
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
```

### 3. Set up PostgreSQL Database

1. Create a PostgreSQL database
2. Update the `DATABASE_URL` in your `.env` file
3. Run Prisma migrations:

```bash
npm run prisma:migrate
```

This will create the database tables.

### 4. Generate Prisma Client

```bash
npm run prisma:generate
```

### 5. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### User Endpoints

#### Register User
```
POST /api/users/register
Body:
{
  "email": "user@example.com",
  "password": "password123",
  "deviceId": "unique-device-id-12345"
}
```

#### Login
```
POST /api/users/login
Body:
{
  "email": "user@example.com",
  "password": "password123"
}
Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt-token-here",
    "user": {
      "id": 1,
      "email": "user@example.com",
      "isVerified": false
    }
  }
}
```

#### Get Current User Profile
```
GET /api/users/me
Headers:
  Authorization: Bearer <token>
```

### Transaction Endpoints

All transaction endpoints require authentication.

#### Deposit Money
```
POST /api/transactions/deposit
Headers:
  Authorization: Bearer <token>
Body:
{
  "amount": 1000.50
}
```

#### Withdraw Money
```
POST /api/transactions/withdraw
Headers:
  Authorization: Bearer <token>
Body:
{
  "amount": 500.00
}
```

#### Get Transaction History
```
GET /api/transactions/history?page=1&limit=10
Headers:
  Authorization: Bearer <token>
```

#### Get Balance
```
GET /api/transactions/balance
Headers:
  Authorization: Bearer <token>
Response:
{
  "success": true,
  "data": {
    "balance": 1500.50
  }
}
```

### Health Check
```
GET /health
```

## Database Schema

### User Model
- `id` (Int, Primary Key)
- `email` (String, Unique)
- `password` (String, Hashed with SHA-512)
- `role` (Enum: CLIENT | ADMIN)
- `isVerified` (Boolean)
- `deviceId` (String, Optional)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Transaction Model
- `id` (Int, Primary Key)
- `userId` (Int, Foreign Key)
- `type` (Enum: DEPOSIT | WITHDRAW)
- `amount` (Float)
- `createdAt` (DateTime)

## Security Features

- Password hashing with SHA-512
- JWT-based authentication
- Rate limiting (100 requests per 15 minutes per IP)
- Helmet.js for security headers
- CORS enabled
- Input validation on all endpoints

## Development Scripts

```bash
npm start              # Start server
npm run dev            # Start with nodemon
npm run prisma:generate    # Generate Prisma client
npm run prisma:migrate     # Run migrations
npm run prisma:studio      # Open Prisma Studio
```

## Notes

- Passwords are hashed using SHA-512 algorithm
- JWT tokens expire after 7 days by default
- Transaction amounts are validated and must be positive
- Balance is calculated dynamically from transaction history
- Withdrawal requires sufficient balance

