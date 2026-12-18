export type PostFormat = 'ODI' | 'T20' | 'Test' | 'IPL' | 'Opinion' | 'Stats' | 'Politics' | 'News';

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentSection: 'cricket' | 'politics' | 'other';
  description: string;
  order: number;
  featured?: boolean;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  section: 'cricket' | 'politics';
  formatTag: PostFormat | string;
  tags: string[];
  authorName: string;
  authorRole: string;
  readTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  status: 'published' | 'draft';
  isTopStory: boolean;
  isTrending: boolean;
  isBestStory: boolean;
  likes: number;
  views: number;
  commentsCount: number;
}

export interface TickerItem {
  id: string;
  label: string;
  href: string;
  badge?: string;
  active: boolean;
  order: number;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  mimeType: string;
  size: number;
  createdAt: string;
}

export interface CommentItem {
  id: string;
  postId: string;
  postTitle?: string;
  authorName: string;
  content: string;
  createdAt: string;
  approved: boolean;
}

export interface ContactMessage {
  id: string;
  type: 'contact' | 'work' | 'feedback';
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'archived';
}

export interface SocialStat {
  id: string;
  platform: string;
  handle: string;
  count: string;
  url: string;
}

export interface GrowthStat {
  id: string;
  label: string;
  value: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
}

export interface StaticPage {
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  updatedAt: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  heroBadge: string;
  heroShowcaseImage?: string;
  logoUrl: string;
  tickerBadgeText: string;
  aboutSummary: string;
  contactEmail: string;
  legalEmail: string;
  twitterUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  threadsUrl: string;
  telegramUrl: string;
  accentColor: string;
  socialStats: SocialStat[];
  growthStats: GrowthStat[];
  partners: PartnerItem[];
}

export interface DatabaseSchema {
  settings: SiteSettings;
  categories: Category[];
  posts: Post[];
  ticker: TickerItem[];
  media: MediaItem[];
  comments: CommentItem[];
  messages: ContactMessage[];
  pages: StaticPage[];
}
