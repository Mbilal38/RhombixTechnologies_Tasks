import connectDB from '@/lib/mongodb';
import Track from '@/models/Track';
import TrackCard from '../components/TrackCard';

async function getAllTracks() {
  await connectDB();
  const tracks = await Track.find()
    .sort({ createdAt: -1 })
    .lean();
  
  return JSON.parse(JSON.stringify(tracks));
}

export default async function TracksPage() {
  const tracks = await getAllTracks();

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">All Tracks</h1>
        <p className="text-zinc-400">{tracks.length} tracks available</p>
      </div>

      {tracks.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-zinc-400 text-lg">No tracks available yet</p>
          <p className="text-zinc-500 text-sm mt-2">Upload some tracks from the admin panel</p>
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