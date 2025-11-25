// models/Movie.js - movie schema
import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const movieSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Movie title is required'],
      trim: true,
      minlength: [1, 'Title must be at least 1 character'],
    },
    director: {
      type: String,
      required: [true, 'Director is required'],
      trim: true,
    },
    year: {
      type: Number,
      required: [true, 'Release year is required'],
      min: [1888, 'Year must be >= 1888'], // first film year
      max: [new Date().getFullYear() + 1, 'Year seems invalid'],
    },
    genre: {
      type: String,
      required: [true, 'Genre is required'],
      trim: true,
    },
    rating: {
      type: Number,
      required: false,
      min: [0, 'Rating min 0'],
      max: [10, 'Rating max 10'],
    },
  },
  { timestamps: true }
);

export default model('Movie', movieSchema);
