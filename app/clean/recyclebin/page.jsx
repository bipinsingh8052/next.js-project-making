"use client";

export default function RecycleBinPage() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">♻️ Empty Recycle Bin</h2>
      <p className="text-gray-600 mb-6">
        Permanently delete files from the Recycle Bin to free up space.
      </p>
      <button className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-500">
        Empty Recycle Bin
      </button>
    </div>
  );
}
