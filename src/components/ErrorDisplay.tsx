export default function ErrorDisplay({ message }: { message: string | null }) {
    if (!message) return null;
    return (
        <div className="bg-red-50 text-red-700 p-4 rounded-md border border-red-200 mb-4">
            <p className="text-sm font-medium">{message}</p>
        </div>
    );
}
