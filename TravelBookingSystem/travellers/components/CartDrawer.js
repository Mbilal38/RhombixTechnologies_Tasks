'use client';

import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { X, Trash2, ShoppingBag } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose }) {
  const { items, removeItem, totalPrice } = useCart();
  const router = useRouter();

  const handleCheckout = () => {
    onClose();
    router.push('/checkout');
  };

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog onClose={onClose} className="relative z-50">
        {/* Background overlay */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/70" />
        </Transition.Child>

        {/* Drawer */}
        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-300"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-200"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col overflow-y-scroll bg-[#0a0a0a] border-l border-white/10 shadow-xl">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                      <Dialog.Title className="text-xl font-light flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5" /> Your Cart
                      </Dialog.Title>
                      <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex-1 px-6 py-4">
                      {items.length === 0 ? (
                        <div className="text-center py-12">
                          <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                          <p className="text-gray-400">Your cart is empty</p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {items.map((item) => (
                            <div key={item.cartItemId} className="bg-white/5 rounded-xl p-4 flex justify-between items-center">
                              <div>
                                <h4 className="font-medium">{item.airline || item.name}</h4>
                                <p className="text-sm text-gray-400">{item.origin} → {item.destination}</p>
                                <p className="text-xs text-gray-500">{new Date(item.departureTime || item.checkInDate).toLocaleDateString()}</p>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="font-light">${item.price}</span>
                                <button
                                  onClick={() => removeItem(item.cartItemId)}
                                  className="p-1 hover:bg-red-500/10 rounded"
                                >
                                  <Trash2 className="w-4 h-4 text-red-400" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {items.length > 0 && (
                      <div className="border-t border-white/10 px-6 py-4">
                        <div className="flex justify-between text-lg mb-4">
                          <span>Total</span>
                          <span className="font-light">${totalPrice}</span>
                        </div>
                        <button
                          onClick={handleCheckout}
                          className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white py-3 rounded-xl font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition"
                        >
                          Checkout
                        </button>
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}