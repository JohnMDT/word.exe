'use client';

import Link from 'next/link';
import { CreateIcon, NotificationIcon } from '../icons';

export default function TopNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--ig-nav-bg)] border-b border-[var(--ig-separator)]">
      <div className="flex items-center justify-between h-[44px] px-4 max-w-[935px] mx-auto">
        {/* Left: Create button (new IG 2025 layout) */}
        <button className="p-1 active:opacity-60" aria-label="New post">
          <CreateIcon />
        </button>

        {/* Center: Instagram wordmark */}
        <Link href="/" className="flex items-center">
          <span
            className="text-[24px] font-normal select-none"
            style={{
              fontFamily: "'Segoe Script', 'Brush Script MT', 'Snell Roundhand', cursive",
              letterSpacing: '-0.5px',
            }}
          >
            Instagram
          </span>
        </Link>

        {/* Right: Notifications */}
        <button className="p-1 active:opacity-60 relative" aria-label="Notifications">
          <NotificationIcon />
          {/* Red dot for unread notifications */}
          <div className="absolute top-0 right-0 w-[8px] h-[8px] bg-[var(--ig-red)] rounded-full" />
        </button>
      </div>
    </header>
  );
}
