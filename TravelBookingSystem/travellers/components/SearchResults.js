'use client';

import FlightCard from './FlightCard';
import HotelCard from './HotelCard';

export default function SearchResults({ type, flights = [], hotels = [] }) {
  if (type === 'flights') {
    if (flights.length === 0) {
      return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <p className="text-gray-400">No flights found</p>
        </div>
      );
    }
    return (
      <div className="space-y-6">
        {flights.map(flight => (
          <FlightCard key={flight.id} flight={flight} />
        ))}
      </div>
    );
  }

  // Hotels
  if (hotels.length === 0) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
        <p className="text-gray-400">No hotels found</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {hotels.map(hotel => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
}