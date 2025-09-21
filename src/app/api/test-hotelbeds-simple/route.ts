import { NextResponse } from 'next/server';
import { testSimpleHotelbedsAPI } from '@/lib/test-hotelbeds-simple';

export async function GET() {
  try {
    const result = await testSimpleHotelbedsAPI();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ 
      error: error.message,
      success: false 
    }, { status: 500 });
  }
}

