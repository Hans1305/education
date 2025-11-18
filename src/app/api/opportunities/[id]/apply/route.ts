
import { NextResponse, type NextRequest } from 'next/server';
import { getServerSession } from '@/lib/auth';

/**
 * POST /api/opportunities/[id]/apply - Apply for an opportunity
 * This is a mock API endpoint.
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession();
    // In a real app, you would check the session to ensure the user is authenticated.
    // if (!session?.user) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    const opportunityId = params.id;
    // const formData = await request.formData();
    // const cvFile = formData.get('cv');
    // const coverLetter = formData.get('coverLetter');

    console.log(`Mock application submitted for opportunity ID: ${opportunityId}`);
    // console.log('User:', session.user.email);
    // console.log('CV provided:', !!cvFile);
    // console.log('Cover Letter:', coverLetter);

    // In a real application, you would:
    // 1. Upload the CV file to a storage service (e.g., S3).
    // 2. Save the application details to the database.
    // 3. Send a confirmation email.

    return NextResponse.json(
      { message: `Successfully applied to opportunity ${opportunityId}` },
      { status: 201 }
    );

  } catch (error) {
    console.error('Application error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
