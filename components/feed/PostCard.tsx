'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Post } from '@/lib/types';
import { HeartIcon, CommentIcon, ShareIcon, SaveIcon, MoreIcon, VerifiedBadge } from '../icons';
import { formatCount } from '@/lib/mock-data';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [showDoubleTapHeart, setShowDoubleTapHeart] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const lastTap = useRef(0);

  const handleDoubleTap = () => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      if (!isLiked) {
        setIsLiked(true);
        setLikeCount((c) => c + 1);
      }
      setShowDoubleTapHeart(true);
      setTimeout(() => setShowDoubleTapHeart(false), 1000);
    }
    lastTap.current = now;
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount((c) => (isLiked ? c - 1 : c + 1));
  };

  const captionWords = post.caption.split(' ');
  const isLongCaption = captionWords.length > 20;
  const truncatedCaption = isLongCaption && !isExpanded
    ? captionWords.slice(0, 20).join(' ')
    : post.caption;

  return (
    <article className="border-b border-[var(--ig-separator)]">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-[10px]">
        <div className="flex items-center gap-[10px]">
          <Link href={`/profile/${post.profile.username}`} className="flex-shrink-0">
            <div className="w-[32px] h-[32px] rounded-full overflow-hidden">
              <Image
                src={post.profile.profilePicUrl}
                alt={post.profile.username}
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <Link href={`/profile/${post.profile.username}`} className="text-[13px] font-semibold leading-[18px]">
                {post.profile.username}
              </Link>
              {post.profile.isVerified && <VerifiedBadge size={12} />}
            </div>
            {post.location && (
              <span className="text-[11px] text-[var(--ig-text-primary)] leading-[14px]">{post.location}</span>
            )}
          </div>
        </div>
        <button className="p-2 active:opacity-60" aria-label="More options">
          <MoreIcon />
        </button>
      </div>

      {/* Image */}
      <div className="relative w-full bg-[var(--ig-bg-secondary)]" onClick={handleDoubleTap}>
        <Image
          src={post.imageUrl}
          alt="Post"
          width={1080}
          height={1080}
          className="w-full h-auto"
          priority={false}
        />
        {/* Double tap heart overlay */}
        {showDoubleTapHeart && (
          <div className="absolute top-1/2 left-1/2 like-pop pointer-events-none">
            <svg fill="white" height="80" viewBox="0 0 48 48" width="80" style={{ filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.3))' }}>
              <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z" />
            </svg>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between px-3 pt-1">
        <div className="flex items-center gap-[16px]">
          <button
            onClick={handleLike}
            className={`p-2 -ml-2 active:opacity-60 transition-transform ${isLiked ? 'heart-animate' : ''}`}
            aria-label={isLiked ? 'Unlike' : 'Like'}
          >
            <HeartIcon active={isLiked} />
          </button>
          <button className="p-2 active:opacity-60" aria-label="Comment">
            <CommentIcon />
          </button>
          <button className="p-2 active:opacity-60" aria-label="Share">
            <ShareIcon />
          </button>
        </div>
        <button
          onClick={() => setIsSaved(!isSaved)}
          className="p-2 -mr-2 active:opacity-60"
          aria-label={isSaved ? 'Remove from saved' : 'Save'}
        >
          <SaveIcon active={isSaved} />
        </button>
      </div>

      {/* Likes */}
      <div className="px-4 pb-[6px]">
        <button className="text-[13px] font-semibold">
          {formatCount(likeCount)} likes
        </button>
      </div>

      {/* Caption */}
      <div className="px-4 pb-[4px]">
        <span className="text-[13px] leading-[18px]">
          <Link href={`/profile/${post.profile.username}`} className="font-semibold mr-1">
            {post.profile.username}
          </Link>
          <span className="whitespace-pre-wrap">{truncatedCaption}</span>
          {isLongCaption && !isExpanded && (
            <button
              onClick={() => setIsExpanded(true)}
              className="text-[var(--ig-text-secondary)] ml-1"
            >
              more
            </button>
          )}
        </span>
      </div>

      {/* Comments link */}
      {post.commentCount > 0 && (
        <div className="px-4 pb-[4px]">
          <button className="text-[13px] text-[var(--ig-text-secondary)]">
            View all {formatCount(post.commentCount)} comments
          </button>
        </div>
      )}

      {/* Timestamp */}
      <div className="px-4 pb-[12px]">
        <time className="text-[10px] text-[var(--ig-text-secondary)] uppercase tracking-[0.2px]">
          {post.timestamp} ago
        </time>
      </div>
    </article>
  );
}
