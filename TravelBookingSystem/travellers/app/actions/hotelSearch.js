'use server';

import Amadeus from 'amadeus';

const amadeus = new Amadeus({
  clientId: process.env.AMADEUS_API_KEY,
  clientSecret: process.env.AMADEUS_API_SECRET,
});

const hotelNames = [
  'Grand Luxury Hotel',
  'Seaside Resort & Spa',
  'Urban Downtown Suites',
  'Royal Palace Hotel',
  'Modern Boutique Inn',
  'Paradise Beach Resort',
  'Mountain View Lodge',
  'City Center Plaza',
  'Riverside Mansion',
  'Exotic Garden Resort',
];

const amenities = ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Parking', 'Business Center', 'Room Service'];

function generateMockHotels(destination, checkIn, checkOut, guests) {
  const hotels = [];
  const basePrice = 100 + Math.floor(Math.random() * 200);
  const numHotels = 6 + Math.floor(Math.random() * 4);
  const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000*60*60*24));

  for (let i = 0; i < numHotels; i++) {
    const name = hotelNames[Math.floor(Math.random() * hotelNames.length)];
    const rating = (3.5 + Math.random() * 1.5).toFixed(1);
    const pricePerNight = basePrice + Math.floor(Math.random() * 100) + i * 25;
    const totalPrice = pricePerNight * nights;

    hotels.push({
      id: `mock-htl-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 5)}`,
      name: `${name} ${i + 1}`,
      destination: destination || 'Paris',
      rating: parseFloat(rating),
      pricePerNight,
      totalPrice,
      currency: 'USD',
      checkInDate: checkIn,
      checkOutDate: checkOut,
      guests,
      travelType: 'Hotel',
      amenities: amenities.slice(0, 3 + Math.floor(Math.random() * amenities.length - 3)),
      roomType: ['Standard', 'Deluxe', 'Suite'][Math.floor(Math.random() * 3)],
    });
  }
  return hotels;
}

export async function searchHotels(destination, checkIn, checkOut, guests = 1) {
  console.log('Hotel search params:', { destination, checkIn, checkOut, guests });

  try {
    const response = await amadeus.shopping.hotelOffers.get({
      cityCode: destination.toUpperCase(),
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults: guests,
    });

    if (response.data.length === 0) {
      console.log('No hotels from API, using mock data');
      const mockHotels = generateMockHotels(destination, checkIn, checkOut, guests);
      return { success: true, hotels: mockHotels, mock: true };
    }

    const hotels = response.data.map(hotelOffer => {
      const hotel = hotelOffer.hotel;
      const offer = hotelOffer.offers[0];
      const totalPrice = parseFloat(offer.price.total);
      const currency = offer.price.currency;
      const nights = (new Date(checkOut) - new Date(checkIn)) / (1000*60*60*24);
      const pricePerNight = totalPrice / nights;

      return {
        id: hotel.hotelId || `hotel-${Date.now()}-${Math.random()}`,
        name: hotel.name,
        destination: destination,
        rating: hotel.rating ? parseFloat(hotel.rating) : 4.0,
        pricePerNight: Math.round(pricePerNight),
        totalPrice,
        currency,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        guests,
        travelType: 'Hotel',
        amenities: hotel.amenities || [],
        roomType: offer.room.typeEstimated?.category || 'Standard',
      };
    });

    return { success: true, hotels, mock: false };
  } catch (error) {
    console.error('Amadeus hotel API error, using mock data:', error);
    const mockHotels = generateMockHotels(destination, checkIn, checkOut, guests);
    return { success: true, hotels: mockHotels, mock: true };
  }
}