// Debug Hotelbeds API
import { HOTELBEDS_API_KEY, HOTELBEDS_SECRET, HOTELBEDS_BASE_URL } from './hotelbeds-config';
import crypto from 'crypto';

export async function debugHotelbedsAPI() {
  console.log('🔍 Debugging Hotelbeds API...');
  
  // Check configuration
  console.log('API Key:', HOTELBEDS_API_KEY);
  console.log('Secret:', HOTELBEDS_SECRET);
  console.log('Base URL:', HOTELBEDS_BASE_URL);
  
  // Test signature generation
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const message = HOTELBEDS_API_KEY + HOTELBEDS_SECRET + timestamp;
  const signature = crypto.createHash('sha256').update(message).digest('hex');
  
  console.log('Timestamp:', timestamp);
  console.log('Message:', message);
  console.log('Signature:', signature);
  
  try {
    // Test with a simple GET request to status endpoint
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
    console.log('Response Headers:', Object.fromEntries(response.headers.entries()));
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Success:', data);
      return { success: true, data };
    } else {
      const errorText = await response.text();
      console.log('❌ Error Response:', errorText);
      return { success: false, error: errorText, status: response.status };
    }
  } catch (error) {
    console.log('❌ Network Error:', error);
    return { success: false, error: error.message };
  }
}

