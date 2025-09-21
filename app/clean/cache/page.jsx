"use client";

export default function CachePage() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">🗑️ Clear Cache</h2>
      <p className="text-gray-600 mb-6">
        Free up storage space by removing temporary cached files.
      </p>
      <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-500">
        Clear Cache
      </button>
    </div>
  );
}
