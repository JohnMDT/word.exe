'use client';

import Image from 'next/image';
import { posts, formatCount } from '@/lib/mock-data';
import { HeartIcon, CommentIcon, ShareIcon, MoreIcon } from '@/components/icons';

export default function ReelsPage() {
  // Use posts as fake reels content
  const reelsPosts = posts.slice(0, 5);

  return (
    <div className="snap-y snap-mandatory h-[calc(100dvh-50px)] overflow-y-auto hide-scrollbar">
      {reelsPosts.map((post) => (
        <div key={post.id} className="snap-start relative w-full h-[calc(100dvh-50px)] bg-black">
          {/* Full screen image as reel background */}
          <Image
            src={post.imageUrl}
            alt=""
            fill
            className="object-cover"
            priority
          />

          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          {/* Right side action buttons */}
          <div className="absolute right-3 bottom-[120px] flex flex-col items-center gap-[20px]">
            <button className="flex flex-col items-center gap-[4px]">
              <div className="text-white">
                <HeartIcon />
              </div>
              <span className="text-white text-[11px] font-semibold">{formatCount(post.likeCount)}</span>
            </button>
            <button className="flex flex-col items-center gap-[4px]">
              <div className="text-white">
                <CommentIcon />
              </div>
              <span className="text-white text-[11px] font-semibold">{formatCount(post.commentCount)}</span>
            </button>
            <button className="flex flex-col items-center gap-[4px]">
              <div className="text-white">
                <ShareIcon />
              </div>
            </button>
            <button className="text-white">
              <MoreIcon />
            </button>
            <div className="w-[28px] h-[28px] rounded-[6px] overflow-hidden border-[2px] border-white mt-[4px]">
              <Image
                src={post.profile.profilePicUrl}
                alt=""
                width={28}
                height={28}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Bottom info */}
          <div className="absolute left-3 right-[60px] bottom-[20px]">
            <div className="flex items-center gap-[10px] mb-[10px]">
              <Image
                src={post.profile.profilePicUrl}
                alt=""
                width={32}
                height={32}
                className="w-[32px] h-[32px] rounded-full object-cover"
              />
              <span className="text-white text-[13px] font-semibold">{post.profile.username}</span>
              <button className="h-[26px] px-[12px] border border-white rounded-[8px] text-white text-[12px] font-semibold">
                Follow
              </button>
            </div>
            <p className="text-white text-[13px] leading-[18px] line-clamp-2">
              {post.caption}
            </p>
          </div>

          {/* Header text */}
          <div className="absolute top-3 left-4">
            <span className="text-white text-[20px] font-bold">Reels</span>
          </div>
        </div>
      ))}
    </div>
  );
}
