import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAndIncrementPaste } from '@/lib/db';
import { getCurrentTime } from '@/lib/time';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

interface PastePageProps {
    params: {
        id: string;
    };
}

export default async function PastePage({ params }: PastePageProps) {
    const headersList = headers();
    const now = getCurrentTime(headersList);

    // Fetch and increment view count
    const paste = await getAndIncrementPaste(params.id, now);

    if (!paste) {
        notFound();
    }

    let remainingViews: number | null = null;
    if (paste.maxViews) {
        // We already incremented, so remaining is max - current
        remainingViews = Math.max(0, paste.maxViews - paste.viewCount);
    }

    return (
        <div className="py-12 px-4 md:px-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Paste #{paste.id}</h1>
                <Link
                    href="/"
                    className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                >
                    Create New
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex flex-wrap gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                        <span>📅</span>
                        <span>Created: {new Date(paste.createdAt).toLocaleString()}</span>
                    </div>
                    {paste.expiresAt && (
                        <div className="flex items-center gap-1 text-orange-600">
                            <span>⏳</span>
                            <span>Expires: {new Date(paste.expiresAt).toLocaleString()}</span>
                        </div>
                    )}
                    {remainingViews !== null && (
                        <div className="flex items-center gap-1 text-purple-600">
                            <span>👁️</span>
                            <span>Remaining Views: <strong>{remainingViews}</strong></span>
                        </div>
                    )}
                </div>

                <div className="p-6 overflow-x-auto">
                    <pre className="text-sm md:text-base font-mono whitespace-pre-wrap break-words text-gray-800">
                        {paste.content}
                    </pre>
                </div>
            </div>
        </div>
    );
}
