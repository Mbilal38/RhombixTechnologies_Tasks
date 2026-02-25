'use client';

import { createContext, useContext, useState } from 'react';
import { useRouter } from 'next/navigation';

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [currentBooking, setCurrentBooking] = useState(null);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const router = useRouter();

  const selectBooking = (bookingData) => setCurrentBooking(bookingData);

  const navigateToCheckout = (bookingData) => {
    setCurrentBooking(bookingData);
    router.push('/checkout');
  };

  const clearBooking = () => setCurrentBooking(null);

  const setFlight = (flight) => setSelectedFlight(flight);
  const clearFlight = () => setSelectedFlight(null);

  const setHotel = (hotel) => setSelectedHotel(hotel);
  const clearHotel = () => setSelectedHotel(null);

  return (
    <BookingContext.Provider
      value={{
        currentBooking,
        selectedFlight,
        selectedHotel,
        setFlight,
        clearFlight,
        setHotel,
        clearHotel,
        selectBooking,
        navigateToCheckout,
        clearBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within BookingProvider');
  return context;
}