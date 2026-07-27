import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import adminRoutes from './routes/adminRoutes';
import organizerRoutes from './routes/organizerRoutes';
import { errorHandler } from './middleware/errorHandler';

// Load environment variables
dotenv.config();

const app = express();

// Standard Middlewares
app.use(cors());
app.use(express.json());

// Health Check API endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Maharashtra Bullock Cart Race Portal Backend is running.',
    timestamp: new Date().toISOString()
  });
});

// Register Admin Routes
app.use('/api/admin', adminRoutes);

// Register Organizer Routes
app.use('/api/organizer', organizerRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;
