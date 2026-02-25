import connectDB from '@/lib/mongodb';
import Track from '@/models/Track';
import TrackCard from '@/app/components/TrackCard';

async function getTracksByCategory(category) {
  await connectDB();
  const tracks = await Track.find({ 
    category: { $regex: new RegExp(category, 'i') } 
  })
    .sort({ plays: -1, createdAt: -1 })
    .lean();
  
  return JSON.parse(JSON.stringify(tracks));
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = slug.charAt(0).toUpperCase() + slug.slice(1);
  const tracks = await getTracksByCategory(category);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{category}</h1>
        <p className="text-zinc-400">{tracks.length} tracks in this category</p>
      </div>

      {tracks.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-zinc-400 text-lg">No tracks in this category yet</p>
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