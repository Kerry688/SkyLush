// Simple test for Hotelbeds API
import { HOTELBEDS_API_KEY, HOTELBEDS_SECRET, HOTELBEDS_BASE_URL } from './hotelbeds-config';
import crypto from 'crypto';

export async function testSimpleHotelbedsAPI() {
  console.log('🧪 Testing Hotelbeds API with simple request...');
  
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const message = HOTELBEDS_API_KEY + HOTELBEDS_SECRET + timestamp;
  const signature = crypto.createHash('sha256').update(message).digest('hex');
  
  console.log('Timestamp:', timestamp);
  console.log('Signature:', signature);
  
  try {
    const response = await fetch(`${HOTELBEDS_BASE_URL}/hotel-api/1.0/status`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Api-key': HOTELBEDS_API_KEY,
        'X-Signature': signature,
        'Accept-Encoding': 'gzip',
      }
    });
    
    console.log('Response Status:', response.status);
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ API Status:', data);
      return { success: true, data };
    } else {
      const errorText = await response.text();
      console.log('❌ API Error:', errorText);
      return { success: false, error: errorText };
    }
  } catch (error) {
    console.log('❌ Network Error:', error);
    return { success: false, error: error.message };
  }
}

