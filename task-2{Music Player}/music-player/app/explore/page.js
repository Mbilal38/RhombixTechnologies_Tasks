import Link from 'next/link';
import { Music2, Compass, Globe, Search } from 'lucide-react';

const categories = [
  { name: 'Pop', color: 'from-pink-500 to-rose-500', icon: '🎵', gradient: 'bg-gradient-to-br from-pink-500/20 via-rose-500/20 to-pink-600/20' },
  { name: 'Rock', color: 'from-orange-500 to-red-500', icon: '🎸', gradient: 'bg-gradient-to-br from-orange-500/20 via-red-500/20 to-orange-600/20' },
  { name: 'Hip-Hop', color: 'from-yellow-500 to-amber-500', icon: '🎤', gradient: 'bg-gradient-to-br from-yellow-500/20 via-amber-500/20 to-yellow-600/20' },
  { name: 'Jazz', color: 'from-blue-500 to-indigo-500', icon: '🎺', gradient: 'bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-blue-600/20' },
  { name: 'Classical', color: 'from-indigo-500 to-purple-500', icon: '🎻', gradient: 'bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-indigo-600/20' },
  { name: 'Electronic', color: 'from-cyan-500 to-blue-500', icon: '🎹', gradient: 'bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-cyan-600/20' },
  { name: 'Lo-fi', color: 'from-emerald-500 to-teal-500', icon: '🎧', gradient: 'bg-gradient-to-br from-emerald-500/20 via-teal-500/20 to-emerald-600/20' },
  { name: 'R&B/Soul', color: 'from-fuchsia-500 to-purple-500', icon: '🎶', gradient: 'bg-gradient-to-br from-fuchsia-500/20 via-purple-500/20 to-fuchsia-600/20' },
];

const languages = [
  { name: 'English', color: 'from-red-500 to-orange-500', icon: '🇺🇸', flag: '🇬🇧', gradient: 'bg-gradient-to-br from-red-500/20 via-orange-500/20 to-red-600/20' },
  { name: 'Urdu/Hindi', color: 'from-green-500 to-emerald-500', icon: '🇮🇳', flag: '🇵🇰', gradient: 'bg-gradient-to-br from-green-500/20 via-emerald-500/20 to-green-600/20' },
  { name: 'Punjabi', color: 'from-yellow-500 to-amber-500', icon: '🎵', flag: '🎶', gradient: 'bg-gradient-to-br from-yellow-500/20 via-amber-500/20 to-yellow-600/20' },
  { name: 'Arabic', color: 'from-blue-500 to-indigo-500', icon: '🇸🇦', flag: '🇦🇪', gradient: 'bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-blue-600/20' },
  { name: 'Spanish', color: 'from-red-500 to-yellow-500', icon: '🇪🇸', flag: '🇲🇽', gradient: 'bg-gradient-to-br from-red-500/20 via-yellow-500/20 to-red-600/20' },
  { name: 'French', color: 'from-blue-500 to-red-500', icon: '🇫🇷', flag: '🇨🇦', gradient: 'bg-gradient-to-br from-blue-500/20 via-red-500/20 to-blue-600/20' },
  { name: 'Korean', color: 'from-blue-500 to-red-500', icon: '🇰🇷', flag: '🎭', gradient: 'bg-gradient-to-br from-blue-500/20 via-red-500/20 to-blue-600/20' },
  { name: 'Japanese', color: 'from-red-500 to-white', icon: '🇯🇵', flag: '🌸', gradient: 'bg-gradient-to-br from-red-500/20 via-white/10 to-red-600/20' },
];

export default function ExplorePage() {
  return (
    <div className="p-6 lg:p-8 space-y-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/30 via-black to-zinc-900 p-8 border border-zinc-800">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Explore Music
              </h1>
              <p className="text-lg text-zinc-300">Discover new genres and languages</p>
            </div>
          </div>
          <div className="max-w-xl">
            <p className="text-zinc-400 mb-6">
              Dive into a world of music across different genres and cultures. Find your next favorite track!
            </p>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                <span className="text-sm">{categories.length} genres</span>
              </div>
              <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                <span className="text-sm">{languages.length} languages</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <Search className="w-5 h-5 text-zinc-500" />
        </div>
        <input
          type="text"
          placeholder="Search for genres, languages, or artists..."
          className="w-full bg-gradient-to-b from-zinc-900/50 to-black/50 border border-zinc-800 rounded-xl pl-12 pr-4 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 backdrop-blur-sm"
        />
      </div>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-600/20 to-rose-600/20 flex items-center justify-center">
              <Music2 className="w-5 h-5 text-pink-400" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Browse by Genre</h2>
              <p className="text-zinc-400">Explore different music styles</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-full text-sm">
            {categories.length} genres
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/category/${category.name.toLowerCase()}`}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Background */}
              <div className={`absolute inset-0 ${category.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-500`} />
              
              {/* Pattern Overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/10 to-black/40" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 z-10">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                  <span className="text-3xl">{category.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-center mb-2">{category.name}</h3>
                <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-2xl transition-all duration-300" />
            </Link>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600/20 to-cyan-600/20 flex items-center justify-center">
              <Globe className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Browse by Language</h2>
              <p className="text-zinc-400">Discover music from around the world</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-full text-sm">
            {languages.length} languages
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {languages.map((language) => (
            <Link
              key={language.name}
              href={`/language/${language.name.toLowerCase().replace(/[\/ ]/g, '-')}`}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Background */}
              <div className={`absolute inset-0 ${language.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-500`} />
              
              {/* Flag Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl">{language.flag || language.icon}</span>
                </div>
              </div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 z-10">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                  <span className="text-3xl">{language.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-center mb-2">{language.name}</h3>
                <p className="text-sm text-white/60">Global Music</p>
                <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2" />
              </div>
              
              {/* Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-2xl transition-all duration-300" />
            </Link>
          ))}
        </div>
      </section>

      {/* Stats Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-gradient-to-br from-zinc-900/50 to-black/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600/20 to-blue-600/20 flex items-center justify-center">
              <Music2 className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{categories.length}</p>
              <p className="text-sm text-zinc-400">Music Genres</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-zinc-900/50 to-black/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-600/20 to-teal-600/20 flex items-center justify-center">
              <Globe className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{languages.length}</p>
              <p className="text-sm text-zinc-400">Languages</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-zinc-900/50 to-black/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-orange-600/20 flex items-center justify-center">
              <span className="text-2xl">🌍</span>
            </div>
            <div>
              <p className="text-2xl font-bold">Worldwide</p>
              <p className="text-sm text-zinc-400">Music Collection</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}