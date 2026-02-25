'use client';

import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { Trash2, ShoppingCart, ArrowRight } from 'lucide-react';

export default function CartPage() {
  const { items, removeItem, totalPrice } = useCart();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <ShoppingCart className="w-20 h-20 text-gray-600 mx-auto mb-6" />
          <h1 className="text-3xl font-light mb-2">Your cart is empty</h1>
          <p className="text-gray-400 mb-8">Add some flights or hotels to get started</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-xl font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition"
          >
            Search Trips
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-light mb-8">Your Cart</h1>

        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <div key={item.cartItemId} className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-medium">{item.airline || item.name}</h3>
                <p className="text-gray-400">{item.origin} → {item.destination}</p>
                <p className="text-sm text-gray-500">
                  {item.departureTime
                    ? new Date(item.departureTime).toLocaleDateString() // flight
                    : `${new Date(item.checkInDate).toLocaleDateString()} → ${new Date(item.checkOutDate).toLocaleDateString()}` // hotel
                  }
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-light">${item.price}</span>
                <button
                  onClick={() => removeItem(item.cartItemId)}
                  className="p-2 hover:bg-red-500/10 rounded-lg transition"
                >
                  <Trash2 className="w-5 h-5 text-red-400" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-gray-400">Total</p>
            <p className="text-4xl font-light">${totalPrice}</p>
          </div>
          <button
            onClick={() => router.push('/checkout/passengers')}
            className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-xl font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition flex items-center gap-2"
          >
            Checkout <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}