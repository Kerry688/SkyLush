// Test Hotelbeds API search without keywords
import { HOTELBEDS_API_KEY, HOTELBEDS_SECRET, HOTELBEDS_BASE_URL } from './hotelbeds-config';
import crypto from 'crypto';

export async function testHotelbedsSearch() {
  console.log('🧪 Testing Hotelbeds API search...');
  
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const message = HOTELBEDS_API_KEY + HOTELBEDS_SECRET + timestamp;
  const signature = crypto.createHash('sha256').update(message).digest('hex');
  
  // Simple search request with destination and children field
  const searchRequest = {
    stay: {
      checkIn: '2025-09-25',
      checkOut: '2025-09-27'
    },
    occupancies: [{
      rooms: 1,
      adults: 2,
      children: 0,
      paxes: [
        { type: 'AD', age: 30 },
        { type: 'AD', age: 30 }
      ]
    }],
    destination: {
      code: 'PAR'  // Paris for testing
    },
    currency: 'USD',
    maxHotels: 5,
    packaging: false
  };
  
  console.log('Request data:', JSON.stringify(searchRequest, null, 2));
  
  try {
    const response = await fetch(`${HOTELBEDS_BASE_URL}/hotel-api/1.0/hotels`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Api-key': HOTELBEDS_API_KEY,
        'X-Signature': signature,
        'Accept-Encoding': 'gzip',
      },
      body: JSON.stringify(searchRequest)
    });
    
    console.log('Response Status:', response.status);
    console.log('Response Headers:', Object.fromEntries(response.headers.entries()));
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Search Success:', data);
      return { success: true, data };
    } else {
      const errorText = await response.text();
      console.log('❌ Search Error:', errorText);
      return { success: false, error: errorText, status: response.status };
    }
  } catch (error) {
    console.log('❌ Network Error:', error);
    return { success: false, error: error.message };
  }
}
