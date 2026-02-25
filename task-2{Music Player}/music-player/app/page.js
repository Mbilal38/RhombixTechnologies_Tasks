import connectDB from '@/lib/mongodb';
import Track from '@/models/Track';
import CategoryRow from './components/CategoryRow';
import LanguageRow from './components/LanguageRow';
import { Headphones, TrendingUp, Clock, Music } from 'lucide-react';

async function getRecentTracks() {
  await connectDB();
  const tracks = await Track.find()
    .sort({ createdAt: -1 })
    .limit(10)
    .lean();
  
  return JSON.parse(JSON.stringify(tracks));
}

async function getTracksByCategory(category) {
  await connectDB();
  const tracks = await Track.find({ category })
    .sort({ plays: -1 })
    .limit(10)
    .lean();
  
  return JSON.parse(JSON.stringify(tracks));
}

async function getTracksByLanguage(language) {
  await connectDB();
  const tracks = await Track.find({ language })
    .sort({ plays: -1 })
    .limit(10)
    .lean();
  
  return JSON.parse(JSON.stringify(tracks));
}

async function getTopTracks() {
  await connectDB();
  const tracks = await Track.find()
    .sort({ plays: -1 })
    .limit(5)
    .lean();
  
  return JSON.parse(JSON.stringify(tracks));
}

export default async function HomePage() {
  const [recentTracks, popTracks, lofiTracks, englishTracks, urduTracks, topTracks] = await Promise.all([
    getRecentTracks(),
    getTracksByCategory('Pop'),
    getTracksByCategory('Lo-fi'),
    getTracksByLanguage('English'),
    getTracksByLanguage('Urdu/Hindi'),
    getTopTracks(),
  ]);

  return (
    <div className="p-6 lg:p-8 space-y-10">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-purple-900/30 via-black to-zinc-900 p-8 border border-zinc-800">
        <div className="relative z-10 max-w-xl">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 bg-linear-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-lg text-zinc-300 mb-6">
            Discover your favorite music. Stream millions of songs, podcasts, and playlists.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
              <Headphones className="w-4 h-4" />
              <span className="text-sm">{recentTracks.length} new songs</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">{topTracks.length} trending</span>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center">
              <Music className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{recentTracks.length + popTracks.length + lofiTracks.length}</p>
              <p className="text-sm text-zinc-400">Total Songs</p>
            </div>
          </div>
        </div>
        
        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{topTracks.length}</p>
              <p className="text-sm text-zinc-400">Trending Now</p>
            </div>
          </div>
        </div>
        
        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-600/20 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{recentTracks.length}</p>
              <p className="text-sm text-zinc-400">Recently Added</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Language & Genre */}
        <div className="lg:col-span-2 space-y-8">
          {/* Language Rows */}
          <section className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Browse by Language</h2>
                <p className="text-zinc-400">Explore music from different regions</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-zinc-800 rounded-full text-sm">Popular</span>
              </div>
            </div>
            <div className="space-y-6">
              <LanguageRow language="English" tracks={englishTracks} />
              <LanguageRow language="Urdu/Hindi" tracks={urduTracks} />
            </div>
          </section>

          {/* Category Rows */}
          <section className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Browse by Genre</h2>
                <p className="text-zinc-400">Find your favorite music styles</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">Trending</span>
              </div>
            </div>
            <div className="space-y-6">
              <CategoryRow category="Pop" tracks={popTracks} />
              <CategoryRow category="Lo-fi" tracks={lofiTracks} />
            </div>
          </section>
        </div>

        {/* Right Column - Recent & Top Tracks */}
        <div className="space-y-8">
          {/* Top Tracks */}
          <section className="bg-linear-to-b from-zinc-900 to-black border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">🔥 Top Tracks</h2>
              <TrendingUp className="w-5 h-5 text-orange-500" />
            </div>
            <div className="space-y-4">
              {topTracks.slice(0, 5).map((track, index) => (
                <div 
                  key={track._id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group"
                >
                  <div className="w-8 h-8 flex items-center justify-center bg-zinc-800 rounded">
                    <span className="text-sm font-medium text-zinc-400">{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{track.title}</p>
                    <p className="text-sm text-zinc-400 truncate">{track.artist}</p>
                  </div>
                  <div className="text-sm text-zinc-500">
                    {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Uploads */}
          <section className="bg-linear-to-b from-zinc-900 to-black border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">🕒 Recently Added</h2>
              <Clock className="w-5 h-5 text-blue-500" />
            </div>
            <div className="space-y-4">
              {recentTracks.slice(0, 5).map((track) => (
                <div 
                  key={track._id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group"
                >
                  <div className="w-12 h-12 shrink-0">
                    <div className="w-full h-full bg-linear-to-br from-purple-600/20 to-blue-600/20 rounded-lg flex items-center justify-center">
                      <Music className="w-5 h-5 text-purple-400" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{track.title}</p>
                    <p className="text-sm text-zinc-400 truncate">{track.artist}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}