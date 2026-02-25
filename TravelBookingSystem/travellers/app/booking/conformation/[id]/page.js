'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { CheckCircle, Plane, Calendar, MapPin } from 'lucide-react';
// In a real app, you'd fetch the booking by ID
// For demo, we'll just show static content

export default function ConfirmationPage() {
  const { id } = useParams();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <CheckCircle className="w-20 h-20 text-emerald-500 mx-auto" />
        </div>
        <h1 className="text-4xl font-light mb-2">Booking Confirmed!</h1>
        <p className="text-gray-400 mb-8">Your booking reference is <span className="font-mono text-amber-500">{id}</span></p>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8 text-left">
          <h2 className="text-xl font-light mb-4">What's next?</h2>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> A confirmation email has been sent</li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> You can view your booking in the dashboard</li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Check-in opens 24 hours before departure</li>
          </ul>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.push('/dashboard')}
            className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-xl font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition"
          >
            View My Bookings
          </button>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}