'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useBooking } from '@/context/BookingContext';
import { searchFlights } from '../actions/flightSearch';
import { searchHotels } from '../actions/hotelSearch';
import FlightCard from '@/components/FlightCard';
import HotelCard from '@/components/HotelCard';
import FilterSidebar from '@/components/FilterSidebar';

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { setFlight, setHotel } = useBooking();
  
  // ✅ FIXED: Keep original data separate
  const [originalFlights, setOriginalFlights] = useState([]);
  const [originalHotels, setOriginalHotels] = useState([]);
  const [flights, setFlights] = useState([]);
  const [hotels, setHotels] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const origin = searchParams.get('origin');
  const destination = searchParams.get('destination');
  const date = searchParams.get('date');
  const checkOut = searchParams.get('checkOut');
  const passengers = searchParams.get('passengers') || '1';
  const type = searchParams.get('type');

  useEffect(() => {
    if (type === 'flights') {
      loadFlights();
    } else if (type === 'hotels') {
      loadHotels();
    } else {
      setLoading(false);
    }
  }, [origin, destination, date, checkOut, passengers, type]);

  const loadFlights = async () => {
    setLoading(true);
    const result = await searchFlights(origin, destination, date, parseInt(passengers));
    if (result.success) {
      setOriginalFlights(result.flights);  // ✅ FIXED: Store original
      setFlights(result.flights);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const loadHotels = async () => {
    setLoading(true);
    const result = await searchHotels(destination, date, checkOut, parseInt(passengers));
    if (result.success) {
      setOriginalHotels(result.hotels);  // ✅ FIXED: Store original
      setHotels(result.hotels);
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleViewFlight = (flight) => {
    setFlight(flight);
    router.push(`/flight/${flight.id}`);
  };

  const handleViewHotel = (hotel) => {
    setHotel(hotel);
    router.push(`/hotel/${hotel.id}`);
  };

  // ✅ FIXED: Filter from original data
  const handleFilter = (filters) => {
    if (type === 'flights') {
      const filtered = originalFlights.filter(f =>
        f.price >= filters.priceRange[0] && f.price <= filters.priceRange[1]
      );
      setFlights(filtered);
    } else {
      const filtered = originalHotels.filter(h =>
        h.pricePerNight >= filters.priceRange[0] && h.pricePerNight <= filters.priceRange[1]
      );
      setHotels(filtered);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-light mb-2">Search Results</h1>
        <p className="text-gray-400 mb-8">
          {type === 'flights' && origin ? `${origin} → ` : ''}{destination} • {date}
          {type === 'hotels' && checkOut ? ` → ${checkOut}` : ''} • {passengers} {type === 'flights' ? 'passenger(s)' : 'guest(s)'}
        </p>

        {error && (
          <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <FilterSidebar onFilterChange={handleFilter} />
          </aside>

          <main className="lg:col-span-3">
            {type === 'flights' ? (
              flights.length === 0 ? (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
                  <p className="text-gray-400">No flights found</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {flights.map(flight => (
                    <div key={flight.id} onClick={() => handleViewFlight(flight)} className="cursor-pointer">
                      <FlightCard flight={flight} />
                    </div>
                  ))}
                </div>
              )
            ) : (
              hotels.length === 0 ? (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
                  <p className="text-gray-400">No hotels found</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {hotels.map(hotel => (
                    <div key={hotel.id} onClick={() => handleViewHotel(hotel)} className="cursor-pointer">
                      <HotelCard hotel={hotel} />
                    </div>
                  ))}
                </div>
              )
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div></div>}>
      <SearchContent />
    </Suspense>
  );
}