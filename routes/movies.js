// routes/movies.js
import express from 'express';
import { createMovie } from '../controllers/movieController.js';

const router = express.Router();

// POST /api/movies -> create a new movie
router.post('/', createMovie);

export default router;
