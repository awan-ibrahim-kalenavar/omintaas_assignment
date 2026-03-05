require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const rateLimit = require('express-rate-limit');
const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many login attempts, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// In-memory user database (for demonstration)
const users = new Map();

// Initialize admin user with hashed password
const initializeAdminUser = async () => {
  const hashedPassword = await bcrypt.hash('admin', parseInt(process.env.BCRYPT_ROUNDS) || 10);
  users.set('admin', {
    username: 'admin',
    passwordHash: hashedPassword,
    createdAt: new Date()
  });
};

// Initialize the admin user
initializeAdminUser();

// Helper function to get user from database
const getUserFromDatabase = (username) => {
  return users.get(username);
};

// Login endpoint with rate limiting and password hashing
app.post('/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body;

  try {
    // Get user from database
    const user = getUserFromDatabase(username);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }

    // Compare hashed password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    
    if (isPasswordValid) {
      return res.status(200).json({
        success: true,
        message: 'Login successful',
        user: { username: user.username }
      });
    } else {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
