'use server';

import connectDB from '@/lib/db';
import Booking from '@/models/Booking';
import { revalidatePath } from 'next/cache';

// Inside saveBooking function, modify accordingly
export async function saveBooking(bookingData) {
  try {
    await connectDB();

    if (!bookingData.userId) {
      return { success: false, error: 'User must be logged in' };
    }

    const booking = await Booking.create({
      userId: bookingData.userId,
      travelType: bookingData.travelType,
      origin: bookingData.origin,
      destination: bookingData.destination,
      departureDate: bookingData.departureDate ? new Date(bookingData.departureDate) : undefined,
      returnDate: bookingData.returnDate ? new Date(bookingData.returnDate) : undefined,
      checkInDate: bookingData.checkInDate ? new Date(bookingData.checkInDate) : undefined,
      checkOutDate: bookingData.checkOutDate ? new Date(bookingData.checkOutDate) : undefined,
      guests: bookingData.guests || 1,
      price: bookingData.price,
      status: 'Confirmed',
      flightNumber: bookingData.flightNumber,
      airline: bookingData.airline,
      hotelName: bookingData.hotelName,
    });

    revalidatePath('/dashboard');
    revalidatePath('/admin');

    return {
      success: true,
      booking: JSON.parse(JSON.stringify(booking)),
    };
  } catch (error) {
    console.error('Save booking error:', error);
    return { success: false, error: 'Failed to save booking' };
  }
}

export async function getUserBookings(userId) {
  try {
    await connectDB();
    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 }).lean();
    return { success: true, bookings: JSON.parse(JSON.stringify(bookings)) };
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    return { success: false, error: 'Failed to fetch bookings', bookings: [] };
  }
}
export async function getAllBookings() {
  try {
    await connectDB();
    const bookings = await Booking.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .lean();
    return { success: true, bookings: JSON.parse(JSON.stringify(bookings)) };
  } catch (error) {
    console.error('Fetch all bookings error:', error);
    return { success: false, error: 'Failed to fetch bookings', bookings: [] };
  }
}

export async function updateBookingStatus(bookingId, status) {
  try {
    await connectDB();
    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    );
    if (!booking) return { success: false, error: 'Booking not found' };

    revalidatePath('/dashboard');
    revalidatePath('/admin');

    return { success: true, booking: JSON.parse(JSON.stringify(booking)) };
  } catch (error) {
    console.error('Update status error:', error);
    return { success: false, error: 'Failed to update status' };
  }
}