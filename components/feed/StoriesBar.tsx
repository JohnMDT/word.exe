'use client';

import Image from 'next/image';
import { stories } from '@/lib/mock-data';

export default function StoriesBar() {
  return (
    <div className="border-b border-[var(--ig-separator)] bg-[var(--ig-bg)]">
      <div className="flex gap-[15px] px-4 py-[10px] overflow-x-auto hide-scrollbar max-w-[935px] mx-auto">
        {/* Your Story */}
        <div className="flex flex-col items-center gap-[4px] flex-shrink-0">
          <div className="relative w-[66px] h-[66px]">
            <div className="w-full h-full rounded-full border-[1px] border-[var(--ig-border)] flex items-center justify-center">
              <Image
                src="https://i.pravatar.cc/150?img=68"
                alt="Your story"
                width={60}
                height={60}
                className="w-[60px] h-[60px] rounded-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[18px] h-[18px] bg-[var(--ig-blue)] rounded-full border-[2px] border-[var(--ig-bg)] flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="white">
                <line x1="5" y1="1" x2="5" y2="9" stroke="white" strokeWidth="1.5" />
                <line x1="1" y1="5" x2="9" y2="5" stroke="white" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
          <span className="text-[11px] text-[var(--ig-text-secondary)] w-[66px] text-center truncate">Your story</span>
        </div>

        {/* Other Stories */}
        {stories.map((story) => (
          <button key={story.id} className="flex flex-col items-center gap-[4px] flex-shrink-0">
            <div className={`w-[66px] h-[66px] rounded-full p-[2px] ${story.isViewed ? 'bg-[var(--ig-border)]' : 'story-ring'}`}>
              <div className="w-full h-full rounded-full p-[2px] bg-[var(--ig-bg)]">
                <Image
                  src={story.profile.profilePicUrl}
                  alt={story.profile.username}
                  width={60}
                  height={60}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <span className={`text-[11px] w-[66px] text-center truncate ${story.isViewed ? 'text-[var(--ig-text-tertiary)]' : 'text-[var(--ig-text-primary)]'}`}>
              {story.profile.username.length > 10
                ? story.profile.username.slice(0, 10) + '...'
                : story.profile.username}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
