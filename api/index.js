import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from '../config/db.js';

// Import routes
import authRoutes from '../routes/auth.routes.js';
import fileRoutes from '../routes/file.routes.js';
import aiRoutes from '../routes/ai.routes.js';

// Load env vars
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- API Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/ai', aiRoutes);

// --- Base Route ---
app.get('/', (req, res) => {
  res.send('StudyGeni API is running...');
});

// --- 404 Handler (if no route matched) ---
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

// --- Error Handling Middleware ---
app.use((err, req, res, next) => {
  console.error('=================================');
  console.error('❌ ERROR CAUGHT IN MIDDLEWARE');
  console.error('=================================');
  console.error('Error Message:', err.message);
  console.error('Error Name:', err.name);
  console.error('Status Code:', res.statusCode);
  console.error('Request URL:', req.originalUrl);
  console.error('Request Method:', req.method);
  console.error('Stack Trace:', err.stack);
  console.error('=================================');
  
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});