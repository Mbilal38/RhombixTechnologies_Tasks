'use client';

import TrackCard from './TrackCard';
import Link from 'next/link';
import { ChevronRight, Music } from 'lucide-react';

export default function CategoryRow({ category, tracks }) {
  if (!tracks || tracks.length === 0) return null;

  const getCategoryColor = (category) => {
    const colors = {
      'Pop': 'from-pink-600 to-rose-600',
      'Lo-fi': 'from-emerald-600 to-teal-600',
      'Rock': 'from-orange-600 to-red-600',
      'Hip Hop': 'from-purple-600 to-indigo-600',
      'Jazz': 'from-amber-600 to-yellow-600',
      'Classical': 'from-blue-600 to-cyan-600',
      'Electronic': 'from-violet-600 to-purple-600',
      'All': 'from-gray-600 to-zinc-600',
    };
    return colors[category] || 'from-purple-600 to-blue-600';
  };

  return (
    <div className="group">
      {/* Header with gradient */}
      <div className="flex items-center justify-between mb-6 px-2">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-10 rounded-full bg-gradient-to-b ${getCategoryColor(category)}`} />
          <div>
            <h3 className="text-2xl font-bold tracking-tight">{category}</h3>
            <p className="text-sm text-zinc-400">{tracks.length} tracks available</p>
          </div>
        </div>
        <Link
          href={`/category/${category.toLowerCase().replace(/ /g, '-')}`}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 text-sm text-zinc-300 hover:text-white transition-all"
        >
          <span>View all</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Vertical list of tracks */}
      <div className="space-y-3">
        {tracks.slice(0, 5).map((track, index) => (
          <div 
            key={track._id} 
            className="transform transition-all duration-300 hover:scale-[1.02]"
          >
            <TrackCard 
              track={track} 
              trackList={tracks} 
              showCategory={false}
              index={index}
            />
          </div>
        ))}
      </div>

      {/* View More Button */}
      {tracks.length > 5 && (
        <div className="mt-6 text-center">
          <Link
            href={`/category/${category.toLowerCase().replace(/ /g, '-')}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all group"
          >
            <Music className="w-4 h-4" />
            <span>View all {tracks.length} tracks</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </div>
  );
}