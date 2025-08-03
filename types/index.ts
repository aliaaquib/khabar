export interface Story {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  categoryColor: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  content?: string;
  author?: string;
  readTime?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  interests: string[];
}

export interface DiscoveryStory {
  id: string;
  title: string;
  summary: string;
  image: string;
  category: string;
  likes: number;
  isLiked: boolean;
  isSaved: boolean;
}