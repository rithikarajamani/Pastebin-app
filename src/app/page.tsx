import PasteForm from '@/components/PasteForm';

export default function Home() {
    return (
        <div className="py-12 px-4 md:px-6">
            <div className="max-w-5xl mx-auto mb-10 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                    Share Text <span className="text-blue-600">Instantly</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Create secure, temporary pastes with optional expiration and view limits.
                    Simple, fast, and free.
                </p>
            </div>

            <PasteForm />
        </div>
    );
}
