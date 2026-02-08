'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Post } from '@/lib/types';
import { GridIcon, ReelsSmallIcon, TaggedIcon } from '../icons';

type Tab = 'posts' | 'reels' | 'tagged';

export default function ProfileGrid({ posts }: { posts: Post[] }) {
  const [activeTab, setActiveTab] = useState<Tab>('posts');

  return (
    <div>
      {/* Tab bar */}
      <div className="flex border-t border-[var(--ig-separator)]">
        <button
          onClick={() => setActiveTab('posts')}
          className={`flex-1 flex items-center justify-center h-[44px] gap-[6px] border-t-[1px] -mt-px transition-colors ${
            activeTab === 'posts'
              ? 'border-[var(--ig-text-primary)]'
              : 'border-transparent'
          }`}
        >
          <GridIcon active={activeTab === 'posts'} />
          <span className={`text-[12px] font-semibold tracking-[1px] uppercase ${
            activeTab === 'posts' ? 'text-[var(--ig-text-primary)]' : 'text-[var(--ig-text-tertiary)]'
          }`}>
            Posts
          </span>
        </button>
        <button
          onClick={() => setActiveTab('reels')}
          className={`flex-1 flex items-center justify-center h-[44px] gap-[6px] border-t-[1px] -mt-px transition-colors ${
            activeTab === 'reels'
              ? 'border-[var(--ig-text-primary)]'
              : 'border-transparent'
          }`}
        >
          <ReelsSmallIcon active={activeTab === 'reels'} />
          <span className={`text-[12px] font-semibold tracking-[1px] uppercase ${
            activeTab === 'reels' ? 'text-[var(--ig-text-primary)]' : 'text-[var(--ig-text-tertiary)]'
          }`}>
            Reels
          </span>
        </button>
        <button
          onClick={() => setActiveTab('tagged')}
          className={`flex-1 flex items-center justify-center h-[44px] gap-[6px] border-t-[1px] -mt-px transition-colors ${
            activeTab === 'tagged'
              ? 'border-[var(--ig-text-primary)]'
              : 'border-transparent'
          }`}
        >
          <TaggedIcon active={activeTab === 'tagged'} />
          <span className={`text-[12px] font-semibold tracking-[1px] uppercase ${
            activeTab === 'tagged' ? 'text-[var(--ig-text-primary)]' : 'text-[var(--ig-text-tertiary)]'
          }`}>
            Tagged
          </span>
        </button>
      </div>

      {/* Grid */}
      {activeTab === 'posts' && (
        <div className="grid grid-cols-3 gap-[2px]">
          {posts.map((post) => (
            <button key={post.id} className="relative aspect-square overflow-hidden">
              <Image
                src={post.imageUrl}
                alt=""
                fill
                className="object-cover"
                sizes="33vw"
              />
            </button>
          ))}
        </div>
      )}

      {activeTab === 'reels' && (
        <div className="flex items-center justify-center h-[200px] text-[var(--ig-text-secondary)] text-[14px]">
          No reels yet
        </div>
      )}

      {activeTab === 'tagged' && (
        <div className="flex items-center justify-center h-[200px] text-[var(--ig-text-secondary)] text-[14px]">
          No tagged posts
        </div>
      )}
    </div>
  );
}
