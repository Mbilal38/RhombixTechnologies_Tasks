'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  ChevronDown, 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Save,
  Heart,
  Shuffle,
  Repeat,
  ListMusic,
  MoreVertical,
  Share2,
  Download,
  Clock
} from 'lucide-react';
import { useAudio } from '@/context/AudioContext';

export default function PlayerPage() {
  const router = useRouter();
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
    toggleShuffle,
    toggleRepeat,
    isShuffled,
    isRepeating,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
  } = useAudio();

  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [playlistName, setPlaylistName] = useState('');
  const [currentBackground, setCurrentBackground] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const progressBarRef = useRef(null);
  const audioRef = useRef(null);

  // Set liked status based on current track
  useEffect(() => {
    if (currentTrack && isFavorite) {
      setIsLiked(isFavorite(currentTrack._id));
    }
  }, [currentTrack, isFavorite]);

  // Dynamic background based on album art
  useEffect(() => {
    if (currentTrack?.imageUrl) {
      setCurrentBackground(currentTrack.imageUrl);
    }
  }, [currentTrack]);

  if (!currentTrack) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-zinc-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl flex items-center justify-center">
            <Music className="w-12 h-12 text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No Music Playing</h2>
          <p className="text-zinc-400 mb-6">Start playing a track from your library</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl hover:from-purple-500 hover:to-blue-500 transition-all"
          >
            Browse Music
          </button>
        </div>
      </div>
    );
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
    }
  };

  const handleLikeToggle = () => {
    if (currentTrack && addToFavorites && removeFromFavorites && isFavorite) {
      if (isFavorite(currentTrack._id)) {
        removeFromFavorites(currentTrack._id);
      } else {
        addToFavorites(currentTrack._id);
      }
      setIsLiked(!isLiked);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900/30 via-black to-zinc-900 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center blur-3xl opacity-20 scale-110"
          style={{ 
            backgroundImage: `url(${currentBackground || '/default-cover.jpg'})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="p-6 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all group"
          >
            <ChevronDown className="w-5 h-5 text-white group-hover:-translate-y-0.5 transition-transform" />
            <span className="text-sm font-medium">Back</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSaveDialog(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 hover:from-purple-500/30 hover:to-blue-500/30 transition-all"
            >
              <Save className="w-4 h-4" />
              <span className="text-sm font-medium">Save Playlist</span>
            </button>
            
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-6 pt-4 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Album Art & Basic Info */}
            <div className="space-y-8">
              {/* Album Art */}
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src={currentTrack.imageUrl || '/default-cover.jpg'}
                    alt={currentTrack.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Glass effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Playing animation */}
                  {isPlaying && (
                    <div className="absolute top-4 right-4 flex items-center gap-1">
                      <div className="w-1.5 h-3 bg-purple-500 rounded-full animate-pulse" />
                      <div className="w-1.5 h-4 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                      <div className="w-1.5 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                    </div>
                  )}
                </div>
                
                {/* Floating info */}
                <div className="absolute -bottom-6 left-0 right-0 flex justify-center">
                  <div className="inline-flex items-center gap-3 px-4 py-2 bg-black/80 backdrop-blur-xl rounded-full border border-white/10">
                    <Clock className="w-4 h-4 text-zinc-400" />
                    <span className="text-sm font-medium">{formatTime(duration)}</span>
                    <div className="w-1 h-1 bg-zinc-600 rounded-full" />
                    <span className="text-sm text-zinc-400">{currentTrack.category}</span>
                  </div>
                </div>
              </div>

              {/* Track Actions */}
              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={handleLikeToggle}
                  className={`w-12 h-12 flex items-center justify-center rounded-full transition-all ${isLiked ? 'bg-red-500/20 text-red-400' : 'bg-white/5 text-zinc-400 hover:text-red-400 hover:bg-red-500/10'}`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                </button>
                
                <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                  <Share2 className="w-5 h-5" />
                </button>
                
                <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Right: Track Info & Controls */}
            <div className="space-y-8">
              {/* Track Info */}
              <div className="space-y-4">
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold mb-3 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                    {currentTrack.title}
                  </h1>
                  <p className="text-xl text-zinc-300">{currentTrack.artist}</p>
                </div>

                {/* Track Details */}
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1.5 bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
                    {currentTrack.category}
                  </span>
                  <span className="px-3 py-1.5 bg-gradient-to-r from-zinc-800 to-zinc-900 text-zinc-300 rounded-full text-sm font-medium border border-zinc-700">
                    {currentTrack.language}
                  </span>
                  {currentTrack.plays > 0 && (
                    <span className="px-3 py-1.5 bg-gradient-to-r from-amber-600/20 to-orange-600/20 text-amber-300 rounded-full text-sm font-medium border border-amber-500/30 flex items-center gap-1">
                      <span>🔥</span>
                      <span>{currentTrack.plays.toLocaleString()} plays</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div
                  ref={progressBarRef}
                  className="relative h-3 bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-full cursor-pointer group"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    seek(percent * duration);
                  }}
                >
                  <div
                    className="absolute h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 rounded-full group-hover:from-purple-400 group-hover:via-blue-400 transition-all"
                    style={{ width: `${progressPercentage}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="flex justify-between text-sm text-zinc-400">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Main Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={toggleShuffle}
                    className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all ${isShuffled ? 'bg-purple-600/20 text-purple-400' : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'}`}
                  >
                    <Shuffle className="w-5 h-5" />
                  </button>
                  
                  <button
                    onClick={playPrevious}
                    className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <SkipBack className="w-6 h-6" />
                  </button>
                </div>

                <button
                  onClick={togglePlay}
                  className="w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 hover:scale-105 transition-all shadow-2xl"
                >
                  {isPlaying ? (
                    <Pause className="w-8 h-8" fill="white" />
                  ) : (
                    <Play className="w-8 h-8 ml-1" fill="white" />
                  )}
                </button>

                <div className="flex items-center gap-4">
                  <button
                    onClick={playNext}
                    className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <SkipForward className="w-6 h-6" />
                  </button>
                  
                  <button
                    onClick={toggleRepeat}
                    className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all ${isRepeating ? 'bg-purple-600/20 text-purple-400' : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'}`}
                  >
                    <Repeat className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Volume Control */}
              <div className="pt-6 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <Volume2 className="w-5 h-5 text-zinc-400" />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => changeVolume(parseFloat(e.target.value))}
                    className="flex-1 h-2 bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg"
                  />
                  <span className="text-sm text-zinc-400 min-w-[40px] text-right">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              </div>

              {/* Playlist Info */}
              {playlist.length > 0 && (
                <div className="pt-6 border-t border-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <ListMusic className="w-5 h-5 text-purple-400" />
                    <div>
                      <h3 className="font-medium">Now Playing</h3>
                      <p className="text-sm text-zinc-400">
                        Track {playlist.findIndex(t => t._id === currentTrack._id) + 1} of {playlist.length}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {playlist.slice(0, 5).map((track, index) => (
                      <div
                        key={track._id}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all ${currentTrack._id === track._id ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30' : 'hover:bg-white/5'}`}
                      >
                        <div className="w-8 h-8 flex items-center justify-center">
                          {currentTrack._id === track._id ? (
                            <div className="flex gap-0.5">
                              <div className="w-1 h-3 bg-purple-500 rounded-full animate-pulse" />
                              <div className="w-1 h-3 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                            </div>
                          ) : (
                            <span className="text-sm text-zinc-500">{index + 1}</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`font-medium truncate ${currentTrack._id === track._id ? 'text-white' : 'text-zinc-300'}`}>
                            {track.title}
                          </p>
                          <p className="text-sm text-zinc-500 truncate">{track.artist}</p>
                        </div>
                        <div className="text-sm text-zinc-500">
                         {/* {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')} */}
                        </div>
                      </div>
                    ))}
                    
                    {playlist.length > 5 && (
                      <div className="text-center py-2 text-zinc-400 text-sm">
                        + {playlist.length - 5} more tracks
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Save Playlist Dialog */}
      {showSaveDialog && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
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
              <div className="flex items-center gap-3 mb-4 p-4 bg-gradient-to-r from-zinc-900/50 to-black/50 rounded-xl border border-zinc-800">
                <div className="w-12 h-12 relative rounded-lg overflow-hidden">
                  <Image
                    src={currentTrack.imageUrl || '/default-cover.jpg'}
                    alt={currentTrack.title}
                    fill
                    className="object-cover"
                  />
                </div>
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
                className="w-full bg-gradient-to-r from-zinc-900 to-black border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                onKeyPress={(e) => e.key === 'Enter' && handleSavePlaylist()}
                autoFocus
              />
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowSaveDialog(false)}
                className="flex-1 bg-gradient-to-r from-zinc-800 to-zinc-900 hover:from-zinc-700 hover:to-zinc-800 py-3 rounded-xl transition font-medium"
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
    </div>
  );
}

// Add missing Music icon component
function Music(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

// Add missing X icon component
function X(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}