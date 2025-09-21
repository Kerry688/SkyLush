// Test Hotelbeds API Authentication
import { HOTELBEDS_API_KEY, HOTELBEDS_SECRET, HOTELBEDS_BASE_URL } from './hotelbeds-config';
import crypto from 'crypto';

// Generate Hotelbeds API signature
function generateSignature(apiKey: string, secret: string, timestamp: string): string {
  const message = apiKey + secret + timestamp;
  return crypto.createHash('sha256').update(message).digest('hex');
}

export async function testHotelbedsAuth() {
  console.log('🧪 Testing Hotelbeds API Authentication...');
  console.log('API Key:', HOTELBEDS_API_KEY);
  console.log('Secret:', HOTELBEDS_SECRET);
  
  try {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const signature = generateSignature(HOTELBEDS_API_KEY, HOTELBEDS_SECRET, timestamp);
    
    console.log('Timestamp:', timestamp);
    console.log('Signature:', signature);
    
    // Test with a simple status endpoint
    const response = await fetch(`${HOTELBEDS_BASE_URL}/hotel-api/1.0/status`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Api-key': HOTELBEDS_API_KEY,
        'X-Signature': signature,
        'Accept-Encoding': 'gzip',
      }
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Authentication successful!');
      console.log('Response data:', data);
      return true;
    } else {
      const errorText = await response.text();
      console.error('❌ Authentication failed:', response.status, response.statusText);
      console.error('Error response:', errorText);
      return false;
    }
  } catch (error) {
    console.error('❌ Authentication test error:', error);
    return false;
  }
}

