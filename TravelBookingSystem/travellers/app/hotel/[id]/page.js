'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBooking } from '@/context/BookingContext';
import { useCart } from '@/context/CartContext';
import { Hotel, MapPin, Calendar, Users, Star, ShoppingCart } from 'lucide-react';

export default function HotelDetailsPage() {
  const router = useRouter();
  const { selectedHotel, clearHotel } = useBooking();
  const { addItem } = useCart();

  useEffect(() => {
    if (!selectedHotel) {
      router.push('/');
    }
  }, [selectedHotel, router]);

  if (!selectedHotel) {
    return null;
  }

  const hotel = selectedHotel;

  const handleAddToCart = () => {
    addItem({
      ...hotel,
      travelType: 'Hotel',
      origin: hotel.destination,
      destination: hotel.destination,
      checkInDate: hotel.checkInDate,
      checkOutDate: hotel.checkOutDate,
      guests: hotel.guests,
      price: hotel.totalPrice, // use total price for cart
    });
    clearHotel();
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
              <Hotel className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-light">{hotel.name}</h1>
              <div className="flex items-center gap-1 text-gray-400">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {hotel.rating}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-4 border-b border-white/5">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-white text-xl">{hotel.destination}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-4 border-b border-white/5">
                <Calendar className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Check-in</p>
                  <p className="text-white">{hotel.checkInDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-4 border-b border-white/5">
                <Calendar className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Check-out</p>
                  <p className="text-white">{hotel.checkOutDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Guests</p>
                  <p className="text-white">{hotel.guests}</p>
                </div>
              </div>
              {hotel.amenities && hotel.amenities.length > 0 && (
                <div className="flex items-start gap-3">
                  <span className="text-sm text-gray-400">Amenities:</span>
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.slice(0, 5).map((a, i) => (
                      <span key={i} className="px-2 py-1 bg-white/5 rounded-full text-xs">{a}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white/5 rounded-2xl p-6 flex flex-col items-center justify-center">
              <p className="text-sm text-gray-400 mb-2">Price per night</p>
              <p className="text-4xl font-light mb-1">${hotel.pricePerNight}</p>
              <p className="text-sm text-gray-400 mb-4">Total: ${hotel.totalPrice}</p>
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