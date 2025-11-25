// controllers/movieController.js
import Movie from '../models/Movie.js';


export const createMovie = async (req, res) => {
  try {
    // read body
    const { title, director, year, genre, rating } = req.body;

    // basic defensive check
    if (!title || !director || !year || !genre) {
      return res.status(400).json({ message: 'title, director, year and genre are required' });
    }

    // create document
    const movie = new Movie({ title, director, year, genre, rating });
    const saved = await movie.save();

    // return created movie
    return res.status(201).json({
      message: 'Movie created',
      movie: saved,
    });
  } catch (err) {
    // mongoose validation errors come here
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: 'Validation error', errors: messages });
    }
    console.error('createMovie error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
