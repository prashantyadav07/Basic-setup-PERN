import express from 'express';
import cors from 'cors';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'PERN Stack API is running' });
});

// Import routes here (future)
// import userRoutes from './routes/userRoutes.js';
// app.use('/api/users', userRoutes);

export default app;