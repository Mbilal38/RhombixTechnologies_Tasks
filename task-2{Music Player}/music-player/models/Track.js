import mongoose from 'mongoose';

const TrackSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a track title'],
    trim: true,
  },
  artist: {
    type: String,
    required: [true, 'Please provide an artist name'],
    trim: true,
  },
  duration: {
    type: Number, // in seconds
    required: true,
  },
  audioUrl: {
    type: String,
    required: [true, 'Please provide an audio URL'],
  },
  imageUrl: {
    type: String,
    default: '/default-cover.jpg',
  },
  category: {
    type: String,
    required: true,
    enum: ['Pop', 'Rock', 'Hip-Hop', 'Jazz', 'Classical', 'Electronic', 'Culture', 'Lo-fi', 'Other'],
    default: 'Other',
  },
  language: {
    type: String,
    required: true,
    enum: ['English', 'Urdu/Hindi', 'Punjabi', 'Arabic', 'Other'],
    default: 'English',
  },
  plays: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent model recompilation in development
export default mongoose.models.Track || mongoose.model('Track', TrackSchema);