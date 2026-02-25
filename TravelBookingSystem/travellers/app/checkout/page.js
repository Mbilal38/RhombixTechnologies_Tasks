'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { ArrowRight } from 'lucide-react';

export default function CheckoutSummary() {
  const router = useRouter();
  const { items, totalPrice } = useCart();

  // ✅ Redirect in useEffect, not during render
  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
    }
  }, [items, router]);

  // If no items, return null (redirect will happen via effect)
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-light mb-8">Checkout Summary</h1>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
          {items.map((item) => (
            <div key={item.cartItemId} className="flex justify-between py-2 border-b border-white/5 last:border-0">
              <div>
                <span className="font-medium">{item.airline || item.name}</span>
                <p className="text-sm text-gray-400">{item.origin} → {item.destination}</p>
                <p className="text-xs text-gray-500">
                  {item.departureTime 
                    ? new Date(item.departureTime).toLocaleDateString()
                    : `${new Date(item.checkInDate).toLocaleDateString()} → ${new Date(item.checkOutDate).toLocaleDateString()}`}
                </p>
              </div>
              <span className="font-light">${item.price}</span>
            </div>
          ))}
          <div className="mt-4 pt-4 flex justify-between font-bold text-xl">
            <span>Total</span>
            <span>${totalPrice}</span>
          </div>
        </div>
        <button
          onClick={() => router.push('/checkout/passengers')}
          className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white py-4 rounded-xl font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition flex items-center justify-center gap-2"
        >
          Continue to Passenger Details <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}