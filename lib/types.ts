export interface Profile {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  profilePicUrl: string;
  followerCount: number;
  followingCount: number;
  postCount: number;
  isVerified: boolean;
  isFollowing: boolean;
}

export interface Post {
  id: string;
  profile: Profile;
  imageUrl: string;
  caption: string;
  likeCount: number;
  commentCount: number;
  timestamp: string;
  isLiked: boolean;
  isSaved: boolean;
  location?: string;
}

export interface Comment {
  id: string;
  profile: Profile;
  content: string;
  likeCount: number;
  timestamp: string;
  isLiked: boolean;
  replies?: Comment[];
}

export interface Story {
  id: string;
  profile: Profile;
  imageUrl: string;
  timestamp: string;
  isViewed: boolean;
}

export interface Message {
  id: string;
  profile: Profile;
  lastMessage: string;
  timestamp: string;
  isRead: boolean;
  isActive: boolean;
}

export interface Conversation {
  id: string;
  profile: Profile;
  messages: ChatMessage[];
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  isFromUser: boolean;
}
