import { Profile, Post, Story, Comment, Message } from './types';

// Placeholder image URLs using picsum.photos for realistic content
const avatar = (seed: number) => `https://i.pravatar.cc/150?img=${seed}`;
const postImg = (id: number, w = 1080, h = 1080) => `https://picsum.photos/seed/${id}/${w}/${h}`;

export const profiles: Profile[] = [
  {
    id: '1', username: 'wanderlust.kai', displayName: 'Kai Chen',
    bio: '📸 Photographer | 🌍 32 countries\nCapturing light in forgotten places\nBookings: kai@wanderlust.co',
    profilePicUrl: avatar(1), followerCount: 48200, followingCount: 892, postCount: 347, isVerified: true, isFollowing: false,
  },
  {
    id: '2', username: 'neon.dreams', displayName: 'Luna Castillo',
    bio: 'lost in the neon glow ✨\ndigital artist | night owl\ntokyo → nyc',
    profilePicUrl: avatar(5), followerCount: 24300, followingCount: 445, postCount: 189, isVerified: false, isFollowing: true,
  },
  {
    id: '3', username: 'chef.marco', displayName: 'Marco Rossi',
    bio: '🍝 Executive Chef @ristorantevia\nMichelin ⭐⭐ | Italian soul food\nNew cookbook out now ↓',
    profilePicUrl: avatar(8), followerCount: 156000, followingCount: 320, postCount: 521, isVerified: true, isFollowing: false,
  },
  {
    id: '4', username: 'fitwithjess', displayName: 'Jess Park',
    bio: '💪 NASM CPT | 🧘‍♀️ Yoga\nFree workout plans in bio link\nDMs open for coaching!',
    profilePicUrl: avatar(9), followerCount: 89400, followingCount: 567, postCount: 412, isVerified: true, isFollowing: true,
  },
  {
    id: '5', username: 'codewithalex', displayName: 'Alex Rivera',
    bio: '👨‍💻 Senior Dev @bigtech\nBuilding cool stuff with AI\nTech tips daily 🚀',
    profilePicUrl: avatar(11), followerCount: 31200, followingCount: 234, postCount: 156, isVerified: false, isFollowing: false,
  },
  {
    id: '6', username: 'sakura.mode', displayName: 'Yuki Tanaka',
    bio: '🌸 anime & cosplay\nJFashion | Harajuku\n次のイベント: コミケ104',
    profilePicUrl: avatar(16), followerCount: 67800, followingCount: 1203, postCount: 834, isVerified: false, isFollowing: true,
  },
  {
    id: '7', username: 'thestreetscout', displayName: 'Darius King',
    bio: 'Street Style Photographer\nNYC | London | Paris\nDM for collabs 📩',
    profilePicUrl: avatar(12), followerCount: 112000, followingCount: 678, postCount: 293, isVerified: true, isFollowing: false,
  },
  {
    id: '8', username: 'plantmomma.co', displayName: 'Olivia Green',
    bio: '🌿 Plant parent of 47\n🏡 Indoor jungle inspo\nShop rare plants ↓',
    profilePicUrl: avatar(20), followerCount: 43500, followingCount: 312, postCount: 267, isVerified: false, isFollowing: true,
  },
  {
    id: '9', username: 'beats.by.nova', displayName: 'Nova Williams',
    bio: '🎵 Producer | Singer\n🎧 New EP "Midnight Signal" OUT NOW\n📍 Atlanta',
    profilePicUrl: avatar(25), followerCount: 203000, followingCount: 445, postCount: 178, isVerified: true, isFollowing: false,
  },
  {
    id: '10', username: 'minimalist.den', displayName: 'Dennis Cho',
    bio: '◻️ Less is more\nInterior design | Architecture\nFeatured in @dezeen @wallpaper',
    profilePicUrl: avatar(33), followerCount: 91200, followingCount: 198, postCount: 204, isVerified: false, isFollowing: false,
  },
  {
    id: '11', username: 'bookish.emma', displayName: 'Emma Wright',
    bio: '📚 Bookstagram | 200+ reviews\nCurrently reading: The Midnight Library\nLibrarian by day 🌙',
    profilePicUrl: avatar(26), followerCount: 18700, followingCount: 834, postCount: 445, isVerified: false, isFollowing: true,
  },
  {
    id: '12', username: 'kpop.daily99', displayName: 'Mina Kang',
    bio: '🎤 K-pop stan account\n💜 ARMY | BLINK | ONCE\n🇰🇷 Seoul updates daily',
    profilePicUrl: avatar(32), followerCount: 55900, followingCount: 1567, postCount: 1203, isVerified: false, isFollowing: true,
  },
];

export const posts: Post[] = [
  {
    id: 'p1', profile: profiles[0],
    imageUrl: postImg(101), caption: 'Golden hour at the abandoned temple. Sometimes the best moments find you when you stop searching. 🌅 #photography #travel #goldenhour',
    likeCount: 3847, commentCount: 142, timestamp: '2h', isLiked: false, isSaved: false, location: 'Angkor Wat, Cambodia',
  },
  {
    id: 'p2', profile: profiles[1],
    imageUrl: postImg(202), caption: 'new piece finished at 3am. couldn\'t sleep anyway ✨ the city looks different when everyone else is dreaming',
    likeCount: 1203, commentCount: 87, timestamp: '4h', isLiked: true, isSaved: false,
  },
  {
    id: 'p3', profile: profiles[2],
    imageUrl: postImg(303), caption: 'Fresh handmade pappardelle with wild boar ragù. Slow-cooked for 6 hours. This is what Sunday cooking looks like. 🍝 #italianfood #homemade #pasta',
    likeCount: 12400, commentCount: 534, timestamp: '6h', isLiked: false, isSaved: true, location: 'Milan, Italy',
  },
  {
    id: 'p4', profile: profiles[3],
    imageUrl: postImg(404, 1080, 1350), caption: 'Morning mobility routine 🧘‍♀️ 15 minutes that changed my life. Save this for later!\n\n1. Cat-cow stretches (2 min)\n2. Hip circles (2 min)\n3. Shoulder rolls (1 min)\n4. World\'s greatest stretch (3 min)\n5. Deep squat hold (2 min)\n\n#fitness #mobility #morningroutine',
    likeCount: 8923, commentCount: 312, timestamp: '8h', isLiked: false, isSaved: false,
  },
  {
    id: 'p5', profile: profiles[4],
    imageUrl: postImg(505), caption: 'Just shipped a feature that uses AI to auto-generate API docs from code comments. Sometimes the simplest ideas have the biggest impact. 🚀\n\nWhat\'s the most useful dev tool you\'ve discovered this year?',
    likeCount: 2156, commentCount: 198, timestamp: '11h', isLiked: false, isSaved: false,
  },
  {
    id: 'p6', profile: profiles[5],
    imageUrl: postImg(606), caption: '新しいコスプレ完成！✨ Spent 3 weeks on the armor pieces alone. Swipe for progress pics → #cosplay #anime #handmade',
    likeCount: 5678, commentCount: 423, timestamp: '14h', isLiked: true, isSaved: true,
  },
  {
    id: 'p7', profile: profiles[6],
    imageUrl: postImg(707, 1080, 1350), caption: 'Spotted in Soho. The confidence. The layers. The attitude. NYC street style never disappoints. 📸\n\n#streetstyle #fashion #nyc',
    likeCount: 15200, commentCount: 267, timestamp: '1d', isLiked: false, isSaved: false, location: 'SoHo, New York',
  },
  {
    id: 'p8', profile: profiles[7],
    imageUrl: postImg(808), caption: 'My variegated Monstera just unfurled a new leaf and it\'s HALF MOON 🌿🤍 I\'ve been waiting 4 months for this moment. Plant parenting is patience.',
    likeCount: 3421, commentCount: 156, timestamp: '1d', isLiked: false, isSaved: false,
  },
  {
    id: 'p9', profile: profiles[8],
    imageUrl: postImg(909), caption: '"Midnight Signal" EP is finally here. 2 years of late nights, 6 tracks of my soul. Link in bio. 🎵🖤\n\nThank you to everyone who believed in this project before it had a name.',
    likeCount: 34500, commentCount: 1823, timestamp: '2d', isLiked: false, isSaved: false,
  },
  {
    id: 'p10', profile: profiles[9],
    imageUrl: postImg(1010), caption: 'Negative space is not empty space. It\'s breathing room for the eye. ◻️\n\n#architecture #minimalism #design',
    likeCount: 7845, commentCount: 89, timestamp: '2d', isLiked: false, isSaved: true, location: 'Copenhagen, Denmark',
  },
  {
    id: 'p11', profile: profiles[10],
    imageUrl: postImg(1111), caption: 'Just finished this in one sitting. Couldn\'t put it down. If you love stories about second chances and parallel lives, this one\'s for you. ⭐⭐⭐⭐⭐\n\n#bookstagram #reading #themidnightlibrary',
    likeCount: 1567, commentCount: 203, timestamp: '3d', isLiked: false, isSaved: false,
  },
  {
    id: 'p12', profile: profiles[11],
    imageUrl: postImg(1212), caption: '방탄소년단 컴백!! The teaser photos are EVERYTHING 😭💜 Who else screamed??\n\n#BTS #방탄소년단 #comeback #kpop',
    likeCount: 23400, commentCount: 1245, timestamp: '3d', isLiked: true, isSaved: false,
  },
];

export const stories: Story[] = profiles.map((profile, i) => ({
  id: `s${i + 1}`,
  profile,
  imageUrl: postImg(2000 + i, 1080, 1920),
  timestamp: `${Math.floor(Math.random() * 12) + 1}h`,
  isViewed: i > 4,
}));

export const generateComments = (postId: string): Comment[] => {
  const commentData = [
    { text: 'This is absolutely stunning! 😍', likes: 234 },
    { text: 'Need this in my life right now', likes: 89 },
    { text: 'Wow the details are incredible', likes: 156 },
    { text: '🔥🔥🔥', likes: 45 },
    { text: 'How do you do this?? Teach me!', likes: 312 },
    { text: 'This made my day honestly', likes: 67 },
    { text: 'Been following you since day 1, keep going! 💪', likes: 198 },
    { text: 'The lighting here is *chef\'s kiss*', likes: 423 },
    { text: 'Can\'t stop looking at this', likes: 34 },
    { text: 'Goals 😩✨', likes: 78 },
  ];

  return commentData.map((c, i) => ({
    id: `${postId}-c${i}`,
    profile: profiles[(i + 3) % profiles.length],
    content: c.text,
    likeCount: c.likes,
    timestamp: `${i + 1}h`,
    isLiked: false,
    replies: i < 3 ? [
      {
        id: `${postId}-c${i}-r1`,
        profile: profiles[(i + 7) % profiles.length],
        content: ['So true!! 🙌', 'Right?? I was thinking the same', 'I agree with this 100%'][i % 3],
        likeCount: Math.floor(Math.random() * 50),
        timestamp: `${i}h`,
        isLiked: false,
      }
    ] : undefined,
  }));
};

export const messages: Message[] = [
  { id: 'm1', profile: profiles[1], lastMessage: 'love the new piece you posted!', timestamp: '2m', isRead: false, isActive: true },
  { id: 'm2', profile: profiles[3], lastMessage: 'See you at the gym tomorrow? 💪', timestamp: '1h', isRead: true, isActive: true },
  { id: 'm3', profile: profiles[5], lastMessage: 'Sent you some reference photos', timestamp: '3h', isRead: true, isActive: false },
  { id: 'm4', profile: profiles[8], lastMessage: 'Thanks for the support! 🙏', timestamp: '1d', isRead: true, isActive: false },
  { id: 'm5', profile: profiles[0], lastMessage: 'That sunset shot was insane', timestamp: '1d', isRead: true, isActive: false },
  { id: 'm6', profile: profiles[6], lastMessage: 'Can we collab on a shoot?', timestamp: '2d', isRead: true, isActive: false },
  { id: 'm7', profile: profiles[10], lastMessage: 'Have you read the new Sarah J Maas?', timestamp: '3d', isRead: true, isActive: false },
  { id: 'm8', profile: profiles[11], lastMessage: 'OMG DID YOU SEE THE TEASER', timestamp: '3d', isRead: true, isActive: false },
];

export const formatCount = (count: number): string => {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 10000) return `${(count / 1000).toFixed(1)}K`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return count.toLocaleString();
};
