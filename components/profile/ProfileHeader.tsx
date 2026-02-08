'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Profile } from '@/lib/types';
import { VerifiedBadge } from '../icons';
import { formatCount } from '@/lib/mock-data';

export default function ProfileHeader({ profile }: { profile: Profile }) {
  const [isFollowing, setIsFollowing] = useState(profile.isFollowing);

  return (
    <div className="px-4 pt-[10px] pb-[16px]">
      {/* Top row: avatar + stats */}
      <div className="flex items-center gap-[28px] mb-[16px]">
        <div className="flex-shrink-0">
          <div className="w-[86px] h-[86px] rounded-full overflow-hidden ring-[2px] ring-[var(--ig-border)] ring-offset-[3px] ring-offset-[var(--ig-bg)]">
            <Image
              src={profile.profilePicUrl}
              alt={profile.username}
              width={86}
              height={86}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 flex justify-around">
          <div className="flex flex-col items-center">
            <span className="text-[16px] font-semibold">{formatCount(profile.postCount)}</span>
            <span className="text-[13px] text-[var(--ig-text-primary)]">posts</span>
          </div>
          <button className="flex flex-col items-center">
            <span className="text-[16px] font-semibold">{formatCount(profile.followerCount)}</span>
            <span className="text-[13px] text-[var(--ig-text-primary)]">followers</span>
          </button>
          <button className="flex flex-col items-center">
            <span className="text-[16px] font-semibold">{formatCount(profile.followingCount)}</span>
            <span className="text-[13px] text-[var(--ig-text-primary)]">following</span>
          </button>
        </div>
      </div>

      {/* Name + bio */}
      <div className="mb-[16px]">
        <div className="flex items-center gap-1">
          <span className="text-[13px] font-semibold">{profile.displayName}</span>
          {profile.isVerified && <VerifiedBadge size={12} />}
        </div>
        <p className="text-[13px] whitespace-pre-wrap leading-[18px] mt-[2px]">{profile.bio}</p>
      </div>

      {/* Action buttons */}
      <div className="flex gap-[8px]">
        {isFollowing ? (
          <>
            <button
              onClick={() => setIsFollowing(false)}
              className="flex-1 h-[32px] rounded-lg bg-[var(--ig-bg-elevated)] text-[13px] font-semibold border border-[var(--ig-border)]"
            >
              Following
            </button>
            <button className="flex-1 h-[32px] rounded-lg bg-[var(--ig-bg-elevated)] text-[13px] font-semibold border border-[var(--ig-border)]">
              Message
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsFollowing(true)}
              className="flex-1 h-[32px] rounded-lg bg-[var(--ig-blue)] text-white text-[13px] font-semibold"
            >
              Follow
            </button>
            <button className="flex-1 h-[32px] rounded-lg bg-[var(--ig-bg-elevated)] text-[13px] font-semibold border border-[var(--ig-border)]">
              Message
            </button>
          </>
        )}
        <button className="w-[32px] h-[32px] rounded-lg bg-[var(--ig-bg-elevated)] flex items-center justify-center border border-[var(--ig-border)]">
          <svg height="12" viewBox="0 0 24 24" width="12" fill="currentColor">
            <path d="M19.006 3.705a.75.75 0 1 0-.512-1.41L12 4.956 5.506 2.295a.75.75 0 1 0-.512 1.41l6.006 2.46v14.59a.75.75 0 0 0 1.5 0V6.165l5.506-2.46Z" />
            <path d="M12 4.956 5.506 2.295a.75.75 0 1 0-.512 1.41l6.006 2.46v14.59a.75.75 0 0 0 1.5 0V6.165l5.506-2.46a.75.75 0 1 0-.512-1.41L12 4.956Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
