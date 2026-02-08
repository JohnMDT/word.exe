import Image from 'next/image';
import Link from 'next/link';
import { profiles, posts } from '@/lib/mock-data';
import ProfileGrid from '@/components/profile/ProfileGrid';
import { formatCount } from '@/lib/mock-data';

// "Your" profile - the logged in user
const myProfile = {
  id: 'me',
  username: 'your_username',
  displayName: 'Your Name',
  bio: 'This is your bio ✨\nEdit your profile to customize',
  profilePicUrl: 'https://i.pravatar.cc/150?img=68',
  followerCount: 1234,
  followingCount: 567,
  postCount: 42,
  isVerified: false,
  isFollowing: false,
};

// Generate some fake posts for "your" grid
const myPosts = posts.slice(0, 9).map((p, i) => ({
  ...p,
  id: `my-${i}`,
  profile: myProfile,
}));

export default function MyProfilePage() {
  return (
    <div>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--ig-bg)] border-b border-[var(--ig-separator)]">
        <div className="flex items-center justify-between h-[44px] px-4">
          <div className="flex items-center gap-[4px]">
            <span className="text-[20px] font-bold">{myProfile.username}</span>
            <svg height="12" viewBox="0 0 24 24" width="12" fill="currentColor">
              <path d="M12 17.502a1 1 0 0 1-.707-.293l-9.546-9.545a1 1 0 0 1 1.414-1.414L12 15.087l8.838-8.837a1 1 0 0 1 1.414 1.414l-9.545 9.545a1 1 0 0 1-.707.293Z" />
            </svg>
          </div>
          <div className="flex items-center gap-[20px]">
            <button className="active:opacity-60">
              <svg height="24" viewBox="0 0 24 24" width="24" fill="currentColor">
                <path d="M2 12v3.45c0 2.849.698 4.005 1.606 4.944.94.909 2.098 1.608 4.946 1.608h6.896c2.849 0 4.006-.7 4.946-1.608C21.302 19.455 22 18.3 22 15.45V8.552c0-2.849-.698-4.006-1.606-4.945C19.454 2.7 18.296 2 15.448 2H8.552c-2.848 0-4.006.699-4.946 1.607C2.698 4.547 2 5.703 2 8.552Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="6.545" x2="17.455" y1="12.001" y2="12.001" />
                <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="12.003" x2="12.003" y1="6.545" y2="17.455" />
              </svg>
            </button>
            <button className="active:opacity-60">
              <svg height="24" viewBox="0 0 24 24" width="24" fill="currentColor">
                <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="3" x2="21" y1="4.5" y2="4.5" />
                <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="3" x2="21" y1="12" y2="12" />
                <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="3" x2="21" y1="19.5" y2="19.5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Profile info */}
      <div className="px-4 pt-[10px] pb-[16px]">
        {/* Top row: avatar + stats */}
        <div className="flex items-center gap-[28px] mb-[16px]">
          <div className="flex-shrink-0">
            <div className="w-[86px] h-[86px] rounded-full overflow-hidden ring-[2px] ring-[var(--ig-border)] ring-offset-[3px] ring-offset-[var(--ig-bg)]">
              <Image
                src={myProfile.profilePicUrl}
                alt={myProfile.username}
                width={86}
                height={86}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="flex-1 flex justify-around">
            <div className="flex flex-col items-center">
              <span className="text-[16px] font-semibold">{myProfile.postCount}</span>
              <span className="text-[13px]">posts</span>
            </div>
            <button className="flex flex-col items-center">
              <span className="text-[16px] font-semibold">{formatCount(myProfile.followerCount)}</span>
              <span className="text-[13px]">followers</span>
            </button>
            <button className="flex flex-col items-center">
              <span className="text-[16px] font-semibold">{myProfile.followingCount}</span>
              <span className="text-[13px]">following</span>
            </button>
          </div>
        </div>

        {/* Name + bio */}
        <div className="mb-[16px]">
          <span className="text-[13px] font-semibold block">{myProfile.displayName}</span>
          <p className="text-[13px] whitespace-pre-wrap leading-[18px] mt-[2px]">{myProfile.bio}</p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-[8px]">
          <button className="flex-1 h-[32px] rounded-lg bg-[var(--ig-bg-elevated)] text-[13px] font-semibold border border-[var(--ig-border)]">
            Edit profile
          </button>
          <button className="flex-1 h-[32px] rounded-lg bg-[var(--ig-bg-elevated)] text-[13px] font-semibold border border-[var(--ig-border)]">
            Share profile
          </button>
          <button className="w-[32px] h-[32px] rounded-lg bg-[var(--ig-bg-elevated)] flex items-center justify-center border border-[var(--ig-border)]">
            <svg height="16" viewBox="0 0 24 24" width="16" fill="currentColor">
              <path d="M19.006 3.705a.75.75 0 1 0-.512-1.41L12 4.956 5.506 2.295a.75.75 0 1 0-.512 1.41l6.006 2.46v14.59a.75.75 0 0 0 1.5 0V6.165l5.506-2.46Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Story Highlights */}
      <div className="flex gap-[15px] px-4 pb-[16px] overflow-x-auto hide-scrollbar">
        {/* Add new highlight */}
        <div className="flex flex-col items-center gap-[4px] flex-shrink-0">
          <div className="w-[64px] h-[64px] rounded-full border-[1px] border-[var(--ig-border)] flex items-center justify-center">
            <svg height="24" viewBox="0 0 24 24" width="24" fill="currentColor">
              <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" x1="12" x2="12" y1="5" y2="19" />
              <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" x1="5" x2="19" y1="12" y2="12" />
            </svg>
          </div>
          <span className="text-[11px] w-[64px] text-center truncate">New</span>
        </div>
        {['Travel', 'Food', 'Fitness', 'Art'].map((hl) => (
          <div key={hl} className="flex flex-col items-center gap-[4px] flex-shrink-0">
            <div className="w-[64px] h-[64px] rounded-full border-[1px] border-[var(--ig-border)] overflow-hidden">
              <Image
                src={`https://picsum.photos/seed/${hl}/128/128`}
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

      {/* Suggested accounts */}
      <div className="border-t border-b border-[var(--ig-separator)] py-[12px]">
        <div className="flex items-center justify-between px-4 mb-[12px]">
          <span className="text-[14px] font-semibold">Suggested for you</span>
          <Link href="#" className="text-[13px] font-semibold text-[var(--ig-blue)]">See All</Link>
        </div>
        <div className="flex gap-[8px] px-4 overflow-x-auto hide-scrollbar">
          {profiles.slice(0, 5).map((p) => (
            <Link
              key={p.id}
              href={`/profile/${p.username}`}
              className="flex flex-col items-center w-[150px] flex-shrink-0 border border-[var(--ig-border)] rounded-[8px] p-[16px]"
            >
              <Image
                src={p.profilePicUrl}
                alt={p.username}
                width={64}
                height={64}
                className="w-[64px] h-[64px] rounded-full object-cover mb-[8px]"
              />
              <span className="text-[12px] font-semibold truncate w-full text-center">{p.username}</span>
              <span className="text-[11px] text-[var(--ig-text-secondary)] truncate w-full text-center mb-[8px]">Suggested for you</span>
              <button className="w-full h-[28px] bg-[var(--ig-blue)] text-white text-[12px] font-semibold rounded-[8px]">
                Follow
              </button>
            </Link>
          ))}
        </div>
      </div>

      {/* Posts grid */}
      <ProfileGrid posts={myPosts} />
    </div>
  );
}
