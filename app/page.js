"use client";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h2 className="text-2xl font-bold mb-4">💻 System Health Check</h2>
      <p className="text-gray-600 mb-6">
        Your PC feels under the weather. We found some issues to resolve...
      </p>
      <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500">
        Make it better
      </button>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 w-full">
        <div className="card">🔒 Privacy<br />10072 trackers to remove</div>
        <div className="card">💾 Space<br />6,180 MB junk to clean</div>
        <div className="card">⚡ Speed<br />2 startup apps to disable</div>
        <div className="card">🛡 Security<br />0 apps to update</div>
      </div>
    </div>
  );
}
