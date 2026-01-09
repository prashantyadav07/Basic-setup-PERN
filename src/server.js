import app from './app.js';
import dotenv from 'dotenv';
import './config/db.js'; // Database connection

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});