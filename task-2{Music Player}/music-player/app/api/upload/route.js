import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Track from '@/models/Track';
import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper function to upload to Cloudinary
async function uploadToCloudinary(file, resourceType) {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder: resourceType === 'video' ? 'music-tracks' : 'music-covers',
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    uploadStream.end(buffer);
  });
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    
    const title = formData.get('title');
    const artist = formData.get('artist');
    const category = formData.get('category');
    const language = formData.get('language');
    const audioFile = formData.get('audio');
    const imageFile = formData.get('image');

    // Validation
    if (!title || !artist || !audioFile) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Upload audio to Cloudinary (use 'video' resource type for audio files)
    const audioUpload = await uploadToCloudinary(audioFile, 'video');
    
    // Upload image if provided
    let imageUrl = '/default-cover.jpg';
    if (imageFile) {
      const imageUpload = await uploadToCloudinary(imageFile, 'image');
      imageUrl = imageUpload.secure_url;
    }

    // Get audio duration from Cloudinary response
    const duration = audioUpload.duration || 0;

    // Connect to database
    await connectDB();

    // Create track in database
    const track = await Track.create({
      title,
      artist,
      duration,
      audioUrl: audioUpload.secure_url,
      imageUrl,
      category,
      language,
    });

    return NextResponse.json(
      {
        success: true,
        track: {
          id: track._id,
          title: track.title,
          artist: track.artist,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to upload track: ' + error.message },
      { status: 500 }
    );
  }
}