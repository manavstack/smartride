const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { protect } = require('../middleware/auth');
const bcrypt = require('bcryptjs');

// Ensure you have a strong secret in production
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_smart_ride_key_123';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '30d';

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, phone } = req.body;

    // Validate inputs
    if (!username || !email || !password || !phone) {
      return res.status(400).json({ success: false, error: 'Please provide all details' });
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ success: false, error: 'Email already exists' });
    }

    // Check for username duplication as well if necessary
    let userByUsername = await User.findOne({ username });
    if (userByUsername) {
      return res.status(400).json({ success: false, error: 'Username already taken' });
    }

    // Create new user
    user = await User.create({
      username,
      email,
      password,
      phone
    });

    // Generate token
    const token = jwt.sign({ id: user._id }, JWT_SECRET, {
      expiresIn: JWT_EXPIRE
    });

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, error: messages.join(', ') });
    }
    
    console.error('Registration Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   POST /api/auth/login
// @desc    Login user & get token
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate email & password
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide an email and password' });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Create token
    const token = jwt.sign({ id: user._id }, JWT_SECRET, {
      expiresIn: JWT_EXPIRE
    });

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   GET /api/auth/profile
// @desc    Get current logged in user
// @access  Private
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Fetch Profile Error:', error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
  try {
    const { username, email, password, phone } = req.body;
    let user = await User.findById(req.user.id).select('+password');

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // Checking email duplication
    if (email && email !== user.email) {
      const checkEmail = await User.findOne({ email });
      if (checkEmail) {
        return res.status(400).json({ success: false, error: 'Email already exists' });
      }
      user.email = email;
    }

    if (username) {
      user.username = username;
    }
    
    if (phone) {
      user.phone = phone;
    }

    if (password) {
      // It's required to reassign the password. The Mongoose 'pre' save hook will salt and hash it perfectly exactly like registration handled it.
      user.password = password;
    }

    await user.save();

    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone
      }
    });

  } catch (error) {
    console.error('Update Profile Error:', error);
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, error: messages.join(', ') });
    }
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

module.exports = router;
