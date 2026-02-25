'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { usePassengers } from '@/context/PassengersContext';  // ✅ ADD THIS
import { User, Calendar, FileText } from 'lucide-react';

export default function PassengersPage() {
  const router = useRouter();
  const { items } = useCart();
  const { setPassengers: setContextPassengers } = usePassengers();  // ✅ ADD THIS
  const [passengers, setPassengers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const hasHotels = items.some(item => item.travelType === 'Hotel');

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
    }
  }, [items, router]);

  useEffect(() => {
    if (items.length > 0) {
      const totalGuests = items.reduce((sum, item) => {
        if (item.travelType === 'Hotel') {
          return sum + (item.guests || 1);
        } else {
          return sum + (item.passengers || 1);
        }
      }, 0);

      // ✅ ADD VALIDATION
      if (totalGuests < 1 || totalGuests > 9) {
        setError('Invalid number of passengers/guests (1-9)');
        setLoading(false);
        return;
      }

      setPassengers(Array(totalGuests).fill({ name: '', dob: '', passport: '' }));
      setLoading(false);
    }
  }, [items]);

  const handleChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ ADD VALIDATION
    const allValid = passengers.every(p => p.name.trim() && p.dob);
    if (!allValid) {
      setError('Please fill in all required fields');
      return;
    }

    setContextPassengers(passengers);  // ✅ SAVE TO CONTEXT
    router.push('/checkout/payment');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-light mb-2">Traveler Details</h1>
        <p className="text-gray-400 mb-8">
          Please enter information for all {hasHotels ? 'guests' : 'passengers'}
        </p>

        {error && (
          <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {passengers.map((passenger, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-light mb-4">{hasHotels ? 'Guest' : 'Passenger'} {idx + 1}</h2>
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={passenger.name}
                    onChange={(e) => handleChange(idx, 'name', e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                  />
                </div>

                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={passenger.dob}
                    onChange={(e) => handleChange(idx, 'dob', e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 [color-scheme:dark]"
                  />
                </div>

                <div className="relative">
                  <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Passport Number "
                    value={passenger.passport}
                    onChange={(e) => handleChange(idx, 'passport', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition"
            >
              Back
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-lg font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition"
            >
              Continue to Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}