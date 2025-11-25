// server.js - entry point
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import movieRoutes from './routes/movies.js';

dotenv.config();

const app = express();

// middleware to parse JSON bodies
app.use(express.json());

// connect to MongoDB
connectDB();

// routes
app.use('/api/movies', movieRoutes);

// simple root route
app.get('/', (req, res) => {
  res.send({ message: 'Movie Collection API' });
});

// start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
