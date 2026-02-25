'use client';

import Link from 'next/link';
import { Hotel, Star, MapPin, Users, Calendar } from 'lucide-react';

export default function HotelCard({ hotel }) {
  return (
    <Link href={`/hotel/${hotel.id}`} className="block">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition group cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600 to-amber-500 flex items-center justify-center">
              <Hotel className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-medium">{hotel.name}</h3>
              <div className="flex items-center gap-1 text-sm text-gray-400">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {hotel.rating}
              </div>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-light">${hotel.pricePerNight}</span>
            <span className="text-xs text-gray-400 block">per night</span>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-gray-300">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span className="text-sm">{hotel.destination}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span className="text-sm">{hotel.checkInDate} → {hotel.checkOutDate}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-sm">{hotel.guests} {hotel.guests === 1 ? 'guest' : 'guests'}</span>
          </div>
        </div>

        <div className="text-right">
          <span className="text-sm text-gray-400">Total: ${hotel.totalPrice}</span>
        </div>
      </div>
    </Link>
  );
}