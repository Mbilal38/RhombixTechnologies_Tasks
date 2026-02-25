import connectDB from '@/lib/mongodb';
import Track from '@/models/Track';
import TrackCard from '@/app/components/TrackCard';

// Helper function to format language name
function formatLanguage(slug) {
  const languageMap = {
    'english': 'English',
    'urdu/hindi': 'Urdu/Hindi',
    'urdu-hindi': 'Urdu/Hindi',
    'punjabi': 'Punjabi',
    'arabic': 'Arabic',
    'other': 'Other'
  };
  
  return languageMap[slug.toLowerCase()] || slug.charAt(0).toUpperCase() + slug.slice(1);
}

async function getTracksByLanguage(language) {
  await connectDB();
  
  // Handle different URL formats for Urdu/Hindi
  let searchLanguage = language;
  if (language.toLowerCase() === 'urdu-hindi' || language.toLowerCase() === 'urdu/hindi') {
    searchLanguage = 'Urdu/Hindi';
  }
  
  const tracks = await Track.find({ 
    language: { $regex: new RegExp(searchLanguage, 'i') } 
  })
    .sort({ plays: -1, createdAt: -1 })
    .lean();
  
  return JSON.parse(JSON.stringify(tracks));
}

export default async function LanguagePage({ params }) {
  const { slug } = await params;
  const languageName = formatLanguage(slug);
  const tracks = await getTracksByLanguage(languageName);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{languageName} Music</h1>
        <p className="text-zinc-400">{tracks.length} tracks in {languageName}</p>
      </div>

      {tracks.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-zinc-400 text-lg">No {languageName} tracks available yet</p>
          <p className="text-zinc-500 text-sm mt-2">Check back later for new uploads</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {tracks.map((track) => (
            <TrackCard key={track._id} track={track} trackList={tracks} />
          ))}
        </div>
      )}
    </div>
  );
}