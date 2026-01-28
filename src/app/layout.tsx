import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Pastebin-Lite',
    description: 'A simple pastebin application',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`${inter.className} min-h-screen flex flex-col`}>
                <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
                    <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                        <Link href="/" className="text-xl font-bold text-blue-600 flex items-center gap-2">
                            <span className="text-2xl">📝</span> Pastebin-Lite
                        </Link>
                        <nav>
                            <Link
                                href="/"
                                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
                            >
                                Create Paste
                            </Link>
                        </nav>
                    </div>
                </header>

                <main className="flex-1 bg-gray-50">
                    {children}
                </main>

                <footer className="border-t border-gray-200 bg-white py-6">
                    <div className="max-w-5xl mx-auto px-4 md:px-6 text-center text-sm text-gray-500">
                        Pastebin-Lite Take-Home Assignment
                    </div>
                </footer>
            </body>
        </html>
    );
}
