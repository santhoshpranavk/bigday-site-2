import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import adminRoutes from './routes/admin.js';
import { seedDatabase } from './seedData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27018/bigday';

// Middleware
app.use(cors({
  origin: '*', // Allow Vite frontend and local requests
  credentials: true
}));
app.use(express.json());

// Database connection
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log(`🌿 Connected to MongoDB at ${MONGO_URI}`);
    await seedDatabase();
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
    console.error(`💡 Tip: Make sure MongoDB is running on port 27018 using:`);
    console.error(`   mongod --port 27018 --dbpath ./data/bigday-db`);
  });

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'BigDay Wedding API', port: PORT });
});

// 404 Handler for undefined API routes
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Centralized error handling
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`✨ BigDay Express Server listening on port ${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
});
