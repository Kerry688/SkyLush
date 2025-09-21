import { NextResponse } from 'next/server';
import { debugHotelbedsAPI } from '@/lib/debug-hotelbeds';

export async function GET() {
  try {
    const result = await debugHotelbedsAPI();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ 
      error: error.message,
      success: false 
    }, { status: 500 });
  }
}

