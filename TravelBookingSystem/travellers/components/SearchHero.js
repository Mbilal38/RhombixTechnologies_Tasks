'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plane, Hotel, MapPin, Calendar, Users, Search, AlertCircle } from 'lucide-react';

export default function SearchHero() {
  const [activeTab, setActiveTab] = useState('flights');
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    departureDate: '',
    returnDate: '',
    checkOut: '',
    passengers: '1',
  });

  const router = useRouter();

  // Sanitize input to prevent XSS
  const sanitizeInput = (value) => {
    return value
      .trim()
      .replace(/[<>]/g, '') // Remove angle brackets
      .slice(0, 100); // Limit length
  };

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Get minimum return date (1 day after departure for flights, same as departure for hotels)
  const getMinReturnDate = (departureDate, type = 'flight') => {
    if (!departureDate) return getTodayDate();
    
    const departure = new Date(departureDate);
    const minDate = new Date(departure);
    
    if (type === 'flight') {
      minDate.setDate(minDate.getDate() + 1); // At least 1 day later for return flights
    } else {
      minDate.setDate(minDate.getDate()); // Same day for hotels
    }
    
    return minDate.toISOString().split('T')[0];
  };

  // Validate all search inputs
  const validateSearch = () => {
    setSearchError('');

    // Check required fields
    if (!searchData.to.trim()) {
      setSearchError('Destination is required');
      return false;
    }

    if (!searchData.departureDate) {
      setSearchError('Departure/Check-in date is required');
      return false;
    }

    // Validate departure date is in future
    const departDate = new Date(searchData.departureDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (departDate < today) {
      setSearchError('Departure date must be in the future');
      return false;
    }

    // Flight-specific validation
    if (activeTab === 'flights') {
      if (!searchData.from.trim()) {
        setSearchError('Departure location is required for flights');
        return false;
      }

      if (searchData.from.trim().toLowerCase() === searchData.to.trim().toLowerCase()) {
        setSearchError('Departure and destination cannot be the same');
        return false;
      }

      // Optional: Validate return date if provided
      if (searchData.returnDate) {
        const returnDate = new Date(searchData.returnDate);
        if (returnDate <= departDate) {
          setSearchError('Return date must be after departure date');
          return false;
        }

        // Check max trip duration (90 days)
        const daysDifference = Math.ceil((returnDate - departDate) / (1000 * 60 * 60 * 24));
        if (daysDifference > 365) {
          setSearchError('Trip duration cannot exceed 1 year');
          return false;
        }
      }
    }

    // Hotel-specific validation
    if (activeTab === 'hotels') {
      if (!searchData.checkOut) {
        setSearchError('Check-out date is required for hotels');
        return false;
      }

      const checkOutDate = new Date(searchData.checkOut);
      if (checkOutDate <= departDate) {
        setSearchError('Check-out date must be after check-in date');
        return false;
      }

      // Check max stay duration (365 days)
      const daysDifference = Math.ceil((checkOutDate - departDate) / (1000 * 60 * 60 * 24));
      if (daysDifference > 365) {
        setSearchError('Stay duration cannot exceed 365 days');
        return false;
      }
    }

    // Validate number of passengers/guests
    const numPassengers = parseInt(searchData.passengers);
    if (numPassengers < 1 || numPassengers > 9) {
      setSearchError('Number of passengers must be between 1 and 9');
      return false;
    }

    return true;
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!validateSearch()) {
      return;
    }

    setIsSearching(true);

    try {
      const params = new URLSearchParams({
        type: activeTab,
        destination: sanitizeInput(searchData.to),
        passengers: searchData.passengers,
      });

      if (activeTab === 'flights') {
        params.append('origin', sanitizeInput(searchData.from));
        params.append('date', searchData.departureDate);
        if (searchData.returnDate) {
          params.append('returnDate', searchData.returnDate);
        }
      } else {
        params.append('date', searchData.departureDate); // check-in
        params.append('checkOut', searchData.checkOut);
      }

      // Simulate a slight delay to show searching state
      await new Promise((resolve) => setTimeout(resolve, 300));

      router.push(`/search?${params.toString()}`);
    } catch (error) {
      console.error('Search error:', error);
      setSearchError('An error occurred while searching. Please try again.');
      setIsSearching(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchError('');
    // Reset form when switching tabs
    setSearchData({
      from: '',
      to: '',
      departureDate: '',
      returnDate: '',
      checkOut: '',
      passengers: '1',
    });
  };

  const handleInputChange = (field, value) => {
    if (field === 'to' || field === 'from') {
      value = sanitizeInput(value);
    }
    setSearchData({ ...searchData, [field]: value });
    // Clear error when user starts typing
    if (searchError) setSearchError('');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-4 bg-gradient-to-r from-white via-amber-100 to-white bg-clip-text text-transparent">
            Discover the World
          </h1>
          <p className="text-xl text-gray-400">
            Curated journeys for the discerning traveler
          </p>
        </div>

        {/* Search Card */}
        <div className="max-w-4xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl mb-20">
          {/* Tab Buttons */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => handleTabChange('flights')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                activeTab === 'flights'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-lg shadow-amber-500/30'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Plane size={20} /> Flights
            </button>
            <button
              onClick={() => handleTabChange('hotels')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                activeTab === 'hotels'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-lg shadow-amber-500/30'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Hotel size={20} /> Hotels
            </button>
          </div>

          {/* Error Message */}
          {searchError && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{searchError}</span>
            </div>
          )}

          {/* Search Form */}
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {/* From (Flights Only) */}
              {activeTab === 'flights' && (
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" />
                  <input
                    type="text"
                    placeholder="From"
                    value={searchData.from}
                    onChange={(e) => handleInputChange('from', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all"
                    required={activeTab === 'flights'}
                    disabled={isSearching}
                    autoComplete="off"
                  />
                </div>
              )}

              {/* To (Destination) */}
              <div className="relative group">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" />
                <input
                  type="text"
                  placeholder={activeTab === 'flights' ? 'To' : 'Destination'}
                  value={searchData.to}
                  onChange={(e) => handleInputChange('to', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all"
                  required
                  disabled={isSearching}
                  autoComplete="off"
                />
              </div>

              {/* Departure / Check-in Date */}
              <div className="relative group">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" />
                <input
                  type="date"
                  value={searchData.departureDate}
                  onChange={(e) => handleInputChange('departureDate', e.target.value)}
                  min={getTodayDate()}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all [color-scheme:dark]"
                  required
                  disabled={isSearching}
                  title={activeTab === 'flights' ? 'Departure date' : 'Check-in date'}
                />
              </div>

              {/* Return/Checkout Date */}
              {activeTab === 'hotels' && (
                <div className="relative group">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" />
                  <input
                    type="date"
                    placeholder="Check-out"
                    value={searchData.checkOut}
                    onChange={(e) => handleInputChange('checkOut', e.target.value)}
                    min={getMinReturnDate(searchData.departureDate, 'hotel')}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all [color-scheme:dark]"
                    required={activeTab === 'hotels'}
                    disabled={isSearching}
                    title="Check-out date"
                  />
                </div>
              )}

              {/* Passengers/Guests */}
              <div className="relative group">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" />
                <select
                  value={searchData.passengers}
                  onChange={(e) => handleInputChange('passengers', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all appearance-none cursor-pointer"
                  disabled={isSearching}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <option key={num} value={num} className="bg-[#1a1a1a]">
                      {num} {activeTab === 'flights' ? (num === 1 ? 'Passenger' : 'Passengers') : num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Optional: Return Date for Flights */}
            {activeTab === 'flights' && (
              <div className="mb-6 max-w-xs">
                <label className="block text-xs text-gray-400 mb-2">Return Date (Optional)</label>
                <div className="relative group">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" />
                  <input
                    type="date"
                    value={searchData.returnDate}
                    onChange={(e) => handleInputChange('returnDate', e.target.value)}
                    min={getMinReturnDate(searchData.departureDate, 'flight')}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500/50 focus:bg-white/10 transition-all [color-scheme:dark]"
                    disabled={isSearching || !searchData.departureDate}
                    title="Return date (optional for one-way)"
                  />
                </div>
              </div>
            )}

            {/* Search Button */}
            <button
              type="submit"
              disabled={isSearching}
              className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white py-4 rounded-2xl font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSearching ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Search {activeTab === 'flights' ? 'Flights' : 'Hotels'}
                </>
              )}
            </button>
          </form>

          {/* Info Section */}
          <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-gray-400">
              {activeTab === 'flights' 
                ? '✓ Find and compare thousands of flights from trusted airlines worldwide'
                : '✓ Browse luxury hotels and resorts at the best prices'}
            </p>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-light text-amber-500">24/7</p>
              <p className="text-sm text-gray-400">Customer Support</p>
            </div>
            <div>
              <p className="text-3xl font-light text-amber-500">100%</p>
              <p className="text-sm text-gray-400">Secure Booking</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-3xl font-light text-amber-500">50k+</p>
              <p className="text-sm text-gray-400">Happy Travelers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}