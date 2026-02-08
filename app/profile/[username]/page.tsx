'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { profiles, posts } from '@/lib/mock-data';
import ProfileHeader from '@/components/profile/ProfileHeader';
import ProfileGrid from '@/components/profile/ProfileGrid';
import { BackIcon, MoreIcon } from '@/components/icons';
import Image from 'next/image';
import { VerifiedBadge } from '@/components/icons';

export default function UserProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const profile = profiles.find((p) => p.username === username) || profiles[0];

  // Get posts by this user and add extra generated ones
  const userPosts = posts.filter((p) => p.profile.username === username);
  // Generate extra grid posts for a fuller profile
  const extraPosts = Array.from({ length: 12 }, (_, i) => ({
    id: `extra-${username}-${i}`,
    profile,
    imageUrl: `https://picsum.photos/seed/${username}${i + 100}/600/600`,
    caption: '',
    likeCount: Math.floor(Math.random() * 5000) + 100,
    commentCount: Math.floor(Math.random() * 200) + 10,
    timestamp: `${i + 1}d`,
    isLiked: false,
    isSaved: false,
  }));
  const allPosts = [...userPosts, ...extraPosts];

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
              <span className="text-[20px] font-bold">{profile.username}</span>
              {profile.isVerified && <VerifiedBadge size={16} />}
            </div>
          </div>
          <button className="active:opacity-60">
            <MoreIcon />
          </button>
        </div>
      </header>

      <ProfileHeader profile={profile} />

      {/* Story Highlights */}
      <div className="flex gap-[15px] px-4 pb-[16px] overflow-x-auto hide-scrollbar">
        {['Highlights', 'Behind', 'Faves', 'Q&A'].map((hl, i) => (
          <div key={hl} className="flex flex-col items-center gap-[4px] flex-shrink-0">
            <div className="w-[64px] h-[64px] rounded-full border-[1px] border-[var(--ig-border)] overflow-hidden">
              <Image
                src={`https://picsum.photos/seed/${username}${hl}/128/128`}
                alt={hl}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[11px] w-[64px] text-center truncate">{hl}</span>
          </div>
        ))}
      </div>

      <ProfileGrid posts={allPosts} />
    </div>
  );
}
