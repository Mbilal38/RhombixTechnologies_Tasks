import { UserProvider } from '@/context/UserContext';
import { BookingProvider } from '@/context/BookingContext';
import { CartProvider } from '@/context/CartContext';
import { PassengersProvider } from '@/context/PassengersContext';  // ✅ ADD THIS
import './globals.css';

export const metadata = {
  title: 'Voyager - Luxury Travel Booking',
  description: 'Curated journeys for the discerning traveler',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0a0a0a] text-white">
        <UserProvider>
          <BookingProvider>
            <CartProvider>
              <PassengersProvider> 
                {children}
              </PassengersProvider>
            </CartProvider>
          </BookingProvider>
        </UserProvider>
      </body>
    </html>
  );
}