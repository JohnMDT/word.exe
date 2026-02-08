import TopNav from '@/components/layout/TopNav';
import StoriesBar from '@/components/feed/StoriesBar';
import PostCard from '@/components/feed/PostCard';
import { posts } from '@/lib/mock-data';

export default function HomePage() {
  return (
    <>
      <TopNav />
      <div className="pt-[44px]">
        <StoriesBar />
        <div>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </>
  );
}
