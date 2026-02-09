// controllers/authController.js
const User = require('../User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const register = async (req, res) => {
  try {
    console.log('Registration attempt:', req.body);
    const { name, email, password, role, userType } = req.body;

    // Normalize/trim inputs
    const trimmedName = typeof name === 'string' ? name.trim() : name;
    const trimmedEmail = typeof email === 'string' ? email.trim() : email;
    const trimmedPassword = typeof password === 'string' ? password : password;
    // Accept role from either 'role' or 'userType' to be robust to different clients
    const roleInput = (typeof role === 'string' && role) ? role : (typeof userType === 'string' ? userType : null);
    const normalizedRole = typeof roleInput === 'string' ? roleInput.toLowerCase().trim() : roleInput;
    
    // Validate required fields
    if (!trimmedName || !trimmedEmail || !trimmedPassword || !normalizedRole) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['name', 'email', 'password', 'role'],
        received: { name: !!trimmedName, email: !!trimmedEmail, password: !!trimmedPassword, role: !!normalizedRole }
      });
    }
    
    // Validate role
    if (!['client', 'freelancer'].includes(normalizedRole)) {
      return res.status(400).json({ 
        error: 'Invalid role. Must be either "client" or "freelancer"'
      });
    }
    
    console.log('Creating user...');
    const userId = await User.create(trimmedName, trimmedEmail, trimmedPassword, normalizedRole);
    console.log('User created with ID:', userId);
    
    const token = jwt.sign({ id: userId, role: normalizedRole }, 'your_jwt_secret', { expiresIn: '1h' });
    res.status(201).json({ 
      token,
      user: {
        id: userId,
        name: trimmedName,
        email: trimmedEmail,
        role: normalizedRole,
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle duplicate email error
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ 
        error: 'Email already exists. Please use a different email address.'
      });
    }
    
    res.status(500).json({ 
      error: error.message,
      code: error.code,
      sqlState: error.sqlState
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    // Validate required fields - role is now optional
    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        required: ['email', 'password']
      });
    }
    
    // First, try to find user by email only
    const user = await User.findByEmail(email);
    
    // Check if user exists
    if (!user) {
      return res.status(404).json({ 
        error: 'Account not found',
        message: 'No account found with this email address. Please create an account first.',
        code: 'USER_NOT_FOUND'
      });
    }
    
    // Check password
    if (!(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ 
        error: 'Invalid password',
        message: 'The password you entered is incorrect. Please try again.',
        code: 'INVALID_PASSWORD'
      });
    }
    
    // If role was provided, check if it matches (for backward compatibility)
    if (role && user.role !== role) {
      return res.status(403).json({ 
        error: `This account is registered as a ${user.role}. Please select the correct role or create a new account.`
      });
    }
    
    const token = jwt.sign({ id: user.id, role: user.role }, 'your_jwt_secret', { expiresIn: '1h' });
    res.status(200).json({ 
      token, 
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { register, login };
