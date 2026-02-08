'use client';

import { useState } from 'react';
import Image from 'next/image';
import { posts } from '@/lib/mock-data';

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Create a shuffled grid pattern that mimics IG explore
  // IG uses a pattern: 3 small squares, then 1 large + 2 small, repeating
  const gridPosts = [...posts, ...posts].slice(0, 24); // duplicate for more content

  return (
    <div>
      {/* Search bar */}
      <div className="sticky top-0 z-40 bg-[var(--ig-bg)] px-4 py-[8px]">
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
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[36px] bg-[var(--ig-bg-elevated)] rounded-[10px] pl-10 pr-4 text-[15px] text-[var(--ig-text-primary)] placeholder-[var(--ig-text-tertiary)] outline-none border border-[var(--ig-border)]"
          />
        </div>
      </div>

      {/* Category pills */}
      <div className="flex gap-[8px] px-4 pb-[10px] overflow-x-auto hide-scrollbar">
        {['For You', 'Trending', 'Music', 'Sports', 'Food', 'Travel', 'Art', 'Fashion', 'Tech'].map((cat) => (
          <button
            key={cat}
            className="flex-shrink-0 h-[32px] px-[16px] rounded-[8px] bg-[var(--ig-bg-elevated)] border border-[var(--ig-border)] text-[13px] font-semibold active:opacity-60"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Explore grid - IG pattern */}
      <div className="grid grid-cols-3 gap-[2px]">
        {gridPosts.map((post, i) => {
          // Every 9 items, items at position 3 and 4 form a 2x2 block
          const posInGroup = i % 9;
          const isLarge = posInGroup === 3;
          const isHidden = posInGroup === 4; // paired with the large one

          if (isHidden) return null;

          return (
            <button
              key={`${post.id}-${i}`}
              className={`relative overflow-hidden ${
                isLarge ? 'col-span-2 row-span-2' : ''
              } ${isLarge ? 'aspect-square' : 'aspect-square'}`}
            >
              <Image
                src={post.imageUrl}
                alt=""
                fill
                className="object-cover"
                sizes={isLarge ? '66vw' : '33vw'}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
