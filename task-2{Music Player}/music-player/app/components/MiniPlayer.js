'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Save, 
  Heart, 
  Maximize2,
  ListMusic,
  X
} from 'lucide-react';
import { useAudio } from '@/context/AudioContext';

export default function MiniPlayer() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    playlist,
    togglePlay,
    playNext,
    playPrevious,
    seek,
    changeVolume,
    saveCurrentPlaylist,
  } = useAudio();

  const router = useRouter();
  const pathname = usePathname();
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [playlistName, setPlaylistName] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const volumeRef = useRef(null);

  // Click outside to close volume popup
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (volumeRef.current && !volumeRef.current.contains(event.target)) {
        setShowVolume(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Don't show mini player on the full player page or when no track
  if (pathname === '/player' || !currentTrack) {
    return null;
  }

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

  const handleSavePlaylist = () => {
    if (playlistName.trim() && saveCurrentPlaylist) {
      saveCurrentPlaylist(playlistName);
      setPlaylistName('');
      setShowSaveDialog(false);
      alert('Playlist saved successfully!');
    }
  };

  return (
    <>
      {/* Main Mini Player */}
      <div className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ${isExpanded ? 'h-48' : 'h-20'}`}>
        {/* Progress Bar */}
        <div className="relative h-1 bg-gradient-to-r from-transparent via-zinc-700 to-transparent">
          <div
            className="absolute inset-0 cursor-pointer group"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const percent = (e.clientX - rect.left) / rect.width;
              seek(percent * duration);
            }}
          >
            <div className="absolute inset-0 bg-zinc-800">
              <div
                className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 relative group-hover:from-purple-400 group-hover:via-blue-400 transition-all"
                style={{ width: `${progressPercentage}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg" />
              </div>
            </div>
          </div>
        </div>

        {/* Player Container */}
        <div className={`bg-gradient-to-b from-zinc-900/95 via-zinc-900/90 to-black/95 backdrop-blur-xl border-t border-zinc-800 h-full transition-all duration-300 ${isExpanded ? 'p-4' : 'px-4 py-3'}`}>
          {/* Expanded View */}
          {isExpanded ? (
            <div className="flex flex-col h-full">
              {/* Expanded Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Image
                    src={currentTrack.imageUrl || '/default-cover.jpg'}
                    alt={currentTrack.title}
                    width={60}
                    height={60}
                    className="rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-lg truncate">{currentTrack.title}</h3>
                    <p className="text-sm text-zinc-400">{currentTrack.artist}</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-zinc-400 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Expanded Controls */}
              <div className="flex-1 flex flex-col justify-center">
                {/* Time Info */}
                <div className="flex items-center justify-between text-sm text-zinc-400 mb-2">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>

                {/* Progress Bar */}
                <div
                  className="relative h-2 bg-zinc-800 rounded-full mb-4 cursor-pointer group"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    seek(percent * duration);
                  }}
                >
                  <div
                    className="absolute h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full group-hover:from-purple-400 group-hover:to-blue-400 transition-all"
                    style={{ width: `${progressPercentage}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg" />
                  </div>
                </div>

                {/* Advanced Controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => {}}
                      className="text-zinc-400 hover:text-red-400 transition"
                    >
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={playPrevious}
                      className="text-zinc-400 hover:text-white transition"
                    >
                      <SkipBack className="w-6 h-6" />
                    </button>

                    <button
                      onClick={togglePlay}
                      className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 hover:scale-105 transition-all shadow-lg"
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6" fill="white" />
                      ) : (
                        <Play className="w-6 h-6 ml-0.5" fill="white" />
                      )}
                    </button>

                    <button
                      onClick={playNext}
                      className="text-zinc-400 hover:text-white transition"
                    >
                      <SkipForward className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setShowSaveDialog(true)}
                      className="text-zinc-400 hover:text-white transition"
                    >
                      <Save className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Collapsed View */
            <div className="flex items-center justify-between gap-4 h-full">
              {/* Left: Track Info */}
              <div
                className="flex items-center gap-3 flex-1 cursor-pointer min-w-0 group"
                onClick={() => router.push('/player')}
              >
                <div className="relative w-12 h-12">
                  <Image
                    src={currentTrack.imageUrl || '/default-cover.jpg'}
                    alt={currentTrack.title}
                    fill
                    className="rounded-lg object-cover"
                  />
                  {isPlaying && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex gap-0.5">
                        <div className="w-1 h-3 bg-purple-500 rounded-full animate-pulse" />
                        <div className="w-1 h-3 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                        <div className="w-1 h-3 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-sm truncate group-hover:text-white transition-colors">
                    {currentTrack.title}
                  </p>
                  <p className="text-xs text-zinc-400 truncate group-hover:text-zinc-300 transition-colors">
                    {currentTrack.artist}
                  </p>
                </div>
              </div>

              {/* Center: Basic Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={playPrevious}
                  className="hidden sm:block text-zinc-400 hover:text-white transition"
                >
                  <SkipBack className="w-5 h-5" />
                </button>

                <button
                  onClick={togglePlay}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 hover:scale-105 transition-all shadow-lg"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" fill="white" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" fill="white" />
                  )}
                </button>

                <button
                  onClick={playNext}
                  className="hidden sm:block text-zinc-400 hover:text-white transition"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
              </div>

              {/* Right: Additional Controls */}
              <div className="flex items-center gap-4 flex-1 justify-end">
                {/* Time Display */}
                <span className="hidden md:inline text-xs text-zinc-400">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>

                {/* Expand Button */}
                <button
                  onClick={() => setIsExpanded(true)}
                  className="text-zinc-400 hover:text-white transition"
                  title="Expand player"
                >
                  <Maximize2 className="w-5 h-5" />
                </button>

                {/* Volume Control */}
                <div className="relative" ref={volumeRef}>
                  <button
                    onClick={() => setShowVolume(!showVolume)}
                    className="text-zinc-400 hover:text-white transition"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                  
                  {showVolume && (
                    <div className="absolute bottom-full right-0 mb-2 p-3 bg-zinc-900/95 backdrop-blur-xl border border-zinc-800 rounded-lg shadow-xl">
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={(e) => changeVolume(parseFloat(e.target.value))}
                        className="w-32 h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg"
                        orient="vertical"
                      />
                    </div>
                  )}
                </div>

                {/* Playlist Button */}
                {playlist.length > 0 && (
                  <button
                    onClick={() => setShowSaveDialog(true)}
                    className="hidden lg:flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition px-3 py-1.5 rounded-full bg-zinc-800/50 hover:bg-zinc-800"
                  >
                    <ListMusic className="w-3.5 h-3.5" />
                    <span>{playlist.length}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Save Playlist Dialog */}
      {showSaveDialog && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-60 backdrop-blur-sm"
          onClick={() => setShowSaveDialog(false)}
        >
          <div
            className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-8 w-full max-w-md border border-zinc-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Save Playlist</h3>
              <button
                onClick={() => setShowSaveDialog(false)}
                className="text-zinc-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4 p-4 bg-zinc-900/50 rounded-xl">
                <Image
                  src={currentTrack.imageUrl || '/default-cover.jpg'}
                  alt={currentTrack.title}
                  width={48}
                  height={48}
                  className="rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="font-medium">{currentTrack.title}</p>
                  <p className="text-sm text-zinc-400">+ {playlist.length - 1} more tracks</p>
                </div>
              </div>
              
              <input
                type="text"
                value={playlistName}
                onChange={(e) => setPlaylistName(e.target.value)}
                placeholder="My Awesome Playlist"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                onKeyPress={(e) => e.key === 'Enter' && handleSavePlaylist()}
                autoFocus
              />
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowSaveDialog(false)}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 py-3 rounded-xl transition font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePlaylist}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 py-3 rounded-xl transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!playlistName.trim()}
              >
                Save Playlist
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}