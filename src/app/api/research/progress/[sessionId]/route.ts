import { NextRequest, NextResponse } from 'next/server';
import { researchSessions } from '@/ai/tools/comprehensive-research';

export async function GET(
  request: NextRequest,
  { params }: { params: { sessionId: string } }
) {
  try {
    const { sessionId } = params;
    
    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    const session = researchSessions.get(sessionId);
    
    if (!session) {
      return NextResponse.json(
        { error: 'Research session not found' },
        { status: 404 }
      );
    }

    const currentProgress = session.progress[session.progress.length - 1];
    
    return NextResponse.json({
      sessionId,
      status: session.status,
      progress: session.progress,
      currentStage: currentProgress?.stage || 'unknown',
      currentProgress: currentProgress?.progress || 0,
      currentMessage: currentProgress?.message || 'No updates',
      lastUpdate: currentProgress?.timestamp || session.createdAt,
      query: session.query,
      createdAt: session.createdAt,
      completedAt: session.completedAt,
    });

  } catch (error) {
    console.error('Error fetching research progress:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
