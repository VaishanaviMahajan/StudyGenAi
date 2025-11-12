import asyncHandler from 'express-async-handler';
import User from '../models/user.model.js'; // <-- MAKE SURE THIS LINE IS CORRECT
import generateToken from '../utils/generateToken.js';

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!['Student', 'Teacher'].includes(role)) {
    res.status(400);
    throw new Error('Invalid role. Must be "Student" or "Teacher".');
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
  });

  if (user) {
    const token = generateToken(res, user._id);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: token,
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

// @desc    Auth user & get token (Login)
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  try {
    const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    const token = generateToken(res, user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: token,
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
  }
  catch(err) {
    res.status(500).json({
      message: "internal Server error...",
      err
    })
  }
});

// @desc    Get user info
// @route   GET /api/auth/me
// @access  Private
const getUserInfo = asyncHandler(async (req, res) => {
  // req.user is set by the 'protect' middleware
  const user = req.user;
  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } else {
    res.status(404); // Changed from 44
    throw new Error('User not found');
  }
});

export { registerUser, loginUser, getUserInfo };