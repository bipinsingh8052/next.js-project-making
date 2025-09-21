"use client";

export default function CookiesPage() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">🍪 Clear Cookies</h2>
      <p className="text-gray-600 mb-6">
        Clearing cookies removes saved logins and site preferences.
      </p>
      <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-500">
        Clear Cookies
      </button>
    </div>
  );
}
