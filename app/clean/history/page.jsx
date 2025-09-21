"use client";

export default function HistoryPage() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">📜 Clear Browser History</h2>
      <p className="text-gray-600 mb-6">
        Removing browsing history helps protect your privacy.
      </p>
      <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-500">
        Clear History
      </button>
    </div>
  );
}
