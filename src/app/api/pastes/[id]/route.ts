import { NextResponse } from 'next/server';
import { getAndIncrementPaste } from '@/lib/db';
import { getCurrentTime } from '@/lib/time';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;
    const headers = request.headers;
    const now = getCurrentTime(headers);

    const paste = await getAndIncrementPaste(id, now);

    if (!paste) {
      return NextResponse.json(
        { error: 'Paste not found or unavailable' },
        { status: 404 }
      );
    }

    // Calculate remaining views
    let remaining_views: number | null = null;
    if (paste.maxViews) {
      remaining_views = Math.max(0, paste.maxViews - paste.viewCount);
    }

    return NextResponse.json({
      content: paste.content,
      remaining_views,
      expires_at: paste.expiresAt ? paste.expiresAt.toISOString() : null,
    });

  } catch (error) {
    console.error('Fetch paste failed:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
