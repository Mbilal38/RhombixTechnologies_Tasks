'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@/context/UserContext';
import { getUserBookings } from '@/app/actions/bookingActions';
import Link from 'next/link';
import { Calendar, MapPin, Plane, Hotel, Settings, User, LogOut, ChevronRight, Menu, X } from 'lucide-react';

export default function UserDashboard() {
  const { user, logout } = useUser();
  const [activeSection, setActiveSection] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (user) loadBookings();
  }, [user]);

  const loadBookings = async () => {
    if (!user?.id) return;
    setLoading(true);
    const result = await getUserBookings(user.id);
    if (result.success) {
      setBookings(result.bookings);
    } else {
      console.error('Failed to load bookings:', result.error);
    }
    setLoading(false);
  };

  const upcoming = bookings.filter(b => new Date(b.departureDate || b.checkInDate) >= new Date() && b.status !== 'Cancelled');
  const past = bookings.filter(b => new Date(b.departureDate || b.checkInDate) < new Date() || b.status === 'Cancelled');

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Pending': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Cancelled': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const renderBookingCard = (booking, isPast = false) => {
    let title = booking.airline || booking.hotelName || (booking.travelType === 'Flight' ? 'Flight Booking' : 'Hotel Booking');
    let subtitle = booking.flightNumber || booking.roomType || '';

    const dateDisplay = booking.departureDate
      ? new Date(booking.departureDate).toLocaleDateString()
      : booking.checkInDate && booking.checkOutDate
      ? `${new Date(booking.checkInDate).toLocaleDateString()} → ${new Date(booking.checkOutDate).toLocaleDateString()}`
      : 'Dates not available';

    return (
      <div
        key={booking._id}
        className={`bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-500/30 transition group ${isPast ? 'opacity-60' : ''}`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600 to-amber-500 flex items-center justify-center">
              {booking.travelType === 'Flight' ? <Plane className="w-6 h-6 text-white" /> : <Hotel className="w-6 h-6 text-white" />}
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-medium truncate">{title}</h3>
              {subtitle && <p className="text-sm text-gray-400 truncate">{subtitle}</p>}
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
            {booking.status}
          </span>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-gray-300">
            <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <span className="text-sm">{booking.origin} → {booking.destination}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <span className="text-sm">{dateDisplay}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div>
            <p className="text-2xl font-semibold">${booking.price}</p>
            <p className="text-xs text-gray-500">
              {booking.guests || booking.passengers} {booking.travelType === 'Hotel' ? 'guest(s)' : 'passenger(s)'}
            </p>
          </div>
          <button className="text-amber-500 hover:text-amber-400 flex items-center gap-1">
            View Details <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  if (!user) {
    return <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">Please log in</div>;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-20 w-64 border-r border-white/10 bg-black/50 backdrop-blur-xl transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0
        `}
      >
        <div className="p-6">
          <div className="mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-600 to-amber-500 flex items-center justify-center mb-3">
              <span className="text-2xl font-semibold">{user?.name?.charAt(0).toUpperCase()}</span>
            </div>
            <h2 className="text-lg font-semibold">{user?.name}</h2>
            <p className="text-sm text-gray-400">{user?.email}</p>
          </div>
          <nav className="space-y-2">
            {[
              { id: 'bookings', icon: Calendar, label: 'My Bookings' },
              { id: 'profile', icon: User, label: 'Profile' },
              { id: 'settings', icon: Settings, label: 'Settings' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
            <Link
              href="/"
              onClick={() => setIsSidebarOpen(false)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all"
            >
              <Calendar className="w-5 h-5" />
              Explore Trips
            </Link>
            <Link
              href="/checkout"
              onClick={() => setIsSidebarOpen(false)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all"
            >
              <Plane className="w-5 h-5" />
              Book a Trip
            </Link>
            <button
              onClick={() => {
                logout();
                setIsSidebarOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all mt-8"
            >
              <LogOut className="w-5 h-5" /> Logout
            </button>
          </nav>
        </div>
      </div>

      {/* Backdrop for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-10 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="md:ml-64">
        {/* Mobile header with hamburger button */}
        <div className="md:hidden flex items-center gap-4 p-4 border-b border-white/10 bg-black/30">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-light">Dashboard</h1>
        </div>

        {/* Content area */}
        <div className="p-4 sm:p-6 md:p-8">
          {activeSection === 'bookings' && (
            <div>
              <h1 className="text-3xl sm:text-4xl font-light mb-2">My Bookings</h1>
              <p className="text-gray-400 mb-8">Manage your travel itinerary</p>

              {loading ? (
                <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div></div>
              ) : bookings.length === 0 ? (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-12 text-center">
                  <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg mb-2">No bookings yet</p>
                  <p className="text-gray-500 mb-6">Start planning your next adventure!</p>
                  <Link
                    href="/"
                    className="inline-block px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-xl font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition"
                  >
                    Search Trips
                  </Link>
                </div>
              ) : (
                <>
                  <div className="mb-12">
                    <h2 className="text-xl sm:text-2xl font-light mb-6">Upcoming Trips ({upcoming.length})</h2>
                    {upcoming.length > 0 ? (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {upcoming.map(booking => renderBookingCard(booking))}
                      </div>
                    ) : (
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-12 text-center">
                        <p className="text-gray-400">No upcoming trips</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-light mb-6">Past Trips ({past.length})</h2>
                    {past.length > 0 ? (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {past.map(booking => renderBookingCard(booking, true))}
                      </div>
                    ) : (
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-12 text-center">
                        <p className="text-gray-400">No past trips</p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {activeSection === 'profile' && (
            <div>
              <h1 className="text-3xl sm:text-4xl font-light mb-8">Profile</h1>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 max-w-2xl">
                <div className="space-y-6">
                  <div><label className="block text-sm text-gray-400 mb-2">Name</label><div className="text-white text-lg">{user?.name}</div></div>
                  <div><label className="block text-sm text-gray-400 mb-2">Email</label><div className="text-white text-lg">{user?.email}</div></div>
                  <div><label className="block text-sm text-gray-400 mb-2">Account Type</label><div className="text-white text-lg">{user?.isAdmin ? 'Administrator' : 'Standard User'}</div></div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'settings' && (
            <div>
              <h1 className="text-3xl sm:text-4xl font-light mb-8">Settings</h1>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8">
                <p className="text-gray-400">Settings panel coming soon...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}