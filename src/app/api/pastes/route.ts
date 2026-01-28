import { NextResponse } from 'next/server';
import { CreatePasteRequest } from '@/lib/types';
import { createPaste } from '@/lib/db';
import { getCurrentTime } from '@/lib/time';

export async function POST(request: Request) {
  try {
    const body: CreatePasteRequest = await request.json();

    // Validation
    if (!body.content || typeof body.content !== 'string' || body.content.trim() === '') {
      return NextResponse.json(
        { error: 'Content is required and must be a non-empty string' },
        { status: 400 }
      );
    }

    if (body.ttl_seconds !== undefined) {
      if (!Number.isInteger(body.ttl_seconds) || body.ttl_seconds < 1) {
        return NextResponse.json(
          { error: 'ttl_seconds must be an integer >= 1' },
          { status: 400 }
        );
      }
    }

    if (body.max_views !== undefined) {
      if (!Number.isInteger(body.max_views) || body.max_views < 1) {
        return NextResponse.json(
          { error: 'max_views must be an integer >= 1' },
          { status: 400 }
        );
      }
    }

    const now = getCurrentTime(request.headers);
    const id = await createPaste(body.content, body.ttl_seconds, body.max_views, now);
    // Dynamically detect the protocol and host from the request headers
    const host = request.headers.get('host');
    // Vercel and other platforms usually set x-forwarded-proto, fallback to http for localhost
    const protocol = request.headers.get('x-forwarded-proto') || 'http';
    const baseUrl = `${protocol}://${host}`;

    return NextResponse.json({
      id,
      url: `${baseUrl}/p/${id}`
    }, { status: 201 });

  } catch (error) {
    console.error('Create paste failed:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
