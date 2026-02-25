import { NextResponse } from 'next/server';

// Mock data function that simulates Amadeus API response
function generateMockFlights(origin, destination, date, passengers = 1) {
  const airlines = ['Emirates', 'Qatar Airways', 'Singapore Airlines', 'Lufthansa', 'British Airways', 'Air France'];
  const flightNumbers = ['EK', 'QR', 'SQ', 'LH', 'BA', 'AF'];
  
  const flights = [];
  const basePrice = Math.floor(Math.random() * 500) + 300;

  for (let i = 0; i < 8; i++) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const flightPrefix = flightNumbers[airlines.indexOf(airline)];
    const flightNum = Math.floor(Math.random() * 900) + 100;
    
    const departureHour = 6 + Math.floor(Math.random() * 16);
    const durationHours = 2 + Math.floor(Math.random() * 8);
    const arrivalHour = (departureHour + durationHours) % 24;
    
    const priceVariation = Math.floor(Math.random() * 200) - 100;
    const price = basePrice + priceVariation + (i * 50);
    
    flights.push({
      id: `flight_${i + 1}_${Date.now()}`,
      flightNumber: `${flightPrefix}${flightNum}`,
      airline: airline,
      origin: origin,
      destination: destination,
      departureDate: date,
      departureTime: `${departureHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      arrivalTime: `${arrivalHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      duration: `${durationHours}h ${Math.floor(Math.random() * 60)}m`,
      price: price,
      currency: 'USD',
      availableSeats: Math.floor(Math.random() * 50) + 10,
      class: ['Economy', 'Business', 'First'][Math.floor(Math.random() * 3)],
      stops: Math.random() > 0.6 ? 1 : 0,
    });
  }

  return flights;
}

function generateMockHotels(destination, date) {
  const hotelNames = [
    'Grand Luxury Hotel',
    'Seaside Resort & Spa',
    'Urban Downtown Suites',
    'Royal Palace Hotel',
    'Modern Boutique Inn',
    'Paradise Beach Resort',
  ];

  const hotels = [];
  const basePrice = Math.floor(Math.random() * 150) + 100;

  for (let i = 0; i < 6; i++) {
    const priceVariation = Math.floor(Math.random() * 100);
    const price = basePrice + priceVariation + (i * 30);
    
    hotels.push({
      id: `hotel_${i + 1}_${Date.now()}`,
      name: hotelNames[i],
      destination: destination,
      checkInDate: date,
      rating: (3.5 + Math.random() * 1.5).toFixed(1),
      price: price,
      currency: 'USD',
      priceUnit: 'per night',
      amenities: ['WiFi', 'Pool', 'Gym', 'Spa', 'Restaurant'].slice(0, 3 + Math.floor(Math.random() * 3)),
      roomType: ['Standard', 'Deluxe', 'Suite'][Math.floor(Math.random() * 3)],
      availableRooms: Math.floor(Math.random() * 20) + 5,
      image: `https://source.unsplash.com/800x600/?hotel,luxury,${i}`,
    });
  }

  return hotels;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    
    const origin = searchParams.get('origin');
    const destination = searchParams.get('destination');
    const date = searchParams.get('date');
    const passengers = parseInt(searchParams.get('passengers')) || 1;
    const type = searchParams.get('type') || 'flight'; // 'flight' or 'hotel'

    // Validate required parameters
    if (!destination || !date) {
      return NextResponse.json(
        { error: 'Destination and date are required' },
        { status: 400 }
      );
    }

    if (type === 'flight' && !origin) {
      return NextResponse.json(
        { error: 'Origin is required for flight searches' },
        { status: 400 }
      );
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    let results;
    if (type === 'hotel') {
      results = generateMockHotels(destination, date);
    } else {
      results = generateMockFlights(origin, destination, date, passengers);
    }

    return NextResponse.json({
      success: true,
      type: type,
      searchParams: {
        origin,
        destination,
        date,
        passengers,
      },
      results: results,
      count: results.length,
      message: 'Search completed successfully',
      mock: true, // Indicates this is mock data
    });

  } catch (error) {
    console.error('Search API Error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Internal server error',
        message: error.message 
      },
      { status: 500 }
    );
  }
}

// Optional POST endpoint for more complex search queries
export async function POST(request) {
  try {
    const body = await request.json();
    const { origin, destination, date, passengers = 1, type = 'flight' } = body;

    if (!destination || !date) {
      return NextResponse.json(
        { error: 'Destination and date are required' },
        { status: 400 }
      );
    }

    if (type === 'flight' && !origin) {
      return NextResponse.json(
        { error: 'Origin is required for flight searches' },
        { status: 400 }
      );
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    let results;
    if (type === 'hotel') {
      results = generateMockHotels(destination, date);
    } else {
      results = generateMockFlights(origin, destination, date, passengers);
    }

    return NextResponse.json({
      success: true,
      type: type,
      searchParams: body,
      results: results,
      count: results.length,
      message: 'Search completed successfully',
      mock: true,
    });

  } catch (error) {
    console.error('Search API Error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Internal server error',
        message: error.message 
      },
      { status: 500 }
    );
  }
}