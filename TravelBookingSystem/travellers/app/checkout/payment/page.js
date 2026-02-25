'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useUser } from '@/context/UserContext';
import { usePassengers } from '@/context/PassengersContext';
import { saveBooking } from '@/app/actions/bookingActions';
import { CreditCard, Lock, AlertCircle, CheckCircle2, Loader } from 'lucide-react';

export default function CheckoutPaymentPage() {
  const router = useRouter();
  const { items, clearCart, totalPrice } = useCart();
  const { user } = useUser();
  const { passengers } = usePassengers(); // ✅ FIXED: Call at component level, not in event handler
  
  // Form states
  const [cardData, setCardData] = useState({
    cardNumber: '4242 4242 4242 4242',
    expiry: '12/28',
    cvv: '123',
    cardName: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [bookingProgress, setBookingProgress] = useState({ current: 0, total: 0 });

  // Validate on mount
  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
      return;
    }

    if (!user) {
      setError('You must be logged in to proceed with payment');
      setTimeout(() => router.push('/login'), 2000);
      return;
    }

    if (!passengers || passengers.length === 0) {
      setError('Passenger information is required');
      setTimeout(() => router.push('/checkout/passengers'), 2000);
      return;
    }

    setBookingProgress({ current: 0, total: items.length });
  }, [items, user, passengers, router]);

  // Validate card fields
  const validateForm = () => {
    const errors = {};

    if (!cardData.cardName.trim()) {
      errors.cardName = 'Cardholder name is required';
    }

    // Simple card number validation (Luhn algorithm would be better)
    const cardNum = cardData.cardNumber.replace(/\s/g, '');
    if (cardNum.length !== 16) {
      errors.cardNumber = 'Card number must be 16 digits';
    }

    // Validate expiry format MM/YY
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expiryRegex.test(cardData.expiry)) {
      errors.expiry = 'Expiry must be MM/YY format';
    }

    // Validate expiry not in past
    const [month, year] = cardData.expiry.split('/');
    const expireDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
    if (expireDate < new Date()) {
      errors.expiry = 'Card has expired';
    }

    // Validate CVV
    if (!/^\d{3,4}$/.test(cardData.cvv)) {
      errors.cvv = 'CVV must be 3-4 digits';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\s/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    
    // Format with spaces every 4 digits
    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardData({ ...cardData, cardNumber: formatted });
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    setCardData({ ...cardData, expiry: value });
  };

  const handleCVVChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setCardData({ ...cardData, cvv: value });
  };

  const createBooking = async (item, index) => {
    try {
      const bookingData = {
        userId: user.id,
        price: item.price,
        status: 'Confirmed',
      };

      if (item.travelType === 'Flight') {
        // ✅ FIXED: Use correct field names for flights
        const bookingPayload = {
          ...bookingData,
          travelType: 'Flight',
          origin: item.origin || '',
          destination: item.destination || '',
          departureDate: item.departureTime || item.departureDate, // Handle both possible field names
          returnDate: item.returnTime || item.returnDate || null,
          passengers: item.passengers || 1,
          flightNumber: item.flightNumber || '',
          airline: item.airline || '',
        };

        // Validate required fields
        if (!bookingPayload.origin || !bookingPayload.destination || !bookingPayload.departureDate) {
          throw new Error(`Flight ${index + 1}: Missing required flight information`);
        }

        return await saveBooking(bookingPayload);
      } else if (item.travelType === 'Hotel') {
        // Hotel booking
        const bookingPayload = {
          ...bookingData,
          travelType: 'Hotel',
          origin: item.destination || '', // Hotels don't have origin, use destination
          destination: item.destination || '',
          checkInDate: item.checkInDate,
          checkOutDate: item.checkOutDate,
          guests: item.guests || 1,
          numberOfRooms: item.numberOfRooms || 1,
          hotelName: item.name || item.hotelName || '',
        };

        // Validate required fields
        if (!bookingPayload.destination || !bookingPayload.checkInDate || !bookingPayload.checkOutDate) {
          throw new Error(`Hotel ${index + 1}: Missing required hotel information`);
        }

        // Validate check-out is after check-in
        const checkIn = new Date(bookingPayload.checkInDate);
        const checkOut = new Date(bookingPayload.checkOutDate);
        if (checkOut <= checkIn) {
          throw new Error(`Hotel ${index + 1}: Check-out date must be after check-in date`);
        }

        return await saveBooking(bookingPayload);
      } else {
        throw new Error(`Unknown travel type: ${item.travelType}`);
      }
    } catch (error) {
      console.error(`Error creating booking ${index + 1}:`, error);
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validate form
    if (!validateForm()) {
      setError('Please fix the errors in the form');
      return;
    }

    // Final validation checks
    if (!user?.id) {
      setError('User information missing. Please log in again.');
      return;
    }

    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }

    if (!passengers || passengers.length === 0) {
      setError('Passenger information is missing');
      return;
    }

    setLoading(true);
    setBookingProgress({ current: 0, total: items.length });

    try {
      const bookingPromises = items.map((item, index) =>
        createBooking(item, index)
          .then((result) => {
            // Update progress
            setBookingProgress((prev) => ({
              ...prev,
              current: prev.current + 1,
            }));
            return result;
          })
          .catch((error) => {
            return {
              success: false,
              error: error.message || `Failed to book ${item.airline || item.name}`,
            };
          })
      );

      const results = await Promise.all(bookingPromises);

      // Check results
      const successfulBookings = results.filter((r) => r.success);
      const failedBookings = results.filter((r) => !r.success);

      if (successfulBookings.length > 0 && failedBookings.length === 0) {
        // All successful
        setSuccess(true);

        // Clear cart and passenger data
        clearCart();
        
        // Redirect after brief delay
        setTimeout(() => {
          router.push(`/booking/confirmation/${successfulBookings[0].booking._id}`);
        }, 1500);
      } else if (successfulBookings.length > 0) {
        // Partial success
        setError(
          `${successfulBookings.length} booking(s) confirmed, but ${failedBookings.length} failed: ${
            failedBookings.map((b) => b.error).join(', ')
          }`
        );
        
        // Still redirect to confirmation with first successful booking
        setTimeout(() => {
          router.push(`/booking/confirmation/${successfulBookings[0].booking._id}`);
        }, 2000);
      } else {
        // All failed
        const errorMessages = failedBookings.map((b) => b.error).join('\n');
        setError(`Payment failed:\n${errorMessages}`);
      }
    } catch (error) {
      console.error('Payment processing error:', error);
      setError(error.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 px-6">
      <div className="max-w-md mx-auto mb-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-light mb-2">Secure Payment</h1>
          <p className="text-gray-400">Complete your booking</p>
        </div>

        {/* Order Summary */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-light mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
            {items.map((item, idx) => (
              <div key={item.cartItemId} className="flex justify-between items-start text-sm pb-3 border-b border-white/5 last:border-0 last:pb-0">
                <div className="flex-1">
                  <p className="font-medium">{item.airline || item.name}</p>
                  <p className="text-xs text-gray-500">
                    {item.origin} → {item.destination}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.travelType === 'Flight'
                      ? new Date(item.departureTime || item.departureDate).toLocaleDateString()
                      : `${new Date(item.checkInDate).toLocaleDateString()} → ${new Date(item.checkOutDate).toLocaleDateString()}`}
                  </p>
                </div>
                <p className="font-light">${item.price}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="flex justify-between text-xl font-light">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-start gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="whitespace-pre-wrap">{error}</div>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                Payment successful! Redirecting to confirmation...
              </div>
            )}

            {/* Cardholder Name */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Cardholder Name</label>
              <input
                type="text"
                value={cardData.cardName}
                onChange={(e) => setCardData({ ...cardData, cardName: e.target.value })}
                placeholder="John Doe"
                className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none transition-colors ${
                  formErrors.cardName
                    ? 'border-red-500/50 focus:border-red-500/50'
                    : 'border-white/10 focus:border-amber-500/50'
                }`}
                disabled={loading}
              />
              {formErrors.cardName && (
                <p className="text-red-400 text-xs mt-1">{formErrors.cardName}</p>
              )}
            </div>

            {/* Card Number */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Card Number</label>
              <div className="relative">
                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={cardData.cardNumber}
                  onChange={handleCardNumberChange}
                  placeholder="4242 4242 4242 4242"
                  maxLength="19"
                  className={`w-full bg-white/5 border rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none transition-colors font-mono ${
                    formErrors.cardNumber
                      ? 'border-red-500/50 focus:border-red-500/50'
                      : 'border-white/10 focus:border-amber-500/50'
                  }`}
                  disabled={loading}
                />
              </div>
              {formErrors.cardNumber && (
                <p className="text-red-400 text-xs mt-1">{formErrors.cardNumber}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">Demo: Use 4242 4242 4242 4242</p>
            </div>

            {/* Expiry and CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Expiry (MM/YY)</label>
                <input
                  type="text"
                  value={cardData.expiry}
                  onChange={handleExpiryChange}
                  placeholder="12/25"
                  maxLength="5"
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none transition-colors font-mono ${
                    formErrors.expiry
                      ? 'border-red-500/50 focus:border-red-500/50'
                      : 'border-white/10 focus:border-amber-500/50'
                  }`}
                  disabled={loading}
                />
                {formErrors.expiry && (
                  <p className="text-red-400 text-xs mt-1">{formErrors.expiry}</p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">CVV</label>
                <div className="relative">
                  <input
                    type="text"
                    value={cardData.cvv}
                    onChange={handleCVVChange}
                    placeholder="123"
                    maxLength="4"
                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none transition-colors font-mono ${
                      formErrors.cvv
                        ? 'border-red-500/50 focus:border-red-500/50'
                        : 'border-white/10 focus:border-amber-500/50'
                    }`}
                    disabled={loading}
                  />
                </div>
                {formErrors.cvv && (
                  <p className="text-red-400 text-xs mt-1">{formErrors.cvv}</p>
                )}
              </div>
            </div>

            {/* Progress Indicator */}
            {loading && bookingProgress.total > 0 && (
              <div className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Processing bookings...</span>
                  <span className="text-sm font-light">
                    {bookingProgress.current} / {bookingProgress.total}
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-amber-600 to-amber-500 h-full transition-all duration-300"
                    style={{
                      width: `${(bookingProgress.current / bookingProgress.total) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Security Notice */}
            <div className="flex items-start gap-2 p-3 bg-white/5 rounded-xl border border-white/10">
              <Lock className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-gray-400">
                This is a demo payment page. No real charges will be made.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || success}
              className={`w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
                loading || success
                  ? 'bg-gray-600 cursor-not-allowed opacity-75'
                  : 'bg-gradient-to-r from-amber-600 to-amber-500 hover:shadow-2xl hover:shadow-amber-500/30'
              } text-white`}
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : success ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Payment Complete
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  Pay ${totalPrice.toFixed(2)}
                </>
              )}
            </button>

            {/* Back Button */}
            <button
              type="button"
              onClick={() => router.back()}
              disabled={loading || success}
              className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 transition text-white disabled:opacity-50"
            >
              Back
            </button>
          </form>
        </div>

        {/* Demo Info */}
        <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs text-gray-400">
            <strong>Demo Mode:</strong> Use any 16-digit card number, future expiry date, and any 3-4 digit CVV.
          </p>
        </div>
      </div>
    </div>
  );
}