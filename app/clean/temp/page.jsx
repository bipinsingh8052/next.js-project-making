"use client";

export default function TempFilesPage() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">🗂 Temporary Files</h2>
      <p className="text-gray-600 mb-6">
        Remove temporary files that are no longer needed by applications.
      </p>
      <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500">
        Remove Temporary Files
      </button>
    </div>
  );
}
