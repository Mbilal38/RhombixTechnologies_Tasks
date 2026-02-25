'use client';

import { useState } from 'react';

export default function FilterSidebar({ onFilterChange }) {
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [stops, setStops] = useState('any');

  const handleApply = () => {
    onFilterChange({ priceRange, stops });
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h3 className="text-xl font-light mb-6">Filters</h3>

      <div className="space-y-6">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Price Range</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
              className="w-24 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white"
              min="0"
            />
            <span>-</span>
            <input
              type="number"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
              className="w-24 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white"
              min="0"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Stops</label>
          <select
            value={stops}
            onChange={(e) => setStops(e.target.value)}
            className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white"
          >
            <option value="any">Any</option>
            <option value="0">Non-stop</option>
            <option value="1">1 Stop</option>
            <option value="2+">2+ Stops</option>
          </select>
        </div>

        <button
          onClick={handleApply}
          className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white py-3 rounded-lg font-medium hover:shadow-2xl hover:shadow-amber-500/30 transition"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}