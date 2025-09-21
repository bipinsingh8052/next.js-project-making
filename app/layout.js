"use client"; // Required for useState

import "./globals.css";
import { Settings, HelpCircle, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { name: "History", icon: "📜", href: "/clean/history" },
  { name: "Cookies", icon: "🍪", href: "/clean/cookies" },
  { name: "Cache Files", icon: "🗑️", href: "/clean/cache" },
  { name: "Recycle Bin", icon: "♻️", href: "/clean/recyclebin" },
  { name: "Temporary Files", icon: "🗂", href: "/clean/temp" },
  { name: "Settings", icon: "⚙️", href: "/clean/settings" },
];

export default function RootLayout({ children }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <html lang="en">
      <body className="flex min-h-screen bg-dark-primary text-dark-primary relative">

        {/* Desktop Sidebar */}
        <aside
          className={`bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col transition-all duration-500 ease-in-out ${
            isSidebarOpen ? "w-64" : "w-20"
          } hidden md:flex shadow-lg`}
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-700">
            <h1
              className={`text-2xl font-bold text-yellow-400 transition-opacity duration-500 ${
                isSidebarOpen ? "opacity-100" : "opacity-0"
              }`}
            >
              ⚡ PC Cleaner
            </h1>
            <Menu
              className="w-6 h-6 cursor-pointer hover:text-yellow-300 transition-transform duration-300"
              onClick={() => setSidebarOpen(!isSidebarOpen)}
            />
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 hover:translate-x-1 transition-all duration-300 cursor-pointer group relative"
              >
                <span className="text-lg">{item.icon}</span>
                <span
                  className={`transition-opacity duration-300 whitespace-nowrap ${
                    isSidebarOpen ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {item.name}
                </span>
                <span className="absolute left-0 top-0 h-full w-1 bg-yellow-400 rounded-r opacity-0 group-hover:opacity-100 transition-opacity"></span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Mobile Sidebar */}
       <aside
  className={`fixed z-50 top-0 left-0 h-full bg-gray-800 text-white w-64 transform transition-transform duration-300 md:hidden shadow-xl ${
    mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
  }`}
>
  <div className="flex justify-end p-4 border-b border-gray-700">
    <X
      className="w-6 h-6 cursor-pointer hover:text-yellow-300 transition-transform duration-300"
      onClick={() => setMobileSidebarOpen(false)}
    />
  </div>

  <nav className="flex flex-col p-6 space-y-4">
    {navItems.map((item) => (
      <Link
        key={item.name}
        href={item.href}
        className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-700 transition-all duration-300 cursor-pointer no-underline"
      >
        <span className="text-xl">{item.icon}</span>
        <span className="font-medium text-white">{item.name}</span>
      </Link>
    ))}
  </nav>
</aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col transition-all duration-500 ease-in-out">
          {/* Top Bar */}
          <header className="bg-gray-900 shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
            <div className="flex items-center gap-4">
              {/* Mobile menu toggle */}
              <Menu
                className="w-6 h-6 cursor-pointer md:hidden hover:text-yellow-400 transition-transform duration-300"
                onClick={() => setMobileSidebarOpen(true)}
              />
              <span className="font-bold text-xl text-yellow-400">🚀 PC Cleaner Free</span>
            </div>

            <div className="flex gap-4 items-center">
              <button className="px-4 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 hover:scale-105 transition-all duration-300 shadow-sm">
                Upgrade
              </button>
              <HelpCircle className="w-5 h-5 text-gray-300 cursor-pointer hover:text-white hover:scale-110 transition-transform duration-300" />
              <Settings className="w-5 h-5 text-gray-300 cursor-pointer hover:text-white hover:scale-110 transition-transform duration-300" />
            </div>
          </header>

          {/* Page Content */}
          <div className="p-6 flex-1 bg-gray-900 overflow-auto transition-all duration-500 space-y-6">
            <div className="page-card">
              {children}
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
