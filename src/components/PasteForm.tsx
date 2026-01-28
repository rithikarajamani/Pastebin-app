'use client';

import { useState } from 'react';
import ErrorDisplay from './ErrorDisplay';

export default function PasteForm() {
    const [content, setContent] = useState('');
    const [ttl, setTtl] = useState<string>('');
    const [maxViews, setMaxViews] = useState<string>('');
    const [error, setError] = useState<string | null>(null);
    const [createdUrl, setCreatedUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setCreatedUrl(null);
        setIsLoading(true);

        try {
            const body: any = { content };
            if (ttl) body.ttl_seconds = parseInt(ttl, 10);
            if (maxViews) body.max_views = parseInt(maxViews, 10);

            const res = await fetch('/api/pastes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Failed to create paste');
            }

            setCreatedUrl(data.url);
            setContent('');
            setTtl('');
            setMaxViews('');
        } catch (err: any) {
            setError(err.message || 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-4 md:p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Create New Paste</h2>

            <ErrorDisplay message={error} />

            {createdUrl ? (
                <div className="bg-green-50 border border-green-200 p-6 rounded-lg mb-6 text-center">
                    <h3 className="text-lg font-semibold text-green-800 mb-2">Paste Created Successfully!</h3>
                    <p className="text-sm text-green-600 mb-4">Share this URL with others</p>
                    <div className="flex items-center gap-2">
                        <input
                            readOnly
                            value={createdUrl}
                            className="flex-1 p-2 border border-gray-300 rounded bg-white text-gray-700"
                            onClick={(e) => e.currentTarget.select()}
                        />
                        <button
                            onClick={() => navigator.clipboard.writeText(createdUrl)}
                            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                        >
                            Copy
                        </button>
                    </div>
                    <button
                        onClick={() => setCreatedUrl(null)}
                        className="mt-6 text-sm text-gray-500 hover:text-gray-700 underline"
                    >
                        Create Another Paste
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Content <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full h-64 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm text-gray-900"
                            placeholder="Paste your text here..."
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                TTL (Seconds) <span className="text-gray-400 font-normal">(Optional)</span>
                            </label>
                            <input
                                type="number"
                                min="1"
                                value={ttl}
                                onChange={(e) => setTtl(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                                placeholder="e.g. 60"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Max Views <span className="text-gray-400 font-normal">(Optional)</span>
                            </label>
                            <input
                                type="number"
                                min="1"
                                value={maxViews}
                                onChange={(e) => setMaxViews(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                                placeholder="e.g. 5"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || !content}
                        className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Creating...' : 'Create Paste'}
                    </button>
                </form>
            )}
        </div>
    );
}
