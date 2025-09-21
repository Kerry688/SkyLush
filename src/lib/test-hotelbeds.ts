// Test Hotelbeds API Integration
import { searchHotels } from './hotelbeds-api';

export async function testHotelbedsAPI() {
  console.log('🧪 Testing Hotelbeds API Integration...');
  
  try {
    const results = await searchHotels({
      destination: 'Paris',
      checkIn: '2024-12-25',
      checkOut: '2024-12-27',
      adults: 2,
      rooms: 1,
      maxHotels: 5
    });
    
    console.log(`✅ Found ${results.length} hotels from Hotelbeds API`);
    console.log('Sample hotel:', results[0]);
    
    return results;
  } catch (error) {
    console.error('❌ Hotelbeds API test failed:', error);
    return [];
  }
}

