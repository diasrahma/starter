"use client";

import { useState } from "react";
import Link from "next/link";

interface MobileNavProps {
  userName: string;
}

export default function MobileNav({ userName }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between h-16 px-4 bg-zinc-900 border-b border-zinc-800">
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 text-zinc-400 hover:text-white"
          aria-label="Open menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <span className="text-lg font-bold text-white">Admin</span>
        <span className="text-sm text-zinc-400">{userName}</span>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />

          {/* Sidebar */}
          <div className="absolute left-0 top-0 h-full w-64 bg-zinc-900 border-r border-zinc-800 animate-slide-in">
            <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Admin Panel</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-zinc-400 hover:text-white"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-1">
              <Link
                href="/admin"
                className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/admin/themes"
                className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300"
                onClick={() => setIsOpen(false)}
              >
                Themes
              </Link>
              <Link
                href="/admin/settings"
                className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300"
                onClick={() => setIsOpen(false)}
              >
                Settings
              </Link>
              <Link
                href="/admin/users"
                className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300"
                onClick={() => setIsOpen(false)}
              >
                Users
              </Link>
              <Link
                href="/admin/system"
                className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300"
                onClick={() => setIsOpen(false)}
              >
                System
              </Link>
              <Link
                href="/admin/activity"
                className="block px-4 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300"
                onClick={() => setIsOpen(false)}
              >
                Activity Log
              </Link>
            </nav>
            <div className="p-4 border-t border-zinc-800">
              <Link
                href="/"
                target="_blank"
                className="block px-4 py-2 text-indigo-400 text-sm"
              >
                Visit Site →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
