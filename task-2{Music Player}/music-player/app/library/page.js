'use client';

import { useAudio } from '@/context/AudioContext';
import { Play, Pause, Trash2, ListMusic, Clock, Heart, TrendingUp, Music } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

export default function LibraryPage() {
  const { playlist, currentTrack, isPlaying, playTrack, savedPlaylists, loadPlaylist, deletePlaylist } = useAudio();
  const [activeTab, setActiveTab] = useState('current');

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/30 via-black to-zinc-900 p-8 border border-zinc-800">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <ListMusic className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Your Library
              </h1>
              <p className="text-lg text-zinc-300">Manage your playlists and favorites</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
              <span className="text-sm">{playlist.length} tracks in queue</span>
            </div>
            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
              <span className="text-sm">{savedPlaylists.length} saved playlists</span>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-800">
        <button
          onClick={() => setActiveTab('current')}
          className={`px-6 py-3 text-sm font-medium transition-all relative ${activeTab === 'current' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
        >
          Current Playlist
          {activeTab === 'current' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`px-6 py-3 text-sm font-medium transition-all relative ${activeTab === 'saved' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
        >
          Saved Playlists
          {activeTab === 'saved' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500" />
          )}
        </button>
      </div>

      {/* Current Playlist */}
      {activeTab === 'current' && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Now Playing Queue</h2>
              <p className="text-zinc-400">{playlist.length} tracks in playlist</p>
            </div>
            {playlist.length > 0 && (
              <div className="px-4 py-2 bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-full text-sm">
                Total: {Math.floor(playlist.reduce((acc, track) => acc + (track.duration || 180), 0) / 60)} min
              </div>
            )}
          </div>

          {playlist.length === 0 ? (
            <div className="text-center py-16 bg-gradient-to-br from-zinc-900/50 to-black/50 backdrop-blur-sm rounded-2xl border border-zinc-800">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-zinc-800 to-black rounded-2xl flex items-center justify-center">
                <Music className="w-10 h-10 text-zinc-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">No tracks in queue</h3>
              <p className="text-zinc-400 mb-6">Play some tracks to see them here</p>
              <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl hover:from-purple-500 hover:to-blue-500 transition-all">
                Browse Music
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {playlist.map((track, index) => {
                const isCurrentTrack = currentTrack?._id === track._id;
                const isThisPlaying = isCurrentTrack && isPlaying;

                return (
                  <div
                    key={track._id}
                    className={`group flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-gradient-to-r hover:from-zinc-800/50 hover:to-black/50 cursor-pointer ${
                      isCurrentTrack 
                        ? 'bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 border border-purple-500/30' 
                        : 'bg-gradient-to-br from-zinc-900/50 to-black/50 border border-zinc-800 hover:border-zinc-700'
                    }`}
                    onClick={() => playTrack(track, playlist)}
                  >
                    {/* Track Number */}
                    <div className="w-10 text-center">
                      {isThisPlaying ? (
                        <div className="flex gap-1 items-center justify-center">
                          <div className="w-1 h-4 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full animate-pulse" />
                          <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }} />
                          <div className="w-1 h-3 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                        </div>
                      ) : (
                        <span className={`text-base font-medium ${isCurrentTrack ? 'text-purple-400' : 'text-zinc-400 group-hover:text-white'}`}>
                          {index + 1}
                        </span>
                      )}
                    </div>

                    {/* Album Art */}
                    <div className="relative w-14 h-14 shrink-0">
                      <div className="relative w-full h-full rounded-lg overflow-hidden">
                        <Image
                          src={track.imageUrl || '/default-cover.jpg'}
                          alt={track.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      {index < 3 && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                          <TrendingUp className="w-3 h-3 text-black" />
                        </div>
                      )}
                    </div>

                    {/* Track Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className={`font-medium truncate ${isCurrentTrack ? 'text-white' : 'text-zinc-200 group-hover:text-white'}`}>
                          {track.title}
                        </p>
                        {track.plays > 1000 && (
                          <span className="text-xs px-1.5 py-0.5 bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-300 rounded">
                            🔥
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-zinc-400 truncate">{track.artist}</p>
                      
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2 py-0.5 text-xs bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-400 rounded-full">
                          {track.category}
                        </span>
                        <span className="px-2 py-0.5 text-xs bg-gradient-to-r from-zinc-800 to-zinc-900 text-zinc-400 rounded-full">
                          {track.language}
                        </span>
                      </div>
                    </div>

                    {/* Duration & Controls */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-sm text-zinc-500">
                        <Clock className="w-4 h-4" />
                        <span>{Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}</span>
                      </div>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playTrack(track, playlist);
                        }}
                        className={`w-12 h-12 flex items-center justify-center rounded-full transition-all ${isCurrentTrack 
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500' 
                          : 'bg-gradient-to-br from-zinc-800 to-black border border-zinc-700 hover:border-purple-500/50 hover:bg-purple-600/20'
                        }`}
                      >
                        {isThisPlaying ? (
                          <Pause className="w-5 h-5" fill="white" />
                        ) : (
                          <Play className="w-5 h-5 ml-0.5" fill="white" />
                        )}
                      </button>
                      
                      <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100">
                        <Heart className="w-5 h-5 text-zinc-400 hover:text-red-400" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Saved Playlists */}
      {activeTab === 'saved' && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Your Playlists</h2>
              <p className="text-zinc-400">Saved for later listening</p>
            </div>
            <div className="px-4 py-2 bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-full text-sm">
              {savedPlaylists.length} playlists
            </div>
          </div>

          {savedPlaylists.length === 0 ? (
            <div className="text-center py-16 bg-gradient-to-br from-zinc-900/50 to-black/50 backdrop-blur-sm rounded-2xl border border-zinc-800">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-zinc-800 to-black rounded-2xl flex items-center justify-center">
                <ListMusic className="w-10 h-10 text-zinc-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">No saved playlists</h3>
              <p className="text-zinc-400 mb-6">Save playlists from the player to see them here</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedPlaylists.map((savedPlaylist) => {
                const coverImage = savedPlaylist.tracks[0]?.imageUrl;
                
                return (
                  <div
                    key={savedPlaylist.id}
                    className="group relative bg-gradient-to-br from-zinc-900/50 to-black/50 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Delete Button */}
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this playlist?')) {
                          deletePlaylist(savedPlaylist.id);
                        }
                      }}
                      className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-br from-red-600/20 to-red-700/20 border border-red-500/30 rounded-xl flex items-center justify-center text-red-400 hover:text-red-300 hover:border-red-400/50 transition-all opacity-0 group-hover:opacity-100 z-10"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>

                    {/* Playlist Cover */}
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-purple-600/20 to-blue-600/20">
                      {coverImage ? (
                        <Image
                          src={coverImage}
                          alt={savedPlaylist.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ListMusic className="w-12 h-12 text-purple-400" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      {/* Track Count */}
                      <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-xs">
                        {savedPlaylist.tracks.length} tracks
                      </div>
                    </div>

                    {/* Playlist Info */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold truncate">{savedPlaylist.name}</h3>
                      
                      <div className="text-sm text-zinc-400">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="w-4 h-4" />
                          <span>
                            Created: {new Date(savedPlaylist.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="text-xs text-zinc-500 truncate">
                          {savedPlaylist.tracks.slice(0, 3).map(track => track.title).join(' • ')}
                          {savedPlaylist.tracks.length > 3 && ' • ...'}
                        </div>
                      </div>

                      {/* Play Button */}
                      <button
                        onClick={() => loadPlaylist(savedPlaylist.id)}
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 py-3 rounded-xl transition-all flex items-center justify-center gap-3 group/play"
                      >
                        <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center group-hover/play:scale-110 transition-transform">
                          <Play className="w-3 h-3 text-black ml-0.5" />
                        </div>
                        <span className="font-semibold">Play Playlist</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}