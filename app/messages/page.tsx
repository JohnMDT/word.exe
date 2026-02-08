'use client';

import Image from 'next/image';
import Link from 'next/link';
import { messages } from '@/lib/mock-data';
import { BackIcon, NewMessageIcon } from '@/components/icons';

export default function MessagesPage() {
  return (
    <div>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--ig-bg)] border-b border-[var(--ig-separator)]">
        <div className="flex items-center justify-between h-[44px] px-4">
          <div className="flex items-center gap-[12px]">
            <Link href="/" className="active:opacity-60">
              <BackIcon />
            </Link>
            <div className="flex items-center gap-[4px]">
              <span className="text-[20px] font-bold">your_username</span>
              <svg height="12" viewBox="0 0 24 24" width="12" fill="currentColor">
                <path d="M12 17.502a1 1 0 0 1-.707-.293l-9.546-9.545a1 1 0 0 1 1.414-1.414L12 15.087l8.838-8.837a1 1 0 0 1 1.414 1.414l-9.545 9.545a1 1 0 0 1-.707.293Z" />
              </svg>
            </div>
          </div>
          <button className="active:opacity-60">
            <NewMessageIcon />
          </button>
        </div>
      </header>

      {/* Search */}
      <div className="px-4 py-[8px]">
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ig-text-tertiary)]">
            <svg height="16" viewBox="0 0 24 24" width="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 10.5A8.5 8.5 0 1 1 10.5 2a8.5 8.5 0 0 1 8.5 8.5Z" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="16.511" x2="22" y1="16.511" y2="22" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search"
            className="w-full h-[36px] bg-[var(--ig-bg-elevated)] rounded-[10px] pl-10 pr-4 text-[15px] text-[var(--ig-text-primary)] placeholder-[var(--ig-text-tertiary)] outline-none border border-[var(--ig-border)]"
          />
        </div>
      </div>

      {/* Messages / Primary toggle */}
      <div className="flex px-4 pb-[8px]">
        <button className="text-[14px] font-bold text-[var(--ig-blue)] mr-4">Primary</button>
        <button className="text-[14px] font-semibold text-[var(--ig-text-secondary)]">General</button>
      </div>

      {/* Message list */}
      <div>
        {messages.map((msg) => (
          <Link
            key={msg.id}
            href={`/messages/chat/${msg.profile.username}`}
            className="flex items-center gap-[12px] px-4 py-[8px] active:bg-[var(--ig-hover)] transition-colors"
          >
            <div className="relative flex-shrink-0">
              <Image
                src={msg.profile.profilePicUrl}
                alt={msg.profile.username}
                width={56}
                height={56}
                className="w-[56px] h-[56px] rounded-full object-cover"
              />
              {msg.isActive && (
                <div className="absolute bottom-0 right-0 w-[16px] h-[16px] bg-[var(--ig-green)] rounded-full border-[3px] border-[var(--ig-bg)]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <span className={`text-[14px] block truncate ${!msg.isRead ? 'font-bold' : 'font-normal'}`}>
                {msg.profile.displayName}
              </span>
              <div className="flex items-center gap-[4px]">
                <span className={`text-[13px] truncate ${!msg.isRead ? 'text-[var(--ig-text-primary)] font-semibold' : 'text-[var(--ig-text-secondary)]'}`}>
                  {msg.lastMessage}
                </span>
                <span className="text-[13px] text-[var(--ig-text-secondary)] flex-shrink-0"> · {msg.timestamp}</span>
              </div>
            </div>
            {!msg.isRead && (
              <div className="w-[8px] h-[8px] rounded-full bg-[var(--ig-blue)] flex-shrink-0" />
            )}
            <button className="text-[var(--ig-text-secondary)] flex-shrink-0 active:opacity-60">
              <svg height="24" viewBox="0 0 24 24" width="24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect height="18" rx="2" width="16" x="4" y="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 9h16" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
}
