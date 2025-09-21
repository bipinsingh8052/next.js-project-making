"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [autoClean, setAutoClean] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [sendData, setSendData] = useState(false);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4">⚙️ Settings</h2>
      <p className="text-gray-600 mb-6">
        Customize how <span className="font-semibold">PC Cleaner</span> works on your system.
      </p>

      {/* Preferences */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Auto Clean at Startup</h3>
            <p className="text-sm text-gray-500">Automatically run cleaning when your PC starts.</p>
          </div>
          <input
            type="checkbox"
            checked={autoClean}
            onChange={(e) => setAutoClean(e.target.checked)}
            className="w-5 h-5"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Enable Notifications</h3>
            <p className="text-sm text-gray-500">Get alerts when cleaning is needed.</p>
          </div>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="w-5 h-5"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Send Anonymous Usage Data</h3>
            <p className="text-sm text-gray-500">Help improve PC Cleaner by sharing usage stats.</p>
          </div>
          <input
            type="checkbox"
            checked={sendData}
            onChange={(e) => setSendData(e.target.checked)}
            className="w-5 h-5"
          />
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-8 text-right">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500">
          Save Settings
        </button>
      </div>
    </div>
  );
}
