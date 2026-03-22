const asyncHandler = require('express-async-handler');
const AuthService = require('../services/authService');

// @desc    Auth user & get token (Login)
// @route   POST /api/v1/auth/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  // Toàn bộ logic kiểm tra Pass/Email đẩy xuống Services
  const userData = await AuthService.login(email, password);
  
  res.json({
    success: true,
    data: userData
  });
});

// @desc    Register a new user
// @route   POST /api/v1/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const newUserData = await AuthService.register(req.body);
  
  res.status(201).json({
    success: true,
    data: newUserData
  });
});

// @desc    Get user profile
// @route   GET /api/v1/auth/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const userProfile = await AuthService.getProfile(req.user.id);
  
  res.json({
    success: true,
    data: userProfile
  });
});

module.exports = {
  authUser,
  registerUser,
  getUserProfile,
};
