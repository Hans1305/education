
import { NextResponse, type NextRequest } from 'next/server';
import { opportunities } from '@/lib/opportunities-data';

/**
 * GET /api/opportunities - List opportunities
 * This is a mock API endpoint. In a real application, this would fetch
 * from a database and support filtering, sorting, and pagination.
 */
export async function GET(request: NextRequest) {
  try {
    // In a real app, you'd use searchParams to filter results
    // const searchParams = request.nextUrl.searchParams;
    // const type = searchParams.get('type');
    
    // For now, just return all mock opportunities
    return NextResponse.json(opportunities);

  } catch (error) {
    console.error('Error fetching opportunities:', error);
    return NextResponse.json(
      { error: 'Failed to fetch opportunities' },
      { status: 500 }
    );
  }
}
