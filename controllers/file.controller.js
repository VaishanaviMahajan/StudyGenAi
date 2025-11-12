import asyncHandler from 'express-async-handler';
import File from '../models/file.model.js'; // <-- THIS PATH WAS THE PROBLEM

// @desc    Upload a new file (Teacher only)
// @route   POST /api/files
// @access  Private/Teacher
const uploadFile = asyncHandler(async (req, res) => {
  const { title, description, subject } = req.body;
  console.log('Body:', req.body);
  console.log('File:', req.file);
  console.log('User:', req.user);


  if (!req.file) {
    res.status(400);
    throw new Error('No file uploaded.');
  }

  const file = new File({
    title,
    description,
    subject,
    fileUrl: req.file.path, // URL from Cloudinary
    public_id: req.file.filename, // public_id from Cloudinary
    createdBy: req.user._id, // From 'protect' middleware
  });

  const createdFile = await file.save();
  res.status(201).json(createdFile);
});

// @desc    Get all files (for Students and Teachers)
// @route   GET /api/files
// @access  Private
const getAllFiles = asyncHandler(async (req, res) => {
  const files = await File.find({}).populate('createdBy', 'name'); // Show creator's name
  res.json(files);
});

// @desc    Get a single file by ID
// @route   GET /api/files/:id
// @access  Private
const getSpecificFile = asyncHandler(async (req, res) => {
  const file = await File.findById(req.params.id).populate(
    'createdBy',
    'name'
  );

  if (file) {
    res.json(file);
  } else {
    res.status(404);
    throw new Error('File not found');
  }
});

// @desc    Get files uploaded by the logged-in teacher
// @route   GET /api/files/my-uploads
// @access  Private/Teacher
const getMyUploads = asyncHandler(async (req, res) => {
  const files = await File.find({ createdBy: req.user._id });
  res.json(files);
});

export { uploadFile, getAllFiles, getSpecificFile, getMyUploads };