import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-center">
            <div className="bg-red-50 p-8 rounded-full mb-6">
                <svg
                    className="w-16 h-16 text-red-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-4">Paste Not Found</h2>

            <div className="max-w-md text-gray-600 mb-8 space-y-2">
                <p className="text-lg">This paste is no longer available.</p>
                <p className="text-sm">
                    This could happen because:
                </p>
                <ul className="text-sm list-disc list-inside text-left bg-gray-50 p-4 rounded-lg inline-block w-full">
                    <li>The <strong>Time To Live (TTL)</strong> has expired.</li>
                    <li>The <strong>View Limit</strong> has been reached.</li>
                    <li>The link is incorrect.</li>
                </ul>
            </div>

            <Link
                href="/"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md font-medium"
            >
                Create a New Paste
            </Link>
        </div>
    );
}
