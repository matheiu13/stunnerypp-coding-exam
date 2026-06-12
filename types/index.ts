export interface Creator {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  banner: string;
  bio: string;
  subscribers: string;
  totalViews: string;
  joinedDate: string;
  videoCount: number;
  links: { label: string; url: string }[];
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  creatorId: string;
  views: string;
  viewsRaw: number;
  likes: string;
  duration: string;
  publishedAt: string;
  publishedDate: string;
  category: string;
  tags: string[];
  relatedIds: string[];
}

export interface DB {
  creators: Creator[];
  videos: Video[];
  categories: string[];
}
