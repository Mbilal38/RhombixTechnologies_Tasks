'use client';

import { User, Calendar } from 'lucide-react';

export default function PassengerForm({ index, passenger, onChange }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h2 className="text-xl font-light mb-4">Passenger {index + 1}</h2>
      <div className="space-y-4">
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Full Name"
            value={passenger.name}
            onChange={(e) => onChange(index, 'name', e.target.value)}
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
          />
        </div>
        <div className="relative">
          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="date"
            placeholder="Date of Birth"
            value={passenger.dob}
            onChange={(e) => onChange(index, 'dob', e.target.value)}
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 [color-scheme:dark]"
          />
        </div>
      </div>
    </div>
  );
}