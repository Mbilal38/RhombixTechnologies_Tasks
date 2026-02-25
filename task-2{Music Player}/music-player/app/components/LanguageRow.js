'use client';

import TrackCard from './TrackCard';
import Link from 'next/link';
import { ChevronRight, Globe, Music } from 'lucide-react';

export default function LanguageRow({ language, tracks }) {
  if (!tracks || tracks.length === 0) return null;

  const getLanguageColor = (language) => {
    const colors = {
      'English': 'from-blue-600 to-cyan-600',
      'Urdu/Hindi': 'from-green-600 to-emerald-600',
      'Spanish': 'from-red-600 to-orange-600',
      'French': 'from-blue-600 to-indigo-600',
      'Korean': 'from-pink-600 to-rose-600',
      'Japanese': 'from-red-600 to-pink-600',
      'Arabic': 'from-green-600 to-teal-600',
    };
    return colors[language] || 'from-purple-600 to-blue-600';
  };

  const getLanguageFlag = (language) => {
    const flags = {
      'English': '🇺🇸',
      'Urdu/Hindi': '🇮🇳',
      'Spanish': '🇪🇸',
      'French': '🇫🇷',
      'Korean': '🇰🇷',
      'Japanese': '🇯🇵',
      'Arabic': '🇸🇦',
    };
    return flags[language] || '🌍';
  };

  return (
    <div className="group">
      {/* Header with language info */}
      <div className="flex items-center justify-between mb-6 px-2">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getLanguageColor(language)} flex items-center justify-center`}>
            <span className="text-2xl">{getLanguageFlag(language)}</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-tight">{language}</h3>
            <p className="text-sm text-zinc-400">Music from around the world</p>
          </div>
        </div>
        <Link
          href={`/language/${language.toLowerCase().replace(/[\/ ]/g, '-')}`}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 text-sm text-zinc-300 hover:text-white transition-all"
        >
          <span>Explore all</span>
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
              showLanguage={false}
              index={index}
            />
          </div>
        ))}
      </div>

      {/* View More Button */}
      {tracks.length > 5 && (
        <div className="mt-6 text-center">
          <Link
            href={`/language/${language.toLowerCase().replace(/[\/ ]/g, '-')}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all group"
          >
            <Globe className="w-4 h-4" />
            <span>View all {tracks.length} {language} tracks</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </div>
  );
}