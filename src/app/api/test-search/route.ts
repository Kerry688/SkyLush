import { NextResponse } from 'next/server';
import { testHotelbedsSearch } from '@/lib/test-hotelbeds-search';

export async function GET() {
  try {
    const result = await testHotelbedsSearch();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ 
      error: error.message,
      success: false 
    }, { status: 500 });
  }
}

