'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBooking } from '@/context/BookingContext';
import { useCart } from '@/context/CartContext';
import { Plane, Clock, Users, Calendar, MapPin, ShoppingCart } from 'lucide-react';

export default function FlightDetailsPage() {
  const router = useRouter();
  const { selectedFlight, clearFlight } = useBooking();
  const { addItem } = useCart();

  useEffect(() => {
    if (!selectedFlight) {
      router.push('/');
    }
  }, [selectedFlight, router]);

  if (!selectedFlight) {
    return null; // or loading
  }

  const flight = selectedFlight;

  const handleAddToCart = () => {
    addItem({
      ...flight,
      travelType: 'Flight',
      origin: flight.origin,
      destination: flight.destination,
      departureDate: flight.departureTime,
      passengers: 1, // You could make this adjustable
    });
    clearFlight();
    router.push('/cart');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 px-6">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => router.back()} className="mb-6 text-gray-400 hover:text-white flex items-center gap-2">
          ← Back
        </button>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-600 to-amber-500 flex items-center justify-center">
              <Plane className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-light">{flight.airline}</h1>
              <p className="text-gray-400">{flight.flightNumber}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-white/5">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Route</p>
                  <p className="text-white text-xl">{flight.origin} → {flight.destination}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-4 border-b border-white/5">
                <Calendar className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Departure</p>
                  <p className="text-white">{new Date(flight.departureTime).toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-4 border-b border-white/5">
                <Clock className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Duration</p>
                  <p className="text-white">{flight.duration}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Available Seats</p>
                  <p className="text-white">{flight.numberOfBookableSeats}</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 flex flex-col items-center justify-center">
              <p className="text-sm text-gray-400 mb-2">Price per passenger</p>
              <p className="text-5xl font-light mb-6">${flight.price}</p>
              <button
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white py-4 rounded-xl font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}