import { NextRequest, NextResponse } from 'next/server';

let waterDetected = false;
let timeoutId: NodeJS.Timeout | null = null;

export async function GET() {
  return NextResponse.json({ waterDetected });
}

export async function POST(request: NextRequest) {
  const url = new URL(request.url);
  const waterParam = url.searchParams.get('water');

  if (waterParam === 'yes') {
    waterDetected = true;

    // Clear any existing timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    // Set timeout to reset after 10 seconds
    timeoutId = setTimeout(() => {
      waterDetected = false;
    }, 10000);

    return NextResponse.json({ message: 'Water detected' });
  }

  return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
}
