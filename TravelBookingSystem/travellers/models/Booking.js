import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    travelType: {
      type: String,
      enum: ['Flight', 'Hotel'],
      required: [true, 'Travel type must be either Flight or Hotel'],
    },
    origin: {
      type: String,
      required: [true, 'Origin is required'],
      trim: true,
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      trim: true,
    },
    
    // Flight-specific fields
    departureDate: Date,
    returnDate: Date,
    passengers: { type: Number, default: 1, min: 1 },
    flightNumber: String,
    airline: String,
    
    // Hotel-specific fields
    checkInDate: Date,
    checkOutDate: Date,
    guests: { type: Number, default: 1, min: 1 },
    numberOfRooms: { type: Number, default: 1, min: 1 },
    hotelName: String,
    
    // Common fields
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
      default: 'Confirmed',
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
bookingSchema.index({ userId: 1, createdAt: -1 });
bookingSchema.index({ status: 1 });

export default mongoose.models.Booking || mongoose.model('Booking', bookingSchema);