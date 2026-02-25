'use server';

import Amadeus from 'amadeus';

const amadeus = new Amadeus({
  clientId: process.env.AMADEUS_API_KEY,
  clientSecret: process.env.AMADEUS_API_SECRET,
});

// Helper to generate mock flights (fallback)
function generateMockFlights(origin, destination, date, adults) {
  const airlines = [
    { code: 'DL', name: 'Delta Air Lines' },
    { code: 'UA', name: 'United Airlines' },
    { code: 'AA', name: 'American Airlines' },
    { code: 'EK', name: 'Emirates' },
    { code: 'LH', name: 'Lufthansa' },
    { code: 'BA', name: 'British Airways' },
  ];
  const flights = [];
  const basePrice = 200 + Math.floor(Math.random() * 400);
  const numFlights = 5 + Math.floor(Math.random() * 5);

  for (let i = 0; i < numFlights; i++) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const flightNumber = `${airline.code}${1000 + Math.floor(Math.random() * 900)}`;
    const departureHour = 6 + Math.floor(Math.random() * 16);
    const durationHours = 2 + Math.floor(Math.random() * 8);
    const arrivalHour = (departureHour + durationHours) % 24;
    const durationMinutes = Math.floor(Math.random() * 60);
    const price = basePrice + Math.floor(Math.random() * 200) + i * 30;

    flights.push({
      id: `mock-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 5)}`,
      flightNumber,
      airline: airline.name,
      airlineCode: airline.code,
      origin: origin || 'JFK',
      destination: destination || 'LAX',
      departureTime: `${date}T${departureHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}:00`,
      arrivalTime: `${date}T${arrivalHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}:00`,
      duration: `${durationHours}h ${durationMinutes}m`,
      price,
      currency: 'USD',
      numberOfBookableSeats: 5 + Math.floor(Math.random() * 10),
      travelType: 'Flight',
    });
  }
  return flights;
}

export async function searchFlights(originCode, destinationCode, date, adults = 1) {
  try {
    const response = await amadeus.shopping.flightOffersSearch.get({
      originLocationCode: originCode.toUpperCase(),
      destinationLocationCode: destinationCode.toUpperCase(),
      departureDate: date,
      adults,
    });

    const flights = response.data.map(offer => {
      const itinerary = offer.itineraries[0];
      const segment = itinerary.segments[0];
      const duration = itinerary.duration
        .replace('PT', '')
        .replace('H', 'h ')
        .replace('M', 'm');

      return {
        id: offer.id,
        flightNumber: `${segment.carrierCode}${segment.number}`,
        airline: segment.carrierCode, // you could map to full name via a dictionary
        airlineCode: segment.carrierCode,
        origin: segment.departure.iataCode,
        destination: segment.arrival.iataCode,
        departureTime: segment.departure.at,
        arrivalTime: segment.arrival.at,
        duration: duration.trim(),
        price: parseFloat(offer.price.total),
        currency: offer.price.currency,
        numberOfBookableSeats: offer.numberOfBookableSeats,
        travelType: 'Flight',
      };
    });

    return { success: true, flights, mock: false };
  } catch (error) {
    console.error('Amadeus API error, using mock data:', error);
    // Fallback to mock data
    const flights = generateMockFlights(originCode, destinationCode, date, adults);
    return { success: true, flights, mock: true };
  }
}