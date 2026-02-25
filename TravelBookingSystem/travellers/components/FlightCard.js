'use client';

import Link from 'next/link';
import { Plane, Clock, Users } from 'lucide-react';

export default function FlightCard({ flight }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600 to-amber-500 flex items-center justify-center">
            <Plane className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-medium">{flight.airline}</h3>
            <p className="text-sm text-gray-400">{flight.flightNumber}</p>
          </div>
        </div>
        <span className="text-2xl font-light">${flight.price}</span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2 text-gray-300">
          <Plane className="w-4 h-4 text-gray-500" />
          <span className="text-sm">{flight.origin} → {flight.destination}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-300">
          <Clock className="w-4 h-4 text-gray-500" />
          <span className="text-sm">{flight.duration}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-300">
          <Users className="w-4 h-4 text-gray-500" />
          <span className="text-sm">{flight.numberOfBookableSeats} seats available</span>
        </div>
      </div>

      <div className="flex gap-2">
        <Link
          href={`/flight/${flight.id}`}
          className="flex-1 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-center"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}