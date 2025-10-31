const prisma = require('../utils/prisma');
const { validateTransaction } = require('../dtos/transactionDTO');

/**
 * Deposit money
 * @route POST /api/transactions/deposit
 * @access Private
 */
const deposit = async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.user.id;

    // Validate amount
    const validation = validateTransaction(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    // Create deposit transaction
    const transaction = await prisma.transaction.create({
      data: {
        userId,
        type: 'DEPOSIT',
        amount: parseFloat(amount),
      },
    });

    res.status(201).json({
      success: true,
      message: 'Deposit successful',
      data: transaction,
    });
  } catch (error) {
    console.error('Deposit error:', error);
    res.status(500).json({
      success: false,
      message: 'Deposit failed',
      error: error.message,
    });
  }
};

/**
 * Withdraw money
 * @route POST /api/transactions/withdraw
 * @access Private
 */
const withdraw = async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.user.id;

    // Validate amount
    const validation = validateTransaction(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    const withdrawalAmount = parseFloat(amount);

    // Check if user has sufficient balance
    const balance = await calculateBalance(userId);
    if (balance < withdrawalAmount) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient balance',
      });
    }

    // Create withdrawal transaction
    const transaction = await prisma.transaction.create({
      data: {
        userId,
        type: 'WITHDRAWAL',
        amount: withdrawalAmount,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Withdrawal successful',
      data: transaction,
    });
  } catch (error) {
    console.error('Withdrawal error:', error);
    res.status(500).json({
      success: false,
      message: 'Withdrawal failed',
      error: error.message,
    });
  }
};

/**
 * Get transaction history
 * @route GET /api/transactions/history
 * @access Private
 */
const getHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get transactions with pagination
    const [transactions, totalCount] = await Promise.all([
      prisma.transaction.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.transaction.count({
        where: { userId },
      }),
    ]);

    res.json({
      success: true,
      data: {
        transactions,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalCount / limit),
          totalCount,
          limit,
        },
      },
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch transaction history',
      error: error.message,
    });
  }
};

/**
 * Get current balance
 * @route GET /api/transactions/balance
 * @access Private
 */
const getBalance = async (req, res) => {
  try {
    const userId = req.user.id;
    const balance = await calculateBalance(userId);

    res.json({
      success: true,
      data: {
        balance,
      },
    });
  } catch (error) {
    console.error('Get balance error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to calculate balance',
      error: error.message,
    });
  }
};

/**
 * Calculate user balance
 * @param {number} userId - User ID
 * @returns {Promise<number>} - User balance
 */
const calculateBalance = async (userId) => {
  const transactions = await prisma.transaction.findMany({
    where: { userId },
  });

  const balance = transactions.reduce((acc, transaction) => {
    if (transaction.type === 'DEPOSIT') {
      return acc + transaction.amount;
    } else if (transaction.type === 'WITHDRAWAL') {
      return acc - transaction.amount;
    }
    return acc;
  }, 0);

  return balance;
};

module.exports = {
  deposit,
  withdraw,
  getHistory,
  getBalance,
};

