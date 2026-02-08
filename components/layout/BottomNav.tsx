'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HomeIcon, ReelsIcon, MessengerIcon, SearchIcon } from '../icons';
import Image from 'next/image';

export default function BottomNav() {
  const pathname = usePathname();

  const tabs = [
    { href: '/', icon: (active: boolean) => <HomeIcon active={active} />, label: 'Home' },
    { href: '/reels', icon: (active: boolean) => <ReelsIcon active={active} />, label: 'Reels' },
    { href: '/messages', icon: (active: boolean) => <MessengerIcon active={active} />, label: 'Messages' },
    { href: '/explore', icon: (active: boolean) => <SearchIcon active={active} />, label: 'Search' },
    {
      href: '/profile',
      icon: (_active: boolean) => (
        <div className={`w-[28px] h-[28px] rounded-full overflow-hidden ${_active ? 'ring-2 ring-[var(--ig-text-primary)]' : ''}`}>
          <Image
            src="https://i.pravatar.cc/150?img=68"
            alt="Your profile"
            width={28}
            height={28}
            className="w-full h-full object-cover"
          />
        </div>
      ),
      label: 'Profile',
    },
  ];

  // Hide bottom nav on chat pages
  if (pathname?.startsWith('/messages/chat')) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--ig-nav-bg)] border-t border-[var(--ig-separator)] pb-safe">
      <div className="flex items-center justify-around h-[50px] max-w-[935px] mx-auto">
        {tabs.map((tab) => {
          const isActive =
            tab.href === '/'
              ? pathname === '/'
              : pathname?.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex items-center justify-center w-full h-full active:opacity-60 transition-opacity"
              aria-label={tab.label}
            >
              {tab.icon(!!isActive)}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
