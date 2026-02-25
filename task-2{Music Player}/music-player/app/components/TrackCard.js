'use client';

import { useAudio } from '@/context/AudioContext';
import { Play, Pause, MoreVertical, Heart, Clock, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

export default function TrackCard({ track, trackList = [], showCategory = true, showLanguage = true, index = 0 }) {
  const { currentTrack, isPlaying, playTrack } = useAudio();
  const [isHovered, setIsHovered] = useState(false);

  const isCurrentTrack = currentTrack?._id === track._id;
  const isThisPlaying = isCurrentTrack && isPlaying;

  const handlePlay = (e) => {
    e.stopPropagation();
    playTrack(track, trackList);
  };

  // Format duration
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Get genre/language color
  const getColor = (type) => {
    const colors = {
      'Pop': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      'Lo-fi': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      'Rock': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      'Hip Hop': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Jazz': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      'English': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Urdu/Hindi': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Spanish': 'bg-red-500/20 text-red-400 border-red-500/30',
    };
    return colors[type] || 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30';
  };

  return (
    <div 
      className={`group relative bg-gradient-to-br from-zinc-900/50 to-black/50 border rounded-xl p-4 hover:from-zinc-800/50 hover:to-black/70 transition-all duration-300 cursor-pointer overflow-hidden
        ${isCurrentTrack ? 'border-purple-500/50' : 'border-zinc-800 hover:border-zinc-700'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background animation */}
      <div className={`absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isCurrentTrack ? 'opacity-100' : ''}`} />
      
      <div className="relative flex items-center gap-4">
        {/* Track number */}
        <div className="w-8 flex-shrink-0 flex items-center justify-center">
          <div className="relative w-6 h-6">
            {isThisPlaying ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex items-center gap-0.5">
                  <div className="w-1 h-3 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
                  <div className="w-1 h-3 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
                  <div className="w-1 h-3 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            ) : (
              <span className="text-base font-medium text-zinc-500 group-hover:text-zinc-300 transition-colors">
                {index + 1}
              </span>
            )}
          </div>
        </div>

        {/* Album Art */}
        <div className="relative w-12 h-12 flex-shrink-0">
          <div className="relative w-full h-full overflow-hidden rounded-lg">
            <Image
              src={track.imageUrl || '/default-cover.jpg'}
              alt={track.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="48px"
            />
            
            {/* Play overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
              <button
                onClick={handlePlay}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 transition-all transform scale-90 group-hover:scale-100"
              >
                {isThisPlaying ? (
                  <Pause className="w-3 h-3 text-black" />
                ) : (
                  <Play className="w-3 h-3 ml-0.5 text-black" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-medium truncate ${isCurrentTrack ? 'text-white' : 'text-zinc-200'}`}>
              {track.title}
            </h3>
            {index < 3 && (
              <span className="text-xs px-1.5 py-0.5 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 rounded">
                {index === 0 ? '🔥' : index === 1 ? '✨' : '⭐'}
              </span>
            )}
          </div>
          
          <p className="text-sm text-zinc-400 truncate">{track.artist}</p>
          
          {/* Category/Language tags */}
          <div className="flex flex-wrap gap-2 mt-2">
            {showCategory && track.category && (
              <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${getColor(track.category)}`}>
                {track.category}
              </span>
            )}
            
            {showLanguage && track.language && (
              <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${getColor(track.language)}`}>
                {track.language}
              </span>
            )}
          </div>
        </div>

        {/* Right side info */}
        <div className="flex items-center gap-4">
          {/* Duration */}
          <div className="flex items-center gap-1 text-sm text-zinc-500">
            <Clock className="w-3 h-3" />
            {/* <span className="text-xs">{formatDuration(track.duration )}</span> */}
          </div>
          
          {/* Action buttons */}
          <div className={`flex items-center gap-1 transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
            <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
              <Heart className="w-4 h-4 text-zinc-400 hover:text-red-400" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
              <MoreVertical className="w-4 h-4 text-zinc-400 hover:text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress bar (when playing) */}
      {isCurrentTrack && (
        <div className="mt-3 h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" 
               style={{ width: '30%' }} />
        </div>
      )}
    </div>
  );
}